# Deploy the frontends to Vercel

Create two Vercel projects from [prachir9891/WLemil on GitHub](https://github.com/prachir9891/WLemil). Each project builds its own Vite app and sends `/api` and `/uploads` requests to the shared Express backend.

## Prepare the backend

1. Run `Backend` on a host that supports a long-running Node.js process. Use Node.js 22, install with `npm ci`, and start it with `npm start`. Configure `NODE_ENV=production`, `HOST=0.0.0.0`, the host's assigned port, and the production MongoDB connection and secrets on that host. See [the backend configuration](Backend/.env.example).
2. If you use uploaded media, set `UPLOADS_DIR` to a persistent volume and migrate any existing uploads you want to serve.
3. Confirm `https://YOUR-BACKEND-HOST/api/health` responds. In the backend's `CORS_ORIGIN`, add the two exact frontend origins as a comma-separated list, with no trailing slashes. Add any preview origin you plan to test. Restart the backend to apply changes.

## Import the two projects

1. In Vercel, select **Add New → Project**, connect GitHub, and import `prachir9891/WLemil` from `main`. Repeat the import for the second frontend.
2. Use these settings for the two projects.

   | Project name | Root Directory | Framework | Install Command | Build Command | Output Directory |
   | --- | --- | --- | --- | --- | --- |
   | `mobile-emi-locker` | `Mobile EMI Locker` | Vite | `npm ci` | `npm run build -- --outDir dist/admin` | `dist` |
   | `white-label-emi-locker` | `Whitelabelemilocker` | Vite | `npm ci` | `npm run build` | `dist` |

   Each `vercel.json` supplies the install, build, and output settings. Both apps select Node.js **22.x** via `engines.node` and can build from their project roots. [Vercel Node.js version settings](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
3. In each project's **Environment Variables**, add `BACKEND_ORIGIN` with the value `https://YOUR-BACKEND-HOST`. Use the HTTPS origin by itself, without a trailing slash or `/api`. Set it for **Production** and for **Preview** if you plan to deploy previews. Database credentials and backend secrets belong on the backend host. [Environment variables in Vercel routes](https://vercel.com/docs/project-configuration/vercel-json#using-environment-variables-in-routes)
4. Use `main` as the production branch. Once the frontend domains are available, add them to the backend's `CORS_ORIGIN`. Redeploy after changing a Vercel environment variable.

## Check the deployments

- On the admin domain, open `/admin/`, sign in, and refresh a nested page such as `/admin/pages`. Confirm the session survives the refresh.
- On the website domain, open and refresh `/contact-us`. Confirm `/api/site/bootstrap` returns JSON and submit a test inquiry. Confirm it appears in the admin portal.
- On both domains, open `/api/health` and an existing `/uploads/...` URL to verify Vercel forwards the requests.

See the Vercel guides for [GitHub imports](https://vercel.com/docs/git/vercel-for-github), [monorepo roots](https://vercel.com/docs/monorepos), and [production branch tracking](https://vercel.com/docs/git#customizing-the-production-branch).
