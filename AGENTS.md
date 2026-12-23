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
- The envelope (`src/components/ui/le-invite-scroll-to-unwrap.tsx`) is a vendored 21st.dev component kept as `@ts-nocheck`; customise it with small targeted edits and the `LETTER_CSS` override block, not rewrites. Why: its motion is hand-authored.
- It is loaded with `React.lazy` inside `<ClientOnly>` and its textures are same-origin files. Why: it needs WebGL and CORS-readable images.
- Letter copy lives in `src/components/letter/letter-content.ts`. Why: wording changes without touching layout.
- Media the page needs (envelope textures, flower video) lives in `public/letter-media/` and is referenced by plain `/letter-media/...` paths, never `/__l5e/` asset pointers. Why: the site is also deployed on Vercel, where Lovable asset URLs do not exist.
