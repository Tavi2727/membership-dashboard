# MemberHub – Membership Dashboard

A clean, modern membership management dashboard built with React + Vite.

## Features

- **Stats Overview** – Active members, monthly revenue, and today's signups
- **Members Table** – Searchable, sortable, filterable member list with Name, Email, Plan, Status, and Join Date
- **Add Member Form** – Validated form; new member appears instantly at the top of the list
- **Loading States** – Shimmer skeleton while data loads
- **Empty State** – Clear message when search/filter returns no results
- **Toast Notifications** – Confirmation when a member is added
- **Responsive Design** – Works on desktop, tablet, and mobile
- **Dark UI** – Custom dark theme with accent gradients

## Tech Stack

- React 18 (hooks: useState, useMemo, useEffect)
- Vite (build tool)
- Plain CSS (custom dark design system, no UI library)
- Google Fonts (Inter + Space Grotesk)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Top navigation bar
│   ├── StatsCards.jsx    # 3 KPI stat cards
│   ├── MembersList.jsx   # Searchable, sortable table
│   └── AddMemberForm.jsx # Validated add-member form
├── data/
│   └── members.js        # Mock data (20 members + stats)
├── App.jsx               # Root component, state management
├── main.jsx              # Entry point
└── index.css             # Full design system
```

## Tools Used

- React + Vite for component structure and fast development
- Claude AI for code generation and design decisions
- Google Fonts for typography (Inter + Space Grotesk)

## Challenges

- **Form validation UX**: Chose to validate on blur (not on every keystroke) to avoid premature errors. Validates all fields on submit.
- **Sort + filter composition**: Used `useMemo` to chain search → filter → sort without multiple re-renders.

## What I'd Add With One More Day

- Backend API integration (Node.js + Express or Supabase)
- Persist members with localStorage or a real DB
- Delete / Edit member actions
- Pagination for large datasets
- Unit tests (Jest + React Testing Library)
- Export to CSV feature
