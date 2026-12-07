# Annepu Akhila — Full Stack Developer Portfolio

A modern, dark-themed, production-ready developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, **React Hook Form**, **Zod**, and **Resend**.

All personal details, education, skills, experience placeholders, projects, social links, and resume paths live in a single centralized file: [`data/portfolio.ts`](data/portfolio.ts).

---

## Features

- **Centralized Customization**: Edit `data/portfolio.ts` to update your bio, stats, skills (including toggling individual technologies on/off), experience timeline, projects, education, and social links without touching UI components.
- **Resume-Aligned Profile**: Pre-filled with Annepu Akhila's education, core languages (`Python`, `C`, `Java`), MS Office skills, co-curricular involvement, traits, and contact info, while clearly tagging placeholder experience and project slots.
- **Interactive UI & Motion**: Sticky glassmorphic navbar, animated hero role typing, scroll-triggered section reveals, animated achievement counters, category-filtered skills and projects, and accessible reduced-motion support.
- **Secure Contact Form**: Client-side validation with React Hook Form + Zod and server-side validation + email delivery via `POST /api/contact` powered by Resend.
- **Downloadable Resume**: Serves [`public/resume.pdf`](public/resume.pdf) directly from the navigation bar and hero section.
- **SEO & Metadata Ready**: Open Graph metadata, Twitter card metadata, dynamic `<title>`, and custom vector favicon (`app/icon.svg`).

---

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Forms & Validation**: React Hook Form + Zod
- **Email Delivery**: Resend (`RESEND_API_KEY`)
- **Deployment**: Vercel

---

## Local Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` and fill in your Resend credentials:

   ```bash
   cp .env.example .env.local
   ```

   Required variables in `.env.local`:

   - `RESEND_API_KEY`: Your Resend API key from [resend.com/api-keys](https://resend.com/api-keys)
   - `CONTACT_TO_EMAIL`: Email address where contact messages should arrive (defaults to `akhilaannepu31@gmail.com`)
   - `CONTACT_FROM_EMAIL`: Verified Resend sender (use `Portfolio Contact <onboarding@resend.dev>` for testing)
   - `NEXT_PUBLIC_SITE_URL`: Public URL for Open Graph metadata (e.g. `http://localhost:3000` locally or your Vercel URL in production)

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Verify production build & checks**

   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   ```

---

## Customizing Your Portfolio

1. **Data & Content**: Edit [`data/portfolio.ts`](data/portfolio.ts).
   - Update `personal.social.github` and `personal.social.linkedin` with your real profile URLs.
   - Replace placeholder entries in `experience`, `projects`, and `educationSection.certifications` with your real work, repositories, and live links.
   - Set `enabled: false` on any item in `skills` that you do not want displayed.
   - Toggle `educationSection.enabled` to `false` if you wish to hide the Education & Certifications section.
2. **Profile Photo & Project Screenshots**:
   - Replace `public/images/profile-avatar.svg` (and update `personal.profileImage` in `data/portfolio.ts`).
   - Replace screenshots in `public/images/projects/`.
3. **Resume PDF**:
   - Replace `public/resume.pdf` with your final PDF file.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Add the environment variables from `.env.example` inside **Project Settings -> Environment Variables**:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL`
   - `NEXT_PUBLIC_SITE_URL` (set to your deployed `https://...vercel.app` or custom domain)
4. Click **Deploy**. Vercel automatically detects Next.js and runs `npm run build`.
