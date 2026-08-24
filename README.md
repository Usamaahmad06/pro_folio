# Usama Ahmad — Portfolio

Public profile site for [Usama Ahmad](https://github.com/Usamaahmad06): AI / Machine Learning Engineer in Verona. One URL for the CV, GitHub, QuizPatente Bilingue, and the rest of the work.

## How to share it

This site *is* the profile. After you deploy it (see below), paste the URL on LinkedIn, in WhatsApp, in an email — anywhere a link works. People who open it see:

- Name, title, location, phone, email
- GitHub: [Usamaahmad06](https://github.com/Usamaahmad06)
- QuizPatente Bilingue and every other CV project
- Experience, education, skills, certifications, languages, awards
- A [Word CV download](/Usama_Ahmad_CV.docx)

## Run locally

Needs Node 20+.

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:43217](http://127.0.0.1:43217).

```bash
npm run build
npm start -- --port 43217
```

## Get a URL you can drop anywhere

The local / Cursor preview address only works on this machine. For a public link:

1. Push the repo to GitHub (or keep this Origin repo).
2. Import it on [Vercel](https://vercel.com) — no extra config.
3. Use the `https://….vercel.app` URL as the profile link.
4. Add that URL to LinkedIn → Contact info → Website, and to Featured.

## Update the CV later

- Identity and skills: `src/content/profile.ts`
- Jobs, school, certificates: `src/content/resume.ts`
- Projects: `src/content/projects.ts`
- Replace `public/Usama_Ahmad_CV.docx` with a new Word file of the same name.

## Stack

Next.js, TypeScript, Tailwind CSS, shadcn/ui.
