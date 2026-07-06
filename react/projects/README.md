# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.




# steps
1. to check version of npm --version 
2. npm create vite@latest 


# React Project

A React project is a web application built using the React library. This README provides a common project structure, setup instructions, and best practices that can be used for most React applications.

---

# Prerequisites

Before you begin, make sure you have the following installed:

- Node.js (Latest LTS Version)
- npm or yarn
- Visual Studio Code
- Git (Optional)

---

# Check Installation

```bash
node -v
```

```bash
npm -v
```

---

# Create a React Project

## Using Vite (Recommended)

```bash
npm create vite@latest
```

### Follow the prompts

```text
Project Name : my-react-app
Framework    : React
Variant      : JavaScript
```

Move into the project folder:

```bash
cd my-react-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser:

```
http://localhost:5173
```

---

# Project Structure

```
my-react-app/
│
├── public/
│   └── favicon.ico
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── Card.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   │
│   ├── layouts/
│   │   └── MainLayout.jsx
│   │
│   ├── hooks/
│   │
│   ├── context/
│   │
│   ├── services/
│   │
│   ├── utils/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── App.css
│
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

---

# Install Common Packages

## React Router

```bash
npm install react-router-dom
```

## Axios

```bash
npm install axios
```

## React Icons

```bash
npm install react-icons
```

## Tailwind CSS (v4)

```bash
npm install tailwindcss @tailwindcss/vite
```

---

# Useful Scripts

Start Development Server

```bash
npm run dev
```

Build Project

```bash
npm run build
```

Preview Production Build

```bash
npm run preview
```

---

# React Folder Explanation

## public/

Stores static files such as icons, images, and other assets that don't require processing.

---

## src/

Contains the complete React application source code.

---

## assets/

Stores images, icons, fonts, videos, and other static resources.

Example:

```
assets/
│
├── images/
├── icons/
└── fonts/
```

---

## components/

Contains reusable UI components.

Examples:

- Navbar
- Footer
- Button
- Card
- Loader

---

## pages/

Contains page-level components.

Examples:

- Home
- About
- Contact
- Login
- Profile

---

## layouts/

Contains layout components that wrap multiple pages.

Example:

- MainLayout

---

## hooks/

Contains custom React hooks.

Example:

```
useAuth.js
useFetch.js
```

---

## context/

Contains Context API files.

Example:

```
AuthContext.jsx
ThemeContext.jsx
```

---

## services/

Contains API calls and external service functions.

Example:

```
api.js
userService.js
```

---

## utils/

Contains helper functions.

Example:

```
formatDate.js
constants.js
```

---

# React Basics

## Component

```jsx
function Home() {
  return <h1>Home Page</h1>;
}

export default Home;
```

---

## Props

```jsx
function Card({ title }) {
  return <h2>{title}</h2>;
}
```

---

## State

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}
```

---

## Event

```jsx
<button onClick={handleClick}>
  Click
</button>
```

---

## Conditional Rendering

```jsx
{
  isLogin ? <Home /> : <Login />;
}
```

---

## List Rendering

```jsx
const users = ["John", "David", "Sam"];

users.map((user) => (
  <p key={user}>{user}</p>
));
```

---

# Common React Hooks

- useState
- useEffect
- useRef
- useContext
- useMemo
- useCallback

---

# Common Commands

Create Component

```jsx
function Navbar() {
  return <nav>Navbar</nav>;
}

export default Navbar;
```

Import Component

```jsx
import Navbar from "./components/Navbar";
```

Use Component

```jsx
<Navbar />
```

---

# Best Practices

- Use functional components.
- Use `const` whenever possible.
- Keep components small and reusable.
- Store reusable code inside the `components` folder.
- Keep API calls inside the `services` folder.
- Use meaningful file and variable names.
- Organize files into folders.
- Remove unused code and imports.
- Use proper indentation and formatting.
- Write clean, readable code.

---

# Recommended VS Code Extensions

- ES7+ React Snippets
- Prettier
- ESLint
- Auto Rename Tag
- Path Intellisense
- Tailwind CSS IntelliSense
- GitLens

---

# Useful Keyboard Shortcuts

Open Terminal

```
Ctrl + `
```

Save File

```
Ctrl + S
```

Copy Line

```
Shift + Alt + Down
```

Rename Symbol

```
F2
```

Format Document

```
Shift + Alt + F
```

---

# Build for Production

```bash
npm run build
```

Preview Production Build

```bash
npm run preview
```

---

# Learning Resources

- React Official Documentation
- Vite Official Documentation
- Tailwind CSS Documentation
- MDN Web Docs

---

# License

This project is created for learning and educational purposes.
