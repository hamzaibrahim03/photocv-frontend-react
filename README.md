# PhotoCV – Web App (React)

The web app for **PhotoCV**, a platform for **photography clubs and photographers**. One app serves every type of user: club admins run their club, judges score competition entries, members enter competitions and manage their gear, and photographers sell their work.

It talks to the [**photocv-backend**](https://github.com/hamzaibrahim03/photocv-backend) Laravel API.

## Features by user

**Club admin**
- Dashboard, club settings and a step-by-step club setup wizard
- **Members**: requests, profiles, adding members, member galleries
- **Competitions**: create and edit, seasons, catalog settings, entries per member, **judging and scores**, results gallery
- **Events, news, notices and pages**: create, edit and publish
- **Galleries** and a media library

**Judge** – assigned competitions, submissions and **image-by-image scoring**

**Secretary** – competitions, results and season results

**Speaker** – the club events they're speaking at

**Super admin** – all clubs and their members, user profiles, roles and global settings

**Photographer app** – a separate area (`/photographer-app`) with home, galleries, competitions, events, bookings, gear, sales, learning, cheat sheets, QR codes, plans, notifications and onboarding

**Public** – multi-step sign-up for clubs and photographers, and each club's public website

## Tech stack

- **React 19** with **Vite**
- **React Router 7**
- **TanStack Query** and **Axios** for API calls (Bearer-token auth)
- **React Hook Form** and **Zod** for forms and validation
- **Bootstrap 5 / React Bootstrap**, Bootstrap Icons, Lucide icons, styled-components
- **Quill** rich-text editor, **Yet Another React Lightbox**, Day.js

## Run it locally

**You'll need:** Node.js 18+ and the [backend](https://github.com/hamzaibrahim03/photocv-backend) running.

```bash
git clone https://github.com/hamzaibrahim03/photocv-frontend-react.git
cd photocv-frontend-react
npm install
```

Point the app at your API in `.env`:

```env
# Simplest: one fixed API address
VITE_API_URL=http://127.0.0.1:8000/api/v1

# Or build the address from the club's subdomain:
#   <protocol>://<subdomain><suffix>  e.g. https://myclub.example.com/api/v1
VITE_API_PROTOCOL=https
VITE_API_SUFFIX=.example.com/api/v1
```

Each club has its own subdomain. When `VITE_API_URL` is empty, the app reads the first part of the address in the browser (for example `myclub` in `myclub.example.com`) and calls that club's API.

```bash
npm run dev      # start the dev server
npm run build    # production build in dist/
npm run lint     # check the code with ESLint
```

## Project structure

```
src/
  api/                 Axios client and API functions
  club_admin/          Club admin dashboard pages
  ClubPublic/          Public club website
  Judge/ Secretary/ Speaker/ Super/ Admin/   Pages for each role
  Photographer_App/    Photographer app (galleries, sales, gear, learning, ...)
  photographer/        Photographer profile pages
  marketing/           Marketing pages
  assets/              Images and styles
steps_signup/ steps_photo_signup/ steps_club*/   Multi-step sign-up and setup wizards
```

## Related repositories

- [photocv-backend](https://github.com/hamzaibrahim03/photocv-backend): Laravel 11 REST API
- [photocv-frontend](https://github.com/hamzaibrahim03/photocv-frontend): the earlier Vue 3 version of this app

## Author

**Hamza Ibrahim** – [GitHub](https://github.com/hamzaibrahim03)
