# Halogenius Ideas: free resources page

Static site for GitHub Pages: free downloads grouped by video, plus a link to the Paystack support page.
No build step, no keys. The QR code in each video points to `/#<video id>`, e.g. `/#hi-002`.

## Add resources for a new video
1. Put the files in `files/<id>/` (e.g. `files/hi-003/`) and the thumbnail in `assets/<id>.jpg`.
2. In `resources.js`, copy a group to the top of `RESOURCES` and fill it in.
3. Commit and push. GitHub Pages updates in about a minute.

## Download counts (Firebase, optional)
Each Download click adds 1 to `downloads/<video id>--<file id>` in Firestore.
1. Firebase console: create a project, add a Web app, create a Firestore database.
2. Paste the web config (apiKey, authDomain, projectId, appId) into `SITE.firebase` in `resources.js`.
   This config is public by design. Never put a service account or Paystack key in this repo.
3. Publish the rules: paste `firestore.rules` into Firestore > Rules (or `firebase deploy --only firestore:rules`).
   They allow +1 only; nobody can read, change or delete counts from the site.
4. Read the counts in Firestore > Data > downloads.

## Safety
- No payment keys anywhere: the support button links to the Paystack hosted page.
- A Content-Security-Policy in `index.html` only allows scripts from this site and gstatic (Firebase).
