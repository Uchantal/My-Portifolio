# Chantal: Full-Stack Software Engineer Portfolio

A responsive personal portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Run locally

Requires Node.js 20 or newer.

From the repository root:

```bash
cd Chantal
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create a production build with:

```bash
npm run build
npm start
```

## Customize

- Update name, email, social links, skills, experience, and education in `Frontend/data/site.ts`.
- Add or edit projects and case-study content in `Frontend/data/projects.ts`.
- The hero portrait is stored at `public/chantal-profile.jpeg`.
- Put project images in `public/projects/` and reference them from `data/projects.ts`.
- Connect `Backend/services/contact.ts` to Resend, SendGrid, Nodemailer, or another email provider before publishing.

## Structure

```text
Chantal/
├── Frontend/       # Components and portfolio content
├── Backend/        # Validation and server-side services
├── app/            # Thin Next.js route layer (framework-required)
├── public/         # Images and static files
└── configuration files
```

Every project in `data/projects.ts` automatically receives a page at `/projects/[slug]`.
