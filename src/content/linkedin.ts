export const linkedinSteps = [
  {
    title: "Put the live URL on your profile",
    body: "On LinkedIn, open your profile, click the pencil on the intro card, then Contact info. Add this site as Website (Personal). That field is what people see when they click your name from a search result.",
  },
  {
    title: "Feature the site, not just the repo",
    body: "Scroll to Featured. Add a link to the homepage and, if you want, a second link to a live project such as the PDF generator. Featured is the first thing recruiters see after your photo.",
  },
  {
    title: "Match your headline to this page",
    body: "Use a headline that the site can back up, for example: Full Stack Developer | React, TypeScript, Node. Avoid a generic Open to work line with no craft behind it.",
  },
  {
    title: "Rewrite About around shipped work",
    body: "Three short paragraphs: what you build, two or three projects with outcomes, and what you want next. Link this portfolio in the first paragraph so the About section has somewhere to go.",
  },
  {
    title: "Post it once, then keep it current",
    body: "Share the live URL with a short note: what the site is, one project you are proud of, and that you built it in Cursor. When you finish another Cursor agent project, add it in src/content/projects.ts and post again.",
  },
] as const;

export const howThisWasMade = [
  {
    title: "You ask Cursor to build a public profile",
    body: "A portfolio is a website, not a PDF. You describe who you are, what should be on the page, and that LinkedIn is the audience. Cursor then scaffolds a real app — here, Next.js with TypeScript and Tailwind.",
  },
  {
    title: "Real projects go in, not placeholders",
    body: "This site pulled your public GitHub work (PDF Generator, Voice Mapper, Forkero) and this Cursor Cloud Agent session. Each project has a problem, an outcome, and links. No lorem ipsum.",
  },
  {
    title: "You deploy, then paste the URL into LinkedIn",
    body: "Run it locally with npm run dev. For a public link, deploy to Vercel (or any Node host), then add that URL to LinkedIn Contact info and Featured. That is the whole loop.",
  },
] as const;
