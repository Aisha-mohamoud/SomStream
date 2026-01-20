# Deployment Guide for SomStreamMove

## 1. Push to GitHub
Since we have initialized Git locally, you now need to push this code to your GitHub account.

1.  **Create a New Repository** on GitHub (do not initialize with README/gitignore).
2.  Copy the commands shown in the section **"…or push an existing repository from the command line"**.
3.  Run them in your terminal (inside `c:\Users\hp\SomStreamMove`):
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/SomStreamMove.git
    git branch -M main
    git push -u origin main
    ```

## 2. Going Live (Free Tier Options)

To make your site accessible on the internet, you need to deploy the Frontend, Backend, and Database.

### Step 1: Database (MongoDB Atlas)
1.  Go to [MongoDB Atlas](https://www.mongodb.com/atlas).
2.  Create a free cluster.
3.  Create a database user/password.
4.  Get your **Connection String**. It looks like: `mongodb+srv://user:pass@cluster.mongodb.net/somstream`.
5.  **Important**: You will use this string in your backend deployment variables, NOT `mongodb://127.0.0.1:27017`.

### Step 2: Backend (Render)
1.  Go to [Render.com](https://render.com/).
2.  Select "New Web Service" and connect your GitHub repo.
3.  **Root Directory**: `backend`
4.  **Build Command**: `npm install`
5.  **Start Command**: `node server.js`
6.  **Environment Variables**:
    -   `MONGO_URI`: Your MongoDB Atlas connection string (from Step 1).
    -   `JWT_SECRET`: Any secret password you want (e.g., `supersecretkey`).
    -   `PORT`: `5000` (optional, Render handles this usually).

### Step 3: Frontend (Vercel)
1.  Go to [Vercel.com](https://vercel.com/).
2.  Import your GitHub Project.
3.  **Root Directory**: `frontend`.
4.  **Environment Variables**:
    -   You need to tell the frontend where the backend lives.
    -   You might need to update your frontend `fetch` calls to point to your Render URL instead of `localhost:5000` before deploying, OR set up a configured API_URL environment variable in your code.

## 3. Important: Updating Code for Live URL
Currently, your frontend hardcodes `http://localhost:5000`. For a live deployment, you should update this.

**In `frontend/src/Pages/Favorites.jsx`, `MovieDetails.jsx`, etc.:**
Change:
`fetch("http://localhost:5000/api/users/favorites")`
To:
`fetch("https://your-backend-app.onrender.com/api/users/favorites")`

(It's best to create a `config.js` or `api.js` file to hold this base URL centrally).
