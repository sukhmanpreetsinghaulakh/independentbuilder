# Independent Digital Builder — Portfolio starter

A warm editorial personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion.

## 1. Requirements
- Node.js 20.9 or newer
- npm
- A GitHub account
- A Vercel account

## 2. Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 3. First edits you must make
Search the project for `Your Name` and replace it with the name you want displayed. Also update:
- `app/layout.tsx`: metadata and the Vercel URL after deployment.
- `components/Navbar.tsx`: wordmark.
- `components/Contact.tsx`: replace `hello@example.com` with your real professional email and update LinkedIn.
- `components/Projects.tsx`: replace illustrative project previews and descriptions with verified screenshots, links and accurate details.

Do not publish employer-owned data, internal screenshots, confidential processes or identifiable staff information. Use sanitized demo data and obtain permission before presenting workplace projects publicly. Present the Chief Minister Instagram post as a personal milestone only, not as an endorsement or official partnership.

## 4. Deploy to Vercel
1. Create a GitHub repository.
2. Push this project to GitHub.
3. In Vercel, choose **Add New → Project** and import the repository.
4. Keep the detected Next.js settings and deploy.
5. Vercel will provide a free `*.vercel.app` address.

## 5. Learn the architecture
- `app/page.tsx` composes the page sections.
- `app/layout.tsx` defines shared HTML metadata and layout.
- `app/globals.css` contains the design system and responsive rules.
- `components/` contains each reusable section.

## Notes
- The contact CTA currently uses a `mailto:` link; it does not store leads.
- No Supabase integration is included yet. We will add it only when a real need is defined (for example, private lead management).
- The project uses illustrative CSS previews until real project screenshots are added.
