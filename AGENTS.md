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

# Architecture Decisions

- Public content remains in separate TanStack routes so home, history, joining, privacy, and contact pages are directly linkable and indexable.
- Public news is read through a server function; all news administration uses the existing server-validated admin password to keep privileged credentials off the browser.
- News media uses a private `news-images` bucket and short-lived signed URLs because public buckets are disabled for this workspace.- Sitemap is router-derived (src/lib/sitemap.ts + staticData.sitemap on every route) so new pages must declare inclusion explicitly.
- Member email is unique case-insensitively (DB index) and join-form validation lives in one shared zod schema used by client and server.
- Background videos use iOS-compatible muted inline autoplay plus generated poster frames so restricted autoplay never leaves an empty background.
- Background videos and logos are served as web-optimized copies (≤1280px, faststart MP4 without audio, ~512px WebP logo) so mobile and in-app browsers load quickly.
- News photos are resized (≤1200px) and re-encoded to WebP in the admin browser before upload, and the public news list is paginated (server offset + IntersectionObserver) so older items load only on scroll.
