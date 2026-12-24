# Above the Clouds, With You

A small photo gallery from our trip to the mountains, 20–21 December 2026.

- **I · For you**: six photos of her, each with a few words.
- **Interlude**: our heart shadow.
- **II · Us**: the two of us, day by day.
- **Letter**: a short note at the end.

It's plain HTML, CSS and JavaScript with no build step, so GitHub Pages can host it as is.

```
index.html      the page
style.css       the look
script.js       captions and photo lists (edit the top of this file), plus the lightbox and effects
images/
  her/full/     photos of her, 2000 px
  her/thumb/    the same photos at 900 px, for the page
  us/full/      photos of us, 2000 px
  us/thumb/     the same photos at 900 px
deploy.ps1      one-command publish to GitHub
```

The original camera files (`IMG_*.JPG` in this folder) are listed in `.gitignore`, so they never get uploaded. The copies in `images/` are smaller and have their GPS location data removed.

## Look at it on your computer

Double-click `index.html`. It opens in your browser.

## Put it on GitHub Pages

1. Sign in at [github.com](https://github.com) and click **New repository**.
   Name it something like `an-khoa-moment`, set it to **Public** (free Pages needs public), and **don't** tick "Add a README".
2. Open PowerShell in this folder and run (use your own username):

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\deploy.ps1 -RepoUrl https://github.com/YOUR-USERNAME/an-khoa-moment.git
   ```

   The first time, a GitHub sign-in window will pop up.
3. On GitHub, open the repository's **Settings → Pages**. Under **Build and deployment** choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute or two the site is live at
   `https://YOUR-USERNAME.github.io/an-khoa-moment/`

### Without the script

```powershell
git init -b main
git add -A
git commit -m "Our gallery"
git remote add origin https://github.com/YOUR-USERNAME/an-khoa-moment.git
git push -u origin main
```

Then do step 3 above.

## Change the words

Open `script.js`. The `HER` and `US` lists at the top hold every caption. Change the `text: "..."` lines and save.
The hero title, chapter intros and the letter are in `index.html`.

To publish the changes, run the deploy command again.

## Add a photo

1. Make a copy around 2000 px on the long side and put it in `images/her/full/` or `images/us/full/`.
   Put a smaller copy (around 900 px) with the **same file name** in the matching `thumb/` folder.
2. Add a line for it in `script.js`, for example:

   ```js
   { id: "img_9999", w: 2000, h: 1500, meta: "18:30", text: "Your words here." },
   ```

   `w` and `h` are the photo's width and height.
