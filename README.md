# Sonai Manuvitha — Portfolio

A responsive, single-page portfolio built with React 18, Vite, semantic HTML, and plain CSS. Profile content is centralized in `src/data/profile.js`.

## Run locally

1. Install Node.js (an active LTS release).
2. From this folder, run `npm install`.
3. Start the development server with `npm run dev`.
4. Create a production build with `npm run build`; preview it with `npm run preview`.

## Edit portfolio content

Update `src/data/profile.js` to change the profile, bio, education, skills, projects, experience, certifications, achievements, and links. Add projects as objects in the `projects` array; the project grid and technology filter adapt automatically. Add experience and achievement objects to reveal those entries. Set `showEmptyExperience` to `false` if you want an empty experience section hidden.

Replace all `TODO` values with confirmed details before publishing. Add a portrait by replacing the initials placeholder in `Hero.jsx` with an image and meaningful alt text. Replace `public/resume.pdf` with the final resume PDF.

The contact form is frontend-only. Once `links.email` in `profile.js` is a real email address, valid submissions open the visitor's email app with a prefilled subject and message. No information is sent to a server.

## Change colors

Edit the CSS custom properties in `src/styles/variables.css`. The light palette is declared in `:root`; the dark palette is in `:root[data-theme='dark']`. Keep text and surface contrast high when changing colors.

## Deploy

### Vercel

Import the repository in Vercel and use the default Vite settings: build command `npm run build`, output directory `dist`. No environment variables are needed.

### GitHub Pages

For a project site hosted at `https://<username>.github.io/<repository>/`, set Vite's `base` in `vite.config.js` to `'/<repository>/'`. For a user or organization site at the root, keep the default base. Build with `npm run build`, then publish the generated `dist` directory using GitHub Pages (for example, a Pages workflow that uploads `dist` as the Pages artifact). Rebuild after changing the base path.

## Before publishing checklist

- [ ] Replace Intermediate / Diploma institution, year, and score.
- [ ] Replace SSC school, year, and score.
- [ ] Add accurate soft skills or remove that group.
- [ ] Replace the hackathon project placeholder name and write its actual problem, build, and outcome.
- [ ] Add a live demo URL if available.
- [ ] Add a working email address to enable direct email and the contact form.
- [ ] Replace the resume placeholder PDF with the current resume.
- [ ] Add achievements if applicable; the section stays hidden while that array is empty.
- [ ] Confirm the fellowship dates and profile links are current.
