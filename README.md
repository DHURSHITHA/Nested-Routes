# React Dashboard Application

A modern React dashboard application with a fixed sidebar, nested routing, and Material UI components. This project demonstrates layout management, routing, and UI design using popular React libraries.

---

## 🚀 Features

- Fixed sidebar navigation
- Nested routing using React Router
- Dashboard with expandable menu (Profile & Settings)
- Products and Orders pages with image grids
- Material UI components (ImageList, Skeleton, Forms, Buttons)
- Clean and responsive layout

---

## 🛠️ Tech Stack

- **React**
- **React Router DOM**
- **React Bootstrap**
- **Material UI (MUI)**

---


---

## 🧭 Routing Overview

- `/` → Products
- `/orders` → Orders
- `/dashboard` → Dashboard
- `/dashboard/profile` → Profile
- `/dashboard/settings` → Settings

All routes are rendered inside a common layout using `<Outlet />`.

---

## 🖼️ UI Highlights

- **Products & Orders**: Displayed using MUI `ImageList`
- **Profile**: Uses MUI `Skeleton` for loading UI
- **Settings**: Interactive form with MUI `TextField` and `ButtonGroup`
- **Sidebar**: Toggleable dashboard submenu

---

## ▶️ How to Run

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
3. Start the development server:
npm start

4. Open http://localhost:3000 in your browser
