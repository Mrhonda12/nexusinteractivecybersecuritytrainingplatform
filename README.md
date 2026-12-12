Nexus Cybersecurity Lab

Nexus is a one-page site for beginners learning how to recognize phishing, understand access permissions, and read security alerts. Marc Hernandez built it with v0 for a Handshake project and deployed it on Vercel.

Try the lab

Open Phishing Awareness and review the learning objectives. The five other modules cover website maintenance, network security, log analysis, access management, and incident response.

Take the five-question quiz. Review the explanation for each answer, then restart to practice missed questions.

Pause the simulated dashboard when a warning appears. Compare a failed-login warning with a routine backup message. Which event would you investigate first, and what additional information would you need?

The dashboard generates sample activity in the browser. Its uptime, traffic, and alerts are fictional. Nexus does not monitor your device or scan a network.

Run locally

Use Node.js and pnpm. The project specifies pnpm 12.3.4 in package.json.

pnpm install --frozen-lockfile
pnpm dev

Open localhost:3000 or the address printed in the terminal. The lessons and quiz require no account or API key.

Edit the content

To change

Open

Page sections

app/page.tsx

Lessons and objectives

training-data.ts

Quiz questions and answers

quiz-data.ts

Simulated events

monitoring-dashboard.tsx

Planned features

roadmap-timeline.tsx

The site uses Next.js, React, TypeScript, and Tailwind CSS. Run pnpm exec tsc --noEmit to check types separately, then pnpm build to create a production build.

Roadmap

Planned features include live website uptime checks, security log analysis, interactive training scenarios, and AI-assisted security recommendations.
