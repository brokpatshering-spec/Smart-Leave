# Smart Leave — React frontend

React 19 + Vite, JavaScript JSX, original CSS from smart-leave(3).zip. No backend or secrets are included. Every route uses React components; shared layouts and forms are reusable. There is no HTML-string rendering or legacy app.js renderer.

## Start the standalone frontend

Use Node.js 22. In the folder containing package.json:

```
npm install
npm run dev
```

Open the URL shown by Vite (normally http://localhost:5173).

Local preview is the default. Login as student@example.com or sso@example.com, both with demo123, or click Enter demo portal. The original sample data is stored locally in the browser. The preview supports simulated leave submissions, status changes, emergency approvals, restrictions, evidence review and settings. It is not secure authentication and must not be used for real student data or actual gate operations. QR images and email require the live backend. To reset the preview, clear local/session storage for this site.

## Connect to the existing Smart Leave Express backend

Set VITE_API_MODE=live in a frontend .env file and restart Vite. The dev proxy forwards /api and /verify to http://localhost:4000. For production, build in live mode and serve dist from the same origin as Express. Never deploy demo mode as a real college system. The existing backend is not changed by this package.

## Production build

```
npm run build
npm run preview
```

## Structure

- src/pages: page-level JSX components and reusable page layouts
- src/components: shared shell, dialog, icons, fields, tables and badges
- src/App.jsx: routing, session and application state
- src/api.js: local preview and live API adapter
- src/demoData.js: sample data adapted from original upload
- style.css: exact original stylesheet
- src/preview.css: small preview-only status label

All JSX/JS files were checked with the installed TypeScript transpiler. npm installation in the authoring environment was blocked by DNS, so Vite build and browser interaction testing remain to be performed on your machine. Visual fidelity was not verified by screenshots.
