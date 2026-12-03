# Studio 27B website

Static site: open index.html, or host on GitHub Pages.

## Host on GitHub Pages
1. Create a new repository on GitHub (for example `studio27b`).
2. Upload every file in this folder to the repository root. All files sit at the top level, no folders.
3. Go to Settings > Pages. Under "Build and deployment", choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. Your site appears at https://<your-username>.github.io/<repo-name>/ in a minute or two.

## Custom domain (studio27b.in)
1. In Settings > Pages, enter `studio27b.in` under "Custom domain" and save (this adds a CNAME file).
2. At your domain registrar, add four A records for `@` pointing to:
   185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   and a CNAME record for `www` pointing to `<your-username>.github.io`.
3. Once DNS updates, tick "Enforce HTTPS".

## Editing content
- Projects and news: data.js
- Styles: site.css
- Effects and shared header/footer: site.js
- Images: 01.jpg to 12.jpg (replace the placeholder Unsplash photos with your own, keeping the file names or updating data.js)

The contact form does not send email yet. To make it work, connect it to a form service such as Formspree or Netlify Forms.
