# Shreyash Kumar Singh: portfolio

A portfolio built from a live 3D particle scene. Visitors choose what to see, each choice
reshapes the particles, and a daily "signal storm" game gives them a reason to return.

Vite, plain JavaScript and Three.js. No backend.

## Run it

Needs Node.js 20 or newer.

    npm install
    npm run dev        # local development
    npm run build      # production site in dist/
    npm run preview    # check the production build

## Change the content

Edit `src/content.js`. Also replace `public/Shreyash_Kumar_Singh_Resume.pdf` when your résumé changes.

| To change | Edit |
|---|---|
| Text, links, bullets, skills | `src/content.js` |
| The question and menu choices | `src/pages.js` |
| Particle shapes | `src/shapes.js` |
| Colours and motion | `src/scene.js` |
| The game | `src/storm.js` |
| Layout and type | `src/style.css` |
| Page title, social preview | `index.html`, `public/og.jpg` |

A new project needs more than a content entry: add its id to `ORDER` and `SIDE` in `src/pages.js`,
a shape in `src/shapes.js`, a motion branch in the shader and a colour pair in `src/scene.js`.

## Deploy

### Vercel (recommended)
1. Push this folder to a new GitHub repository.
2. In Vercel, import the repository. It detects Vite (build `npm run build`, output `dist`).
3. Deploy and check the preview address.
4. In the project's domain settings add `shreyashkumarsingh.in` and `www.shreyashkumarsingh.in`,
   then set the DNS records Vercel shows at your domain registrar.

Your domain may currently point to an older site. Moving it replaces that site.

### Netlify
Import the repository with build command `npm run build` and publish directory `dist`,
or run the build yourself and drag the `dist/` folder into Netlify's manual deploy.

### GitHub Pages
Run `npm run build` and publish the contents of `dist/` (a `gh-pages` branch or a Pages workflow).

Opening `dist/index.html` straight from disk will not work. Serve it with `npm run preview`.

## Before you share it
- [ ] Open every live demo and repository link. Render apps can be slow to wake.
- [ ] Try it on your own phone and an older laptop.
- [ ] Confirm ISRO allows the internship details to be public.
- [ ] Decide about your phone number. It is behind a button, but it is in the code and the PDF.
      To remove it, set `phone: ''` in `src/content.js` and upload a PDF without it.
- [ ] If your address is not `www.shreyashkumarsingh.in`, update the URLs in `index.html`.

## Good to know
- Streaks and stars are stored in the visitor's browser only.
- Without WebGL the site still works, with a gradient background in place of the particles.
- Reduced-motion settings calm the animation. Slow devices get a lighter scene automatically.
- Each screen has its own address, e.g. `/#nexthire`, so you can link straight to a project.
- There is no analytics. Add one if you want to know whether visitors return.

## Idea for version two
A shared sky where each visitor leaves a named star. It needs a small backend, rate limiting
and name moderation.
