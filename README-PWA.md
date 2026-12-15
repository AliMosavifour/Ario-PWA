# Ario as a web app (PWA) on GitHub Pages

## Put it online (once)
1. On GitHub make a new repository (for example `ario`), public.
2. Upload **everything inside this folder** (not the folder itself) to the repository root, including the hidden file `.nojekyll`.
   The website upload takes at most 100 files at a time and this folder has more, so use `git` (or GitHub Desktop):
   ```
   cd the-unzipped-folder
   git init
   git add -A
   git commit -m "Ario PWA"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/ario.git
   git push -u origin main
   ```
3. *Settings → Pages → Build and deployment*: Source = **Deploy from a branch**, Branch = **main**, folder = **/ (root)**, Save.
4. After a minute the app is at `https://YOUR-NAME.github.io/ario/`.

## Install it
- **Android / Chrome:** open the address; a small card «Ario را نصب کن» appears (or: ⋮ menu → *Install app*).
- **iPhone / Safari:** Share button → *Add to Home Screen*.
- **Computer (Chrome / Edge):** the install icon at the right end of the address bar.

## Sign-in (Supabase)
If people sign in with email links, add the address to Supabase: *Authentication → URL Configuration → Redirect URLs*:
`https://YOUR-NAME.github.io/ario/`

## Update
Build again (`npm run build:pwa` in the project), upload the new `pwa/` files over the old ones. Everybody gets the new version the next time they open the app online.

## What differs from the Android app
Native-only parts (home-screen widgets, scheduled phone notifications, app lock, saving to the gallery, calls in the background, …) are not available or are simpler in the web app. Data on the website lives in the browser of that device; signed-in data is the same account as the Android app.
