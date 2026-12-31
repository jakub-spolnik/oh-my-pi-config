# Third-party notices

This repository contains adapted guidance from several external projects. It does not apply one license to the complete repository.

Keep the source references and license notices in each skill. This repository is public. The unresolved provenance concerns below predate this update; they are not a claim of redistribution clearance.

## Tersio and bundled Ponytail

[Tersio 2.25.30](https://github.com/KurutoDenzeru/tersio/tree/v2.25.30) is an external MIT-licensed dependency. Copyright (c) 2026 KurutoDenzeru. It supplies the Ponytail skills instead of the standalone package.

Original Ponytail source: <https://github.com/DietrichGebert/ponytail>

Copyright (c) 2026 DietrichGebert.

License: MIT.

The package version and dependency integrity are recorded in `plugins/package.json` and `plugins/bun.lock`. Preserve the package's own license notices if you redistribute its code.

The footer patch includes excerpts from Tersio's `extensions/shared/status.ts`.
The following MIT license applies to those excerpts:

```text
Copyright (c) 2026 KurutoDenzeru

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Karpathy guidelines

[Local adaptation](agent/skills/karpathy-guidelines/SKILL.md) of
[Multica's skill](https://github.com/multica-ai/andrej-karpathy-skills/blob/2c606141936f1eeef17fa3043a72095b4765b9c2/skills/karpathy-guidelines/SKILL.md),
attributed upstream to forrestchang. This is not an official Karpathy publication.
The pinned source declares MIT but has no standalone license or copyright notice.
Check the [provenance](agent/skills/karpathy-guidelines/provenance.json) and
applicable notices before redistribution.

## React performance

File: `agent/skills/react-best-practices/performance-workflow.md`

Source: <https://github.com/vercel-labs/agent-skills/blob/063bee94c3f4df8453406c830b0a7df0f2860278/skills/react-best-practices/SKILL.md>

The pinned source repository README labels the project as MIT. The pinned tree does not contain a root `LICENSE` or `NOTICE` file. Verify the license text before public redistribution.

This file is a narrow adaptation of Vercel's React best-practice guidance.

## Simple English

File: `agent/skills/simple-english/SKILL.md`

Source: <https://github.com/AminBlg/SimpleEnglish/tree/8e8a008a13e4b478f9ccc20ca16e79aef66c0739>

Copyright (c) 2026 AminBlg.

License: MIT. The skill contains the source attribution and MIT permission notice.

## Observability engineering

File: `agent/skills/observability-engineering/SKILL.md`

Adapted sources:

- Grafana agent skills: <https://github.com/grafana/skills/tree/51d33e71e191b409bbd25fc7be2684c610d18166> — Apache-2.0.
- OpenTelemetry documentation: <https://opentelemetry.io/docs/>.
- Prometheus documentation: <https://prometheus.io/docs/>.

## Simplify

File: `agent/skills/simplify/SKILL.md`

Source named by the local skill: <https://github.com/addyosmani/ai-coding-workflow>

Copyright 2025 Addy Osmani.

License: MIT.

The local skill points to the floating `main` branch. It does not record an immutable source revision.

## Opt-in creative and decision skills

These Markdown adaptations retain the upstream MIT licenses. Each skill includes a `provenance.json` with the source files and changes.

- [antialgorithm](https://github.com/mankidev/antialgorithm/tree/71e13cd50228f9191d941e969ed5cb4b3f952224) — [Copyright (c) 2026 mankidev](agent/skills/antialgorithm/LICENSE)
- [lateral](https://github.com/danium/lateral-thinking/tree/bde713dcbb9b2dab53cbca900b057db1fc46f398) — [Copyright (c) 2026 danium](agent/skills/lateral/LICENSE)
- [premortem](https://github.com/human-avatar/skills-for-humanity/tree/a30df8b67698ccb03ef5e35d68c2eddc5321ad3f) — [Copyright (c) 2026 Finn Fitzsimons](agent/skills/premortem/LICENSE)

## Remaining skills

Several existing skills were created or merged locally and do not contain complete provenance metadata. Their inclusion in a setup snapshot does not establish a blanket license grant or resolve missing upstream notices. Preserve all available source metadata and verify applicable rights before redistributing those files further.

## OMP 18.4.4 skill refresh

The following skills retain their source revisions and redistribution notices in their own directories. Their licenses apply separately, not to this whole repository:

| Skill | Source | License |
|---|---|---|
| `i-have-adhd` | ayghri/i-have-adhd, `723af7d9afaf43eb871dbcce6129e2bf80de90d5` | MIT |
| `stop-slop` | hardikpandya/stop-slop, `8da1f030185bdfe8471220585162991eaeb970e9` | MIT |
| `lesson-learned` | softaworks/agent-toolkit, `3027f20f3181758385a1bb8c022d4041dfb4de84` | MIT |
| `deprecation-and-migration` | addyosmani/agent-skills, `1401c8b8030e023baeebb31781a6653fe8e93026` | MIT |
| `skill-creator` | anthropics/skills, `9d630808e4add0a7146de4af9384155d5dee350a` | Apache-2.0 |

These are modified OMP adaptations; their provenance files describe the modifications. `skill-creator` retains its supporting scripts, references, `LICENSE.txt`, and `NOTICE.txt`; its execution remains subject to OMP approval policy.


## Documentation and ADRs

File: `agent/skills/documentation-and-adrs/SKILL.md`

Source: <https://github.com/addyosmani/agent-skills/blob/0d52faf08da5a706616e7b1ae05226940c387ad1/skills/documentation-and-adrs/SKILL.md>

Copyright (c) 2025 Addy Osmani.

License: MIT. The permission notice below applies to this file.

## Humanizer

File: `agent/skills/humanizer/SKILL.md`

Source: <https://github.com/blader/humanizer/tree/e2e92e7b4b8229253ed5c8e81dc65463fdeddda5>

Copyright (c) 2025 Siqi Chen.

License: MIT. The permission notice below applies to this file.

This documentation-only adaptation preserves technical facts and requires explicit invocation. It excludes upstream CLI and plugin files.

## MIT permission notice for the additions above

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Complete portable skill assets

This refresh includes the installed generic skill references, templates, images, licenses, and provenance that the earlier file allowlist omitted. It does not import new upstream implementations or claim that an MIT label by itself establishes authorship.

- `writing-for-agents` retains Matt Pocock's MIT license and source revision `c55ee46073ed923f86ce59a5eb3b6d895095d1b7`, plus the additional Softaworks attribution recorded in its provenance.
- React, Supabase, and shadcn support files retain their embedded authorship and source links. Their existing provenance limitations are not resolved by this snapshot.
- The public export omits organization-specific skills and runtime state. Home-relative paths replace workstation paths. Taste's browser inspection instructions use an approved `CHROME_PATH`. Historical acceptance evidence in provenance is not verification of this export.

## Plugin and extension manifests

`plugins/package.json`, `plugins/bun.lock`, and `plugins/omp-plugins.lock.json` record the existing installation's package versions, dependency integrity, and enabled state. Plugin runtime code, `node_modules`, marketplace caches, and generated machine-specific registries are not redistributed here. Installations remain subject to each package's own license and lifecycle behavior.

Use the plugin guide for installation and source-pin details. A marketplace fallback version `0.0.0` is not a substitute for an immutable source pin.

## Portable refresh: 2026-10-19

The following additions preserve licenses and source metadata in their skill directories. These are recorded upstream terms, not a blanket clearance for all assets or downstream uses.

| Component | Source revision | Recorded license |
| --- | --- | --- |
| Archify | [tt-a1i/archify](https://github.com/tt-a1i/archify/tree/68be1e0971208ef0b1550ec3b29f3d4d177f3cd6) | MIT; separate font and brand-mark terms |
| Taste | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill/tree/f624f37a8c650b9cc550253104925efe4c8de246) | MIT; photo/font rights separate |
| Impeccable | [pbakaus/impeccable](https://github.com/pbakaus/impeccable/tree/c74755d920985f7a92cef691ca970ba95f90126e) | Apache-2.0 |
| Spring proxy compatibility | [yalishevant/kotlin-backend-agent-skills](https://github.com/yalishevant/kotlin-backend-agent-skills/tree/fd0ed521d22efd28221d532c9abab97af0b9bf0e) | MIT, copyright 2026 Anton Yalyshev |
| UI UX Pro Max | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/09170eec67eefd46a7ae85de61b40c194020f997) | MIT |

`service-documentation` is locally authored. It records Zensical 0.0.71 at commit `786383193ba87e7091456e3e30926375b1510127`, under MIT. Only configuration, instructions and dependency locks are included, not Zensical or its dependency binaries.

### Separate asset terms and unresolved issues

- Archify's [third-party notices](agent/skills/archify/THIRD_PARTY_NOTICES.md) and font license are retained. Brand vectors include attribution, ShareAlike, non-commercial and trademark restrictions. In particular, the recorded Vue artwork terms are CC BY-NC-SA 4.0. Do not infer commercial redistribution rights from Archify's MIT license.
- Taste's photo and font URLs do not transfer asset rights. Review the provider's terms before downloading or publishing assets.
- React's existing missing-license-text concern remains unresolved. Supabase, shadcn and locally merged skills with incomplete provenance also remain unresolved; preserving files does not establish redistribution clearance.
- `grill-me`, `prototype` and `improve-codebase-architecture` record MIT upstream provenance but do not carry standalone license files in the installed source. Review and preserve the applicable upstream copyright and permission text before further redistribution.
- This export does not resolve missing source notices or certify compliance.

Public portability modifications replace personal paths, require explicit browser selection for Taste inspection and remove unavailable company-skill references. Generated renders, dependencies, runtime state and private acceptance reports are excluded. Upstream originals and available licenses remain alongside adaptations.

## Portable refresh: OMP 19.0.0

### Documentation review

Files: `agent/skills/documentation-review/`.

This modified OMP adaptation combines Storybook's documentation-review guidance at revision `f64308bb3b1fc85acddd3b35b43bf8b9d87db823` (MIT, copyright (c) 2024 Storybook) and Cloudflare's Reviewing Docs guidance at revision `64c952815f4fd94e56827d63a08ce64298999579`. Cloudflare's repository documentation license is conservatively applied to the Markdown guidance: CC BY 4.0, attribution to Cloudflare contributors.

The adaptation is distributed under CC BY 4.0. Its [license and attribution](agent/skills/documentation-review/LICENSE.md) preserve source links, modification details, the Storybook MIT notice and CC legal-code links; [provenance](agent/skills/documentation-review/provenance.json) records exact source paths. Preserve those notices. No upstream scripts or runtime are included; no endorsement is implied.

### Source-to-documentation workflow

`documentation-and-adrs` adds locally authored guidance and a [bounded research provenance record](agent/skills/documentation-and-adrs/SOURCE-TO-DOCS.provenance.json). Its pinned Microsoft Deep Wiki, natsu1211 DeepWiki, wshobson documentation-generation and FSoft CodeWiki sources are conceptual research references, not imported code, templates, agent definitions or instruction text. No upstream runtime, index, provider configuration or installer is included.

### Omitted pending redistribution clearance

`karpathy-guidelines` is deliberately not redistributed. The local adaptation cites `multica-ai/andrej-karpathy-skills` at revision `2c606141936f1eeef17fa3043a72095b4765b9c2`, whose recorded MIT declaration lacks a standalone license/copyright notice. The local provenance explicitly leaves redistribution clearance unresolved. This snapshot does not invent a notice or treat the declaration as clearance. Existing unresolved notices elsewhere in this document remain unresolved.
