# Campus Saathi AI — MERN + Vercel

This is a MERN conversion of the supplied Campus Saathi AI demo. The original sample CSV records are preserved as JSON seed data. The interface is React + Vite, the API is Express, and MongoDB Atlas stores users and module records.

## Stack
- React 18 + Vite
- Node.js + Express API
- MongoDB Atlas + Mongoose
- bcryptjs password hashing + JWT authentication
- Vercel serverless Express function (`api/index.js`)

## Local setup
1. Install Node.js 20 or newer and MongoDB Atlas (or local MongoDB).
2. In the project root run `npm install` once. The root npm workspace installs both server and client dependencies.
3. Copy `.env.example` to `.env`; set `MONGODB_URI` and a long random `JWT_SECRET`.
4. Run `npm run seed` once to create demo users and import sample data.
5. Run `npm run dev` from the project root. This starts both the Express API and React/Vite client together. Frontend: `http://localhost:5173`; API: `http://localhost:5000`. Stop both with `Ctrl + C`.

## Demo logins (after seeding)
- Student: `SU26CSE001` / `Campus@123`
- Faculty: `FAC001` / `Campus@123`
- Admin: `admin` / `Admin@123`

Change these passwords and the JWT secret before any public/real deployment. Demo records and contact details are fictional or illustrative; this is not an official university information system.

## Deploy to Vercel
1. Push this folder's contents to a new GitHub repository (the root must contain `vercel.json` and root `package.json`).
2. In Vercel choose **Add New → Project**, import the repository, and keep the Root Directory as `./`.
3. Add Environment Variables for **Production, Preview and Development**:
   - `MONGODB_URI` = MongoDB Atlas connection string for database `campus_saathi`
   - `JWT_SECRET` = a long unique random secret
4. Deploy. Vercel uses `vercel.json` to build `client/dist` and route `/api/*` to the Express function.
5. From a terminal with the same environment variables, run `npm run seed` once to populate MongoDB. Do not run the seed script on every deployment; it replaces the sample collections.
6. Verify `https://YOUR-DOMAIN.vercel.app/api/health` returns `{"status":"ok",...}` and then sign in.

## Important notes
- Vercel does not host MongoDB. Use MongoDB Atlas and allow network access for your deployment (for a quick demo, Atlas Network Access can allow `0.0.0.0/0`; use stronger network controls where available for production).
- Never commit `.env` or expose MongoDB credentials in frontend variables.
- The included assistant is rule-based demo logic, not a live LLM. Real AI needs a server-side provider integration and secret key.
- The source demo's sample records remain marked as demo data. Validate official schedules, hostels, routes, attendance, recruiters and university information before real use.
- The backend exposes admin-protected record create/update/delete endpoints. This starter UI currently focuses on viewing and exporting module data; add admin forms/workflows before production use.
