# Deploy the frontends to Vercel

Create two Vercel projects from the same GitLab repository. Each project builds its own Vite app and sends `/api` and `/uploads` requests to the shared Express backend.

## Prepare the backend

1. Run `Backend` on a host that supports a long-running Node.js process. Use Node.js 22, install with `npm ci`, and start it with `npm start`. Configure `NODE_ENV=production`, `HOST=0.0.0.0`, the host's assigned port, and the production MongoDB connection and secrets on that host. See [the backend configuration](Backend/.env.example).
2. If you use uploaded media, set `UPLOADS_DIR` to a persistent volume and migrate any existing uploads you want to serve.
3. Confirm `https://YOUR-BACKEND-HOST/api/health` responds. In the backend's `CORS_ORIGIN`, add the two exact frontend origins as a comma-separated list, with no trailing slashes. Add any preview origin you plan to test. Restart the backend to apply changes.

## Import the two projects

1. Commit these deployment files and push them to `prkashi1` on GitLab. In Vercel, select **Add New → Project**, connect GitLab, and import `harsh_websites/my-first-project`. Repeat the import for the second frontend.
2. Use these settings for the two projects.

   | Project name | Root Directory | Framework | Install Command | Build Command | Output Directory |
   | --- | --- | --- | --- | --- | --- |
   | `mobile-emi-locker` | `Mobile EMI Locker` | Vite | `npm ci` | `npm run build -- --outDir dist/admin` | `dist` |
   | `white-label-emi-locker` | `Whitelabelemilocker` | Vite | `npm ci` | `npm run build` | `dist` |

   Each `vercel.js` supplies the install, build, and output settings. Select Node.js **22.x** for the website. The admin app's `engines.node` range takes precedence over the dashboard setting, so Vercel selects a supported version that satisfies `>=22.13.0`. The project roots can build with access to files outside their directories disabled. [Vercel Node.js version settings](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
3. In each project's **Environment Variables**, add `BACKEND_ORIGIN` with the value `https://YOUR-BACKEND-HOST`. Use the HTTPS origin by itself, without `/api`. Set it for **Production** and for **Preview** if you plan to deploy previews. Database credentials and backend secrets belong on the backend host.
4. If `prkashi1` should serve production, open each project's **Settings → Environments → Production → Branch Tracking** and select `prkashi1`. Deploy that branch. If it is only for review, keep your production branch setting and use the Preview deployment from `prkashi1`.
5. Once the frontend domains are available, add them to `CORS_ORIGIN` as described above. Deploy again after changing a Vercel environment variable.

## Check the deployments

- On the admin domain, open `/admin/`, sign in, and refresh a nested page such as `/admin/pages`. Confirm the session survives the refresh.
- On the website domain, open and refresh `/contact-us`. Confirm `/api/site/bootstrap` returns JSON and submit a test inquiry. Confirm it appears in the admin portal.
- On both domains, open `/api/health` and an existing `/uploads/...` URL to verify Vercel forwards the requests.

See the Vercel guides for [GitLab imports](https://vercel.com/docs/git/vercel-for-gitlab), [monorepo roots](https://vercel.com/docs/monorepos), [production branch tracking](https://vercel.com/docs/git#customizing-the-production-branch), and [environment variables](https://vercel.com/docs/environment-variables).
