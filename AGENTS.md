<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Site copy and data live in `src/content/` (site details, project articles, desk/journey/interests); pages only render it. Why: articles stay easy to update without touching layout.
- Newspaper building blocks (masthead, gears, headline reveal, article panel) live in `src/components/paper/`. Why: one place for the shared print look and motion.
- Interactive elements carry `data-*` hooks (`data-filter`, `data-open`, `data-gallery-*`, `data-reveal`, `data-theme-toggle`) and article panels are native `<dialog>` elements always present in the page. Why: `scripts/export_static.py` snapshots the running pages into plain HTML for GitHub Pages and its small script relies on those hooks.
- After changing pages or content, re-run `python3 scripts/export_static.py` against the dev server to refresh the static GitHub Pages package. Why: the static copy is a snapshot, not a live build.
- `scripts/build_single_file.py` merges the static package into one self-contained `index.html` (pages become `main[data-page]` sections switched by `#/page` links, pictures embedded once in a script map); run it after `export_static.py`. Why: Hardik uploads a single file to GitHub Pages.
