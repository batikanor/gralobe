# Project agent instructions

## Website identity

Use Ember as the default theme for Gralobe’s website, shared scenes, embeds
and AI prompts. Keep the colors of data scales and individual map examples
independent of the site theme.

Keep Gralobe’s bottom-right flat map / globe (G) and fullscreen (F) controls
on by default in interactive maps, generated examples, prompts and embeds.
Hide them only when explicitly requested. Preserve the current selection and
playback when switching views. Copied iframe markup must allow fullscreen.

## Hosting

All environments, runtimes, databases, uploads and static assets must use Hetzner.
Vercel resources and deployments require direct owner approval for the specific
project, environment and service. Existing deployments and configuration are not
approval. Preserve historical recovery material without re-enabling deployment.
Keep automatic Vercel Git deployments disabled in `vercel.json`.

## Development and validation

Run application package installation, builds, tests and development servers in
Docker containers. Do not require a host Node.js runtime or package manager.
See CONTRIBUTING.md for Docker Compose commands. Preserve existing application layout.
Read `.github/AI_GUIDELINES.md` for contribution and test requirements.

## Visual review of maps and examples

For changes to the site, examples, map renderer or controls, run the Docker
browser suite and the full example review in CONTRIBUTING.md. Exercise all gallery
maps, story pages and homepage scenes on desktop, touch tablet and narrow
phone layouts. Include new examples in the gallery so discovery covers them.
Check both projections, playback, fullscreen, deep links, and embeds where
supported. Review the rendered contact sheets and inspect full-size images
directly for missing geography, wrong camera framing, illegible labels,
clipping and overlaps. Passing DOM assertions alone cannot verify the map.

Keep the cross-device Playwright goldens under version control. Inspect the
actual image and diff before accepting an intentional visual change. Never
update snapshots just to get a green run. Fix findings, repeat affected
checks and verify the built staging site before reporting success. Report
test coverage and distinguish browser emulation from physical devices.
