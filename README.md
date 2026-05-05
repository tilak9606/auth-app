## Authentication App

A React-based authentication application using the FreeAPI Authentication Module.

**Live Demo:** https://auth-app-olive-ten.vercel.app/

**GitHub Repo:** https://github.com/tilak9606/auth-app

---

### Tech Stack

- React 19
- Vite
- Tailwind CSS v4
- Lucide React

---

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/users/register` | POST | Register a new user |
| `/api/v1/users/login` | POST | Login existing user |
| `/api/v1/users/logout` | POST | Logout current user |
| `/api/v1/users/current-user` | GET | Get current logged-in user |

Base URL: `https://api.freeapi.app`

---

### Features

- **Register** - Create a new account with username, email, password, and role
- **Login** - Sign in with username and password
- **Logout** - Clear session and return to login
- **Current User** - Display logged-in user profile with stats
- **Auto-auth check** - Checks for existing session on page load
- **Success & Error messages** - Toast-style feedback for all actions
- **Loading states** - Spinners on all async operations
- **Clean UI** - Modern card-based design with Tailwind CSS
- **Responsive** - Works on mobile, tablet, and desktop
- **Session persistence** - Uses cookies (`credentials: 'include'`)

---

### Getting Started

```bash
git clone git@github.com:tilak9606/auth-app.git
cd auth-app
npm install
npm run dev