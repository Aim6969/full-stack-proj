# EventHub — Render deployment

## Existing Render services (recommended)
Use the existing services rather than creating duplicates. Push these files to your GitHub repository. Remove any previously tracked Server/.env with `git rm --cached Server/.env` if it is still tracked. Rotate any exposed database and email credentials.

### Backend: Full-Stack-server (Web Service)
- Runtime: Node
- Root Directory: `Server`
- Build Command: `npm ci`
- Start Command: `npm start`
- Health Check Path: `/health`
- Environment: `NODE_VERSION=22.22.0`, `MONGO_URI` (your Atlas URI), `CLIENT_URL=https://eventhub-bjje.onrender.com`, `EMAIL_USER`, `EMAIL_PASS` (if using Gmail).
- Render provides PORT automatically. Configure Atlas Network Access to permit the service's outbound IP ranges.
- Deploy and open the actual backend URL followed by `/health`. Expect `{"ok":true,"db":true}`. Then check `/getevents`.

### Frontend: EventHub (Static Site)
- Root Directory: `Clint`
- Build Command: `npm ci --include=dev && npm run build`
- Publish Directory: `dist`
- Environment: `NODE_VERSION=22.22.0`, `VITE_API_URL` = actual backend HTTPS URL (not the frontend URL, no endpoint).
- Redirects/Rewrites: Source `/*`, Destination `/index.html`, Action `Rewrite`.
- Manual Deploy > Clear build cache & deploy. Refresh browser.

The frontend now rejects a missing/invalid API URL during a Render build instead of silently deploying localhost. Local development still defaults to localhost:5000. For local server configuration copy Server/.env.example to Server/.env and fill values.

## New services only
Use New > Blueprint and the included render.yaml. Supply actual service URLs in environment settings; if initially unknown, create backend first using manual setup above. The Blueprint does not automatically configure existing manually created services.

## Limitations
Render free web services may sleep and may block outbound SMTP ports; Gmail-based password reset and reminders may require a paid service or an HTTPS email provider. No live deployment, database or email test was performed. Dependency installation could not be verified in the offline environment. The remote wallpaper was replaced with a bundled original SVG landscape; replace it with your own licensed image if desired. Existing application authentication and authorization were not redesigned or audited.
