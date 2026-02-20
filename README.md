# JobTrain Hub Frontend

Production-ready Next.js + TypeScript starter for a role-based job marketplace, training, and expert support platform.

## Stack
- Next.js App Router
- React + TypeScript
- Tailwind CSS
- React Hook Form + Zod
- React Query + Axios
- JWT cookie-based auth (mock endpoints included)

## Setup
```bash
npm install
npm run dev
```

Create `.env.local`:
```bash
NEXT_PUBLIC_API_URL=http://localhost:3000/api
JWT_SECRET=replace-with-secure-secret
```

## Key Architecture
- `src/app/*`: Public SEO pages + protected dashboards
- `src/components/ui/*`: Reusable UI component library
- `src/components/forms/*`: Validated forms with RHF+Zod
- `src/lib/api/client.ts`: Axios client with refresh + error handling
- `src/middleware.ts`: Route protection by authentication and role

## Demo Auth
Use `POST /api/mock/login` with `{ "email": "...", "role": "candidate|admin|employer|expert" }`.

## Scripts
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run typecheck`
