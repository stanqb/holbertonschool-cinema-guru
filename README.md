# Cinema Guru

## Description

Cinema Guru is a React application, built with Vite and managed with `yarn`, that lets a user browse a catalog of movies and shows.

A user can sign up or sign in (JWT authentication), search and filter titles by year, genre and title, sort them, add titles to their favorites or to their watch later list, and follow their recent activity from a sidebar. The design follows the Cinema Guru Figma project.

## Learning Objectives

At the end of this project, you should be able to explain, without the help of Google:

- How to set up a React project with `yarn` and Vite
- How to build reusable, controlled form components (inputs, selects, buttons, search bar)
- How to lift state up and pass state setters between parent and child components
- How to authenticate a user with a JWT stored in `localStorage`
- How to send authenticated requests with `axios` (`Authorization: Bearer <token>`)
- How to set up client-side routing with `react-router-dom` (`BrowserRouter`, `Routes`, `Route`, `Navigate`, `useNavigate`)
- How to use `useEffect` to load data on mount and whenever filters change
- How to implement pagination with a "Load More" button
- How to turn a Figma design into CSS

## Requirements

- Package manager: `yarn`
- Build tool: Vite (dev server on port `3000`)
- Page title: `Holberton - Cinema guru`
- Dependencies:
  - `@fortawesome/fontawesome-svg-core` 6.7.0
  - `@fortawesome/free-solid-svg-icons` 6.7.0
  - `@fortawesome/react-fontawesome` 0.2.2
  - `axios` 1.7.7
  - `lodash` 4.17.21
  - `normalize.css` 8.0.1
  - `react-router-dom` (routing)
- All source files are at the repository root (no subdirectory)

## Project Structure

```
public/
src/
├── assets/
├── components/
│   ├── general/        Input, SelectInput, Button, SearchBar, general.css
│   ├── navigation/     Header, SideBar, navigation.css
│   ├── movies/         Tag, Filter, MovieCard, movies.css
│   ├── Activity.jsx
│   └── components.css
├── routes/
│   ├── auth/           Authentication, Login, Register, auth.css
│   └── dashboard/      Dashboard, HomePage, Favorites, WatchLater, dashboard.css
├── App.jsx
└── App.css
```

## Tasks

| # | Summary | Main files |
|---|---------|------------|
| 0 | Clone the Figma project to access all the design details | — |
| 1 | Set up the workspace: Vite + React with `yarn`, port `3000`, page title, dependencies, folder structure | `package.json`, `vite.config.js`, `index.html`, `src/App.jsx` |
| 2 | General use components: `Input`, `SelectInput`, `Button`, `SearchBar` | `src/components/general/*` |
| 3 | Main App component: `isLoggedIn` / `userUsername` state, token check on `/api/auth/`, Dashboard or Authentication | `src/App.jsx`, `src/App.css` |
| 4 | Authentication components: `Authentication` (Sign In / Sign Up switch), `Login`, `Register` | `src/routes/auth/*` |
| 5 | Authentication API integration: `handleSubmit` posting to `/api/auth/login` or `/api/auth/register`, token stored in `localStorage` | `src/routes/auth/Authentication.jsx` |
| 6 | Navigation header and Dashboard: avatar, welcome message, logout | `src/components/navigation/Header.jsx`, `src/routes/dashboard/Dashboard.jsx` |
| 7 | Sidebar: Home / Favorites / Watch Later navigation and recent activities | `src/components/navigation/SideBar.jsx`, `src/components/Activity.jsx` |
| 8 | Dashboard routing: `/home`, `/favorites`, `/watchlater`, redirect to `/home` | `src/routes/dashboard/Dashboard.jsx` |
| 9 | Movies components: `Tag`, `Filter`, `MovieCard` (favorite / watch later) | `src/components/movies/*` |
| 10 | Main pages: `HomePage` (filters, Load More), `Favorites`, `WatchLater` | `src/routes/dashboard/HomePage.jsx`, `Favorites.jsx`, `WatchLater.jsx` |

## Usage

```bash
yarn install
yarn dev      # start the Vite development server on http://localhost:3000
yarn build    # build the application for production
yarn lint     # run ESLint
```

The application expects the Cinema Guru API to be reachable under `/api`.

## Repository

- GitHub repository: `holbertonschool-cinema-guru`

## Author

Stan Queuniez — Holberton School