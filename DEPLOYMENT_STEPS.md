# 🚀 GitHub + Fly.io Deployment Guide

## Step 1: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create repository name: `nathan-ai` (or any name)
3. Choose **Public** (so you can use free tier)
4. Click "Create repository"
5. **Copy the HTTPS URL** (looks like: `https://github.com/YOUR_USERNAME/nathan-ai.git`)

---

## Step 2: Initialize Git in Your Project

Open PowerShell in `d:\CRUCIFIED` and run:

```powershell
# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Nathan AI application"

# Add GitHub as remote (replace with YOUR URL from Step 1)
git remote add origin https://github.com/YOUR_USERNAME/nathan-ai.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 3: Create Fly.io Account

1. Go to [fly.io](https://fly.io)
2. Click **"Sign Up"**
3. Sign up with GitHub (easiest option)
4. Verify email
5. **Add Payment Method** (free tier doesn't require charges, but needs card on file)

---

## Step 4: Install Fly.io CLI

On your Windows machine, download and install from:
- [flyctl downloads](https://fly.io/docs/getting-started/installing-flyctl/)

Or use PowerShell:
```powershell
# Using PowerShell (run as Administrator)
iwr https://fly.io/install.ps1 -useb | iex
```

---

## Step 5: Deploy to Fly.io

In PowerShell at `d:\CRUCIFIED`:

```powershell
# Authenticate with Fly.io
fly auth login

# Deploy your app
fly launch

# When prompted:
# - App name: nathan-ai (or your choice)
# - Region: Select closest to you (e.g., "sjc" for US West)
# - Database: NO
# - Deploy now: YES
```

**Wait for deployment to complete** (2-3 minutes)

You'll get a URL like: `https://nathan-ai-abc123.fly.dev`

---

## Step 6: Configure Custom Domain

### If you already own a domain:

1. Go to your domain registrar (GoDaddy, Namecheap, etc.)
2. Find **DNS Settings**
3. Add these records:
   ```
   CNAME: nathan-ai-abc123.fly.dev
   (or ask Fly.io dashboard for exact record)
   ```

### Or setup in Fly.io dashboard:

1. Go to [fly.io dashboard](https://fly.io/apps)
2. Click your `nathan-ai` app
3. Go to **Settings → Domains**
4. Add your custom domain
5. Follow the DNS instructions provided

---

## Step 7: Enable Auto-Deploy from GitHub

1. Go to [fly.io dashboard](https://fly.io/apps)
2. Click your `nathan-ai` app
3. Go to **Deployments → GitHub**
4. Click **"Connect GitHub Repository"**
5. Select your `nathan-ai` repo
6. Choose **main branch**
7. Enable auto-deploy

**Now every time you push to GitHub, it auto-deploys!**

---

## Step 8: Update and Deploy Changes

From now on, just push code to GitHub:

```powershell
# Make changes to your files
# Then:

git add .
git commit -m "Your changes description"
git push

# Fly.io auto-deploys within 1-2 minutes
```

---

## ✅ Verification Checklist

- [ ] GitHub repo created and code pushed
- [ ] Fly.io account created
- [ ] flyctl installed
- [ ] App deployed successfully
- [ ] Can access at `https://nathan-ai-abc123.fly.dev`
- [ ] Custom domain configured
- [ ] Auto-deploy from GitHub enabled
- [ ] Domain points to Fly.io URL

---

## 🔧 Troubleshooting

**App won't start?**
```powershell
fly logs
```

**Need to redeploy?**
```powershell
fly deploy
```

**Want to check status?**
```powershell
fly status
```

**View app variables/secrets?**
```powershell
fly secrets list
```

---

## 🎉 You're Done!

Your app is now:
- ✅ Hosted on Fly.io (free)
- ✅ Using your custom domain
- ✅ Auto-deploying from GitHub
- ✅ 24/7 online
- ✅ Shareable link: `your-domain.com`

Questions? Run: `fly help`
