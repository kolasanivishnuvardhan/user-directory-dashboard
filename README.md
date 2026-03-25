# BuyerForeSight Frontend Assignment

User Directory Dashboard built with React + Vite.

This project consumes the public users API:

- https://jsonplaceholder.typicode.com/users

## Live Requirements Covered

### 1) Dashboard

- Displays users in a table view
- Shows required fields:
	- Name
	- Email
	- Phone
	- Company

### 2) Features

- **Search**: client-side filtering by name or email
- **Sorting**:
	- Name (ascending/descending)
	- Company (ascending/descending)

### 3) User Detail Page

- Clicking a user row navigates to a detail page
- Detail page displays full user information:
	- Identity and username
	- Contact details
	- Company information
	- Address and geo coordinates

## UI/UX Enhancements

- Clean, responsive dashboard layout
- Light and dark theme toggle
- Theme preference persistence with `localStorage`
- Keyboard-accessible user rows (`Enter` / `Space`)

## Tech Stack

- React
- React Router
- Vite
- Vanilla CSS (theme variables + responsive styles)

## Project Structure

```
src/
	App.jsx
	main.jsx
	index.css
	pages/
		DashboardPage.jsx
		UserDetailPage.jsx
```

## Routes

- `/` → User Directory Dashboard
- `/users/:id` → User Detail Page

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

App runs by default at:

- http://localhost:5173

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## API Notes

- Data source is JSONPlaceholder users endpoint.
- Search and sorting are implemented client-side after fetch.
- User detail page fetches by `id` using `/users/:id`.

## Implementation Notes

- Theme is controlled at app level and applied through `data-theme` on the document root.
- Theme preference is saved under `user-directory-theme` in browser `localStorage`.

## Author

Frontend Engineer Assessment submission for BuyerForeSight.
