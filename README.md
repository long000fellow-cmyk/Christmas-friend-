# 🎄 Find Your Christmas Friend

A free, no-backend Secret Santa website. Add names, draw, and pass the device around so everyone privately finds who they're gifting.

- Nobody can draw themselves
- Everything runs in the browser, so no data is stored or sent anywhere
- Optional budget and gift date shown on each reveal

## Deploy on GitHub Pages

1. Create a new repository on GitHub (e.g. `christmas-friend`), set it to **Public**.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select branch `main` and folder `/ (root)`, then **Save**.
5. After a minute your site is live at `https://<your-username>.github.io/christmas-friend/`.

### Or with git

```bash
git init
git add .
git commit -m "Christmas friend site"
git branch -M main
git remote add origin https://github.com/<your-username>/christmas-friend.git
git push -u origin main
```

Then enable Pages as in step 3 above.
