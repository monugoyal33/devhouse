# DevHouse website

React 18 + Vite. Every page is prerendered to HTML, so search engines read the full content.

    npm install
    npm run dev       # work on the site
    npm run build     # writes the finished site to dist/

Upload the contents of `dist/` to your hosting.

## Where to change things

| What | File |
| --- | --- |
| Domain, email, phone, WhatsApp, social links, form endpoint, client reviews | `src/data/site.js` |
| Page titles and descriptions for Google | `src/data/seo.js` (services: `src/data/services.js`) |
| Services, projects, industries, process, FAQs, tools | the matching file in `src/data/` |
| Colours, type and spacing | top of `src/styles/global.css` |
| Illustrations | `src/components/Art.jsx` |

**Project screenshots:** keep source images in `src/assets/work/`. `npm run optimize:images` generates responsive WebP versions and a JPEG fallback in `public/work/`; set `image`, `imageWidth`, and `imageHeight` on the project in `src/data/projects.js`.

**Contact form:** with `formEndpoint` empty, the form opens the message in WhatsApp or email. Set it to a URL that accepts a JSON POST to receive messages directly.
