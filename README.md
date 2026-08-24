# Usama Ahmad — Portfolio

Public profile site for [Usama Ahmad](https://github.com/Usama06): a LinkedIn-ready portfolio of work shipped in Cursor and on GitHub.

## How this works

LinkedIn is a directory. This site is the proof.

1. Recruiters open one URL instead of hunting through repos.
2. The homepage answers who you are, what you have shipped, and how to reach you.
3. You deploy the site, then paste the live URL into LinkedIn **Contact info → Website** and **Featured**.
4. New Cursor projects are added in `src/content/projects.ts`. They show up on Home, Work, and the Cursor filter.

The full playbook lives at `/linkedin`.

## What is on the site

| Project | Source | Links |
| --- | --- | --- |
| LinkedIn profile portfolio | Built in this Cursor Cloud Agent session | this repo |
| Enterprise PDF Generator | GitHub | [live](https://pdf-generator-one-xi.vercel.app) · [code](https://github.com/Usama06/pdf-generator) |
| Voice Mapper | GitHub | [code](https://github.com/Usama06/voice-mapper) |
| Forkero | Collaboration | [code](https://github.com/castanedazen/forkero) |

This workspace had no earlier Cursor Cloud Agent runs on the same repository, so the Cursor filter currently lists this site. Public GitHub work is included so the profile is not empty.

## Run locally

Needs Node 20+.

```bash
npm install
npm run dev
```

Open [http://localhost:43217](http://localhost:43217) (or the port printed in the terminal if you omit `--port`).

```bash
npm run build
npm start
```

## Put it on LinkedIn

1. Deploy (Vercel is the fastest path: import the repo, production URL is your portfolio).
2. LinkedIn profile → pencil on the intro card → **Contact info** → Website (Personal).
3. **Featured** → Add a link to the homepage, and optionally the PDF generator live URL.
4. Align your headline with the site, for example: `Full Stack Developer | React, TypeScript, Node`.
5. Share the URL once. When you add a project, share it again.

## Add a project

Edit `src/content/projects.ts`. Copy an existing object and set:

- `source: "cursor"` for Cursor agent work
- `source: "github"` for your repos
- `source: "collaboration"` for other teams

Profile copy, email, and skills live in `src/content/profile.ts`. LinkedIn steps live in `src/content/linkedin.ts`.

## Stack

Next.js, TypeScript, Tailwind CSS, shadcn/ui.
