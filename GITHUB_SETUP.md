# How to Host on GitHub & Vercel

## 1. Initialize Git Repository
Open your terminal in this project folder and run:
```bash
git init
git add .
git commit -m "Initial commit of NextGen Drive"
```

## 2. Create a Repository on GitHub
1. Go to [GitHub.com](https://github.com) and sign in.
2. Click the **+** icon in the top right and select **New repository**.
3. Name it `nextgen-drive` (or whatever you prefer).
4. Do **not** initialize with README, .gitignore, or License (we already have them).
5. Click **Create repository**.

## 3. Connect and Push
Copy the commands shown on GitHub under "…or push an existing repository from the command line". They will look like this:

```bash
git remote add origin https://github.com/YOUR_USERNAME/nextgen-drive.git
git branch -M main
git push -u origin main
```
*(Replace `YOUR_USERNAME` with your actual GitHub username)*

## 4. Deploy to Vercel (Recommended for Next.js)
1. Go to [Vercel.com](https://vercel.com) and sign up with GitHub.
2. Click **Add New** > **Project**.
3. Select your `nextgen-drive` repository from the list.
4. Click **Deploy**.

Vercel will automatically build your site and give you a live URL (e.g., `nextgen-drive.vercel.app`) that works worldwide!

## Important Notes
- **Images**: Since we use Base64 for admin-uploaded images, they will persist in `localStorage` for the admin's browser. Vercel is a static/serverless host, so it doesn't store uploaded files permanently on the server file system. The Base64 solution I implemented solves this for the demo experience.
- **Data Persistence**: All user, fleet, and booking data is currently stored in `localStorage` (your browser). This means if you open the Vercel link on a different device, it will start with the default data. This is perfect for a portfolio demo.
