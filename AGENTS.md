<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Institution name, nav and section lists live in `src/data/site.ts`; pages read from there, so a rename is one edit.
- Shared header/footer render in `src/routes/__root.tsx`; each section is its own route file.
- Public forms write through `src/lib/forms.functions.ts` (service-role insert, zod rules in `forms.schema.ts`); tables have no anon access.

- The lifespan title belongs in the shared book/program catalogs, not a standalone section; legacy lifespan URLs permanently redirect to the library to preserve published links.
