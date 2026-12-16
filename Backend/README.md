# EMI Locker Backend

One Express server handles the Mobile EMI Locker admin portal and the White Label EMI Locker website.

```text
Backend/
├── server.js
├── src/
│   ├── app.js
│   ├── config/
│   ├── controllers/    admin/, website/
│   ├── middleware/
│   ├── models/         admin/, website/
│   ├── routes/         admin/, website/
│   ├── services/       admin/, website/
│   └── utils/
├── data/
├── uploads/
└── tests/
```

## Run locally

Use Node.js 22.19 or a later Node.js 22 release. From `Backend`:

```sh
npm install
npm run dev
```

Create `Backend/.env` from `.env.example` when setting up a new checkout. Both Vite apps forward `/api` and `/uploads` to the port in `Backend/.env`, which defaults to `3019` in a new checkout. Set `BACKEND_PORT` in `.env` or in the shell to override it. Start the backend directly when running both frontends so it stays running as either Vite server is stopped.

The server uses one MongoDB connection. `MONGODB_URI` points to the admin database and `WEBSITE_DB_NAME` selects the public content database on the same MongoDB deployment. Existing admin data and the website mirror retain their database names. Use `npm run dev:local` for the in-memory development store without MongoDB or Redis. It loads the saved fallback CMS snapshot when present. Changes made in memory last until restart.

## Deploy to Render

1. In Render, select **New → Blueprint**, connect the GitHub repository `prachir9891/WLemil`, and select `main`. The root [render.yaml](../render.yaml) configures the `Backend` directory, installs with `npm ci`, starts with `npm start`, and checks `/api/health`. Render sets `PORT` for the deployed service. [Render Blueprints](https://render.com/docs/infrastructure-as-code)
2. Enter `MONGODB_URI` with your Atlas connection string for the `wlemiladmin` database. Give the database user access to both `wlemiladmin` and `wlemilwebsite`. In Atlas Network Access, add the service's Render outbound IP ranges. Enter `CORS_ORIGIN` as the comma-separated HTTPS origins of the Vercel frontends, with no trailing slashes. [Connect Render to Atlas](https://render.com/docs/connect-to-mongodb-atlas)
3. Render generates `JWT_SECRET` and `EMI_SETUP_TOKEN`. If you're moving an existing backend, set `JWT_SECRET` to its existing value to preserve access to encrypted records. Use the existing admin account if you've already created one. With an empty admin database, register the first account on the admin frontend using the Render `EMI_SETUP_TOKEN`.
4. Check `https://wlemil.onrender.com/api/health` for HTTP 200 and `database: "connected"`. Both [Vercel projects](../VERCEL.md) forward API and upload requests to this Render service.

The Blueprint uses Render's Free plan. MongoDB stores records across deploys, but the Free plan's local upload directory is ephemeral. For persistent Media Library uploads, use a paid instance with a disk mounted at `/var/data`, set `UPLOADS_DIR=/var/data/uploads`, and copy any existing upload files to that directory. Change the plan and disk in `render.yaml` if the service is managed by the Blueprint. [Render persistent disks](https://render.com/docs/disks)

## API

| Path | Purpose |
| --- | --- |
| `/api/health` | Shared service status |
| `/api/v1/admin/auth` | Admin session, registration, sign-in, and sign-out |
| `/api/collections/:name` | Authenticated admin content and operations |
| `/api/site/bootstrap` | Published website content |
| `/api/site/blogs/:slug/click` and `/api/site/traffic` | Website analytics |
| `/api/inquiries` | Website inquiries visible in the admin portal |
| `/uploads` | Shared uploaded media |

Run the API integration test with `npm test`.
