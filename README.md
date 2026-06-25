# 🎯 Prept — AI Interview Marketplace

> Book 1:1 mock interviews with senior engineers from top companies. Get AI-powered feedback, role-specific questions, and the confidence to land your dream job.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)](https://www.prisma.io/)
[![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?logo=clerk)](https://clerk.com/)
[![Stream](https://img.shields.io/badge/Video-Stream-005FFF?logo=stream)](https://getstream.io/)
[![Gemini](https://img.shields.io/badge/AI-Gemini-4285F4?logo=google)](https://ai.google.dev/)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**Prept** is a full-stack AI-powered interview marketplace where:

- **Interviewees** can browse expert interviewers, book mock interview sessions, and receive detailed AI-generated feedback reports.
- **Interviewers** can set their availability, conduct live video interviews, and earn credits for their time.

Built as a **Final Year Project (FYP)**, this platform demonstrates a production-grade application using modern web technologies.

---

## Features

| Feature | Description |
|---|---|
| 🤖 **AI Question Generator** | Live AI co-pilot generates role-specific questions (DSA, System Design, Behavioral, etc.) |
| 📊 **AI Feedback Reports** | Post-interview analysis powered by Google Gemini with actionable insights |
| 📹 **HD Video Calls** | Powered by Stream with screen sharing, recording, and instant playback |
| 💬 **Persistent Chat** | Message interviewers before and after calls with shared resources |
| 🗓️ **Slot-based Scheduling** | Interviewers set availability; interviewees book with one click |
| 💰 **Credit System** | Subscribe for monthly credits, book sessions, interviewers earn and withdraw |
| 🔒 **Security by Arcjet** | Bot protection, rate limiting, and abuse prevention on every API route |
| 📧 **Email Notifications** | Transactional emails via Resend for bookings, confirmations, and updates |
| 💸 **Payout System** | Interviewers can request payouts with admin approval workflow |

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Language** | JavaScript / JSX |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) |
| **Authentication** | [Clerk](https://clerk.com/) |
| **Database** | PostgreSQL via [Supabase](https://supabase.com/) |
| **ORM** | [Prisma 7](https://www.prisma.io/) |
| **Video & Chat** | [Stream](https://getstream.io/) |
| **AI** | [Google Gemini](https://ai.google.dev/) |
| **Email** | [Resend](https://resend.com/) + React Email |
| **Security** | [Arcjet](https://arcjet.com/) |
| **UI Components** | [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/) |
| **Animations** | [Motion](https://motion.dev/) (Framer Motion) |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- **PostgreSQL** database (or a [Supabase](https://supabase.com/) account)
- Accounts for: [Clerk](https://clerk.com/), [Stream](https://getstream.io/), [Resend](https://resend.com/), [Google AI Studio](https://ai.google.dev/), [Arcjet](https://arcjet.com/)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ghulam293/ai-interview-marketplace.git
   cd ai-interview-marketplace
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Fill in your API keys and secrets in the `.env` file (see [Environment Variables](#environment-variables)).

4. **Set up the database**:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Seed the database** (optional):
   ```bash
   node prisma/seed.js
   ```

6. **Run the development server**:
   ```bash
   npm run dev
   ```

7. Open [http://localhost:3001](http://localhost:3001) in your browser.

---

## Project Structure

```
├── app/
│   ├── (auth)/              # Authentication pages (sign-in, sign-up)
│   ├── (main)/              # Protected app routes
│   │   ├── appointments/    # Booking management
│   │   ├── call/            # Video call interface
│   │   ├── dashboard/       # User dashboard
│   │   ├── explore/         # Browse interviewers
│   │   ├── interviewers/    # Interviewer profiles
│   │   ├── onboarding/      # User onboarding flow
│   │   └── payout/          # Payout management
│   ├── api/                 # API routes & webhooks
│   ├── layout.js            # Root layout
│   └── page.jsx             # Landing page
├── actions/                 # Server actions
├── components/              # Reusable UI components
│   ├── ui/                  # shadcn/ui base components
│   └── animate-ui/          # Animation components
├── emails/                  # React Email templates
├── hooks/                   # Custom React hooks
├── lib/                     # Utilities, Prisma client, helpers
├── prisma/
│   ├── schema.prisma        # Database schema
│   ├── migrations/          # Migration files
│   └── seed.js              # Database seeder
├── public/                  # Static assets
└── .env.example             # Environment variables template
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `DATABASE_URL` | PostgreSQL connection pooling URL |
| `DIRECT_URL` | PostgreSQL direct connection URL |
| `ARCJET_KEY` | Arcjet API key |
| `NEXT_PUBLIC_STREAM_API_KEY` | Stream public API key |
| `STREAM_SECRET_KEY` | Stream secret key |
| `RESEND_API_KEY` | Resend API key |
| `GEMINI_API_KEY` | Google Gemini API key |
| `NEXT_PUBLIC_APP_URL` | Your app's public URL |
| `ADMIN_PAYOUT_PASSWORD` | Admin password for payout processing |

---

## Database Setup

The project uses **Prisma** with **PostgreSQL**. The schema includes:

- **User** — Supports both Interviewee and Interviewer roles
- **Availability** — Interviewer time slot management
- **Booking** — Interview session scheduling
- **Feedback** — AI-generated post-interview feedback
- **CreditTransaction** — Credit purchase and usage tracking
- **Payout** — Interviewer payout management

### Common Commands

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Open Prisma Studio (GUI)
npx prisma studio

# Seed the database
node prisma/seed.js
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server on port 3001 |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm test` | Run tests with Jest |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run lint` | Lint with ESLint |

---

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is part of a **Final Year Project** and is provided as-is for educational purposes.

---

<p align="center">
  Built with ❤️ using Next.js, Prisma, Clerk, Stream & Gemini AI
</p>
