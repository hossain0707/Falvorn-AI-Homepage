# Deployment and release runbook

> Reviewed 2026-12-14 (KST). Runtime baseline: `e73743d414a34961f42341a27caee9be1bb71136`. This documentation-only consolidation does not change the deployed application.

## Project identity

- GitHub: hossain0707/Falvorn-AI-Homepage; main branch is source of truth.
- Vercel project: falvorn-ai-homepage; project ID `prj_3vIzAuSKoUUlkamWEbylq5wOHmyI`.
- Team ID: `team_ld0IOXvEO5BtaXuCppcBNKHJ`.
- Git repository ID: `1437318856`.
- Production alias: https://falvorn-ai-homepage.vercel.app/
- Build: `npm run build` (includes check); output dist; clean URLs; Node >=20.
- Current verified production: `dpl_8CgSaRxdB6da9NC99U1v3Q4t5tPi` at `e73743d414a34961f42341a27caee9be1bb71136`; staging `dpl_GfEaeb4UyWdjgZWjjbFMsPvxHc4g`.

These are project identifiers, not credentials. Never commit tokens or export secrets. Do not assume automatic Git deployment; the verified workflow used explicit Git-source Vercel deployments. Check integration and target before every release.

## Normal release procedure

1. Inspect Git status/current HEAD; confirm requested scope. Review changed files and canonical data. Avoid force-push and unrelated edits.
2. Run npm run check and npm run build; review output. Serve dist and execute the browser checklist if available. Record exact limitations.
3. Commit intended changes with descriptive message; update main with a non-force/expected-head guard or reviewed PR. Confirm exact resulting commit and relevant tree entries.
4. Create a Vercel staging/preview deployment for the exact commit on the verified project/team. Wait within the active task for terminal status; inspect build events and relevant checks. If build fails, fix the cause, do not publish failed output.
5. Only when owner has authorized production, deploy the same verified Git commit to production. Confirm READY, git commit metadata and public alias. Staging and production are separate builds, not proof of identical runtime environment.
6. Check production route and live browser interactions if available. Update PROJECT_STATUS and CHANGELOG, distinguishing latest runtime deployment from later docs-only commits.

## Add a product film safely

1. Obtain owner-approved MP4, keep exact filename, confirm dimensions/duration/codec and decode integrity. Current assets are silent H.264 720p product films; future media may require an explicit format review.
2. Record file byte count and Git blob SHA-1. With local Git:
   ```sh
   git hash-object assets/<approved-file>.mp4
   ```
   Use actual path, not the literal placeholder. Git blob hash is SHA-1 of the blob header plus bytes, not bare file SHA-1. For large-file connector limitations, owner uploads via [GitHub assets upload](https://github.com/hossain0707/Falvorn-AI-Homepage/upload/main/assets); do not silently substitute or compress approved media.
3. Register id, name, title, duration, file, bytes, sha, desc, note, url, cta, required and tone in content/films.json. Use canonical product entry URL. Keep existing entries/order. If preparing before upload, set required false; absent optional film is omitted. Never release a missing intended film.
4. Verify actual Git tree asset SHA/size against registry after upload; set required true for approved release. Existing required film assets must remain unchanged.
5. Update targeted checks and registry docs. Shared renderer supplies native autoplay/loop/muted/playsinline/controls; JS handles fullscreen and reduced motion. Use approved distinct palette. Test grid layout and 4+ future films if applicable.
6. Staging then authorized production, confirm build and alias. Do not claim live playback unless tested.

## Journal publishing

Authorized GitHub contributors edit content/posts.json, review and commit. Studio generates draft/export only. Browser refresh can read new valid public posts subject to cache/fetch; deployed bundled fallback updates on build. No public write endpoint or password in client. For other content/layout changes deploy the verified runtime.

## Rollback and incidents

If production is defective, identify last known-good production deployment and corresponding Git commit. Obtain owner authorization for rollback, use Vercel rollback/alias promotion for that known release, verify alias and browser smoke tests, then make a normal corrective Git commit. Avoid force-resetting main. Record why, scope, exact previous/new IDs and unresolved issue. Check current Vercel deployment behavior before executing rollback; do not assume alias automation is unchanged.

## Documentation-only releases

Root Markdown and docs/history are not included in the current static builder output. Commit documentation without redeploying the website when runtime and assets remain unchanged. Verify tree diff and links instead. A later documentation HEAD is expected to differ from the live runtime SHA.
