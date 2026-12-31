# Diagrams and charts

This page describes documentation media, not a real service's architecture. A static explanation is the primary source for readers who cannot use an interactive diagram.

## Interactive diagrams

For new service handbooks without an existing convention, default process and architecture diagrams to the local Archify skill. Read its schema and authoring contract before creating editable JSON. Cite evidence beside the diagram, label assumptions, and keep the full explanation searchable outside the viewer. Default to no animation; handbook motion requires an explicit request.

The local Archify adapter writes one standalone HTML file:

```sh
node $HOME/.omp/agent/skills/archify/generate.mjs architecture /absolute/path/system.json /absolute/path/system.html
```

Copy the reviewed HTML into `docs/assets/`. Include the editable JSON only if it is safe to publish. Link the files from the documentation page:

```markdown
[Open interactive diagram](assets/system.html) · [Read editable source](assets/system.json)
```

For an inline view, use a descriptive frame title and keep the explanation outside the frame.

```html
<iframe src="assets/system.html" title="Interactive component diagram"
        width="100%" height="560" loading="lazy"></iframe>
<p><a href="assets/system.html">Open the diagram in a separate page</a></p>
```

Only embed reviewed local HTML. Same-origin HTML can execute scripts with the site's privileges. An iframe is not a security boundary for arbitrary downloaded content. Keep the site free of secrets and authentication state. Check keyboard navigation, focus, contrast, exports, and reduced-motion behavior when verification is authorized.

## Charts
Use a table or lightweight labelled plot for qualitative comparisons, explicitly identifying ratings and positions as judgments rather than measurements. For measured charts retain the source/date, units, population/time window, aggregation, missing-data handling, axis choices and an accessible underlying table. Keep editable source and reviewed data or a safe derivation alongside exports. Verify in the intended host, not only chat. No additional chart renderer is installed by this workflow.

## Paths and delivery

These patterns assume this page is `media.md` and `use_directory_urls = false`. It becomes `media.html`, beside `assets/`. Use relative paths without a leading slash. If a page moves into a subdirectory, adjust raw HTML paths from the generated page location. Markdown links to other pages use their `.md` source paths.

Keep the template's normal page navigation. Do not enable instant navigation without checking embedded scripts across page changes. Review the complete generated output before publication, including source JSON, HTML, and media metadata.
