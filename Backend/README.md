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

Use Node.js 22.13 or newer. From `Backend`:

```sh
npm install
npm run dev
```

Create `Backend/.env` from `.env.example` when setting up a new checkout. Both Vite apps forward `/api` and `/uploads` to the port in `Backend/.env`, which defaults to `3019` in a new checkout. Set `BACKEND_PORT` in `.env` or in the shell to override it. Start the backend directly when running both frontends so it stays running as either Vite server is stopped.

The server uses one MongoDB connection. `MONGODB_URI` points to the admin database and `WEBSITE_DB_NAME` selects the public content database on the same MongoDB deployment. Existing admin data and the website mirror retain their database names. Use `npm run dev:local` for the in-memory development store without MongoDB or Redis. It loads the saved fallback CMS snapshot when present. Changes made in memory last until restart.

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
