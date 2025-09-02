# Authentication Frontend

Modern, responsive Next.js authentication UI (login, registration, password reset, profile, and session management) using a light theme.

Colors:
- Primary: #2563eb
- Secondary: #64748b
- Accent: #f59e42

Environment:
- Set NEXT_PUBLIC_API_BASE_URL to your backend base URL (e.g., http://localhost:8000)

Routes:
- /              Home with quick links
- /login         Email + password login
- /register      Name, email, password registration
- /reset-password  Request password reset email
- /profile       Profile details, password change, session management, logout

API Client:
- Configured in src/lib/api.ts and uses fetch with JSON; cookies supported via credentials: "include".

Note:
- No secrets should be committed. Copy .env.example to .env and fill values accordingly.
