# Publishing changes to maratg2.ru

When Marat requests a change, verify it, commit the requested files, and push to `origin/main`. Deploy the pushed commit through the existing Coolify application `MaratG2 Prod`. Marat has authorized this workflow for each change unless he asks to defer publication.

If Coolify has already queued the same commit, follow that deployment. Wait for it to finish and for the application to become healthy. Check the affected pages on https://maratg2.ru and include the live links and deployed commit in the completion message.
