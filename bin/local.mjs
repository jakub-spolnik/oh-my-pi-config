import { statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const server = 'http://127.0.0.1:1234';
const instructions = 'Complete only the requested task. Read targeted files once, reuse results, and edit only when explicitly requested. Never create scratch copies. If blocked, explain why and stop. Report changes and unverified assumptions. You have 20 tool calls and five minutes.';

export async function localArgs(temp, plan, args) {
  const print = args[0] === '-p';
  const prompts = args.slice(Number(print));
  if (prompts.length > 1 || prompts[0]?.startsWith('-') || (print && !prompts.length)) {
    throw new Error('Usage: ohMyPi -model=local [-p] ["prompt"]');
  }
  const model = plan.modelRoles.default;
  if (!model.startsWith('lm-studio/')) throw new Error('Local mode requires LM Studio');
  const id = model.slice('lm-studio/'.length);
  const response = await fetch(`${server}/api/v1/models`, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error(`LM Studio metadata: HTTP ${response.status}`);
  const { models } = await response.json();
  const instance = models.flatMap(m => m.loaded_instances ?? []).find(m => m.id === id);
  const contextWindow = instance?.config.context_length;
  if (!Number.isSafeInteger(contextWindow) || contextWindow <= 0) {
    throw new Error(`Load ${id} with a known context length in LM Studio first`);
  }
  const provider = {
    baseUrl: `${server}/v1`, auth: 'none', api: 'openai-completions',
    discovery: { type: 'lm-studio' },
    modelOverrides: { [id]: { contextWindow, maxTokens: Math.min(4096, Math.floor(contextWindow / 2)) } },
  };
  await Bun.write(join(temp, 'models.yml'), Bun.YAML.stringify({ providers: { 'lm-studio': provider } }));
  await Bun.write(join(temp, 'config.yml'), Bun.YAML.stringify({
    modelRoles: Object.fromEntries(Object.keys(plan.modelRoles).map(role => [role, model])),
    memory: { backend: 'off' }, autolearn: { enabled: false }, tools: { commands: false },
    compaction: { autoContinue: false }, model: { toolCallLoopGuard: { enabled: true, threshold: 2 } },
  }));
  console.error(`Local: ${id}, ${contextWindow} context, 20 calls / 5 min per task`);
  return ['--model', model, '--no-session', '--no-title', '--no-skills', '--no-lsp',
    '--no-rules', '--no-context-files', '--only-mcp', '__local_none__', '--no-extensions',
    '--extension', import.meta.path, '--tools', plan.tools.join(','), '--system-prompt', instructions,
    ...(print ? ['-p', '--max-time', '5m'] : []), ...prompts];
}

export default function guard(pi) {
  const reads = new Map();
  const results = new Set();
  let calls, stalled, first, stopped, timer;
  function stop(ctx, reason) {
    if (!stopped) {
      stopped = reason;
      clearTimeout(timer);
      ctx.ui.notify(`Local agent stopped: ${reason}`, 'warning');
      ctx.abort();
    }
    return { block: true, reason: stopped };
  }
  pi.on('agent_start', (_, ctx) => {
    clearTimeout(timer);
    reads.clear();
    results.clear();
    calls = stalled = 0;
    first = true;
    stopped = undefined;
    timer = setTimeout(() => stop(ctx, 'five-minute deadline'), 300000);
  });
  pi.on('agent_end', () => clearTimeout(timer));
  pi.on('before_provider_request', ({ payload }, ctx) => {
    if (!first) return;
    first = false;
    // Include serialized schemas and message framing in the startup estimate.
    const estimate = Math.max(ctx.getContextUsage()?.tokens ?? 0, Math.ceil(Buffer.byteLength(JSON.stringify(payload)) / 3));
    if (!(estimate <= ctx.model?.contextWindow / 2)) stop(ctx, 'initial prompt exceeds half the context window or capacity is unknown');
  });
  pi.on('tool_call', ({ toolName, input }, ctx) => {
    if (stopped || ++calls > 20) return stop(ctx, '20 tool calls reached');
    if (!['read', 'grep', 'glob', 'edit'].includes(toolName)) return stop(ctx, `unexpected tool: ${toolName}`);
    if (toolName !== 'read' || typeof input.path !== 'string') return;
    const path = resolve(ctx.cwd, input.path);
    const file = path.replace(/(?::(?:raw|[0-9,+-]+))+$/, '');
    const stat = statSync(file, { throwIfNoEntry: false });
    if (!stat?.isFile()) return;
    const version = `${stat.ino}:${stat.ctimeMs}:${stat.size}`;
    if (reads.get(path) === version) return stop(ctx, `unchanged reread: ${input.path}`);
    reads.set(path, version);
  });
  pi.on('tool_result', ({ isError, content, toolName, input }, ctx) => {
    if (isError && toolName === 'read' && typeof input.path === 'string') reads.delete(resolve(ctx.cwd, input.path));
    const key = Bun.hash(JSON.stringify(content));
    if (isError || (toolName !== 'edit' && results.has(key))) {
      if (++stalled >= 5) stop(ctx, 'five consecutive errors or duplicate results');
    } else {
      stalled = 0;
      results.add(key);
    }
  });
}
