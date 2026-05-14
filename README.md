# Kanban Task Board — Sprint 05

A Trello-style Kanban board built with React.js, Vite, and Tailwind CSS.

## Features

- 3-column layout: To Do, In Progress, Done
- Add tasks with High / Medium / Low priority
- Delete tasks
- Move tasks between columns via buttons
- Inline editing — click any task text to edit it
- Drag and drop cards between columns (dnd-kit)
- Real-time search / filter
- Progress bar
- localStorage persistence — board survives page refresh
- Fully responsive — works on mobile too

## Tech Stack

- React 18 + Vite
- Tailwind CSS v4 (@tailwindcss/vite)
- @dnd-kit/core + @dnd-kit/sortable

## Setup

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Deploy to Vercel / Netlify

1. Push this repo to GitHub
2. Connect repo on Vercel or Netlify
3. Build command: `npm run build`
4. Output directory: `dist`
5. Click Deploy