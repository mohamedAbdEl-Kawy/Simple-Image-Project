# Deployment Guide for GitHub Pages

This project includes a GitHub Actions workflow that automatically builds and deploys your React app to GitHub Pages.

## 🚀 Setup Instructions

### 1. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Navigate to **Settings → Pages**
   - Under "Build and deployment":
     - Set **Source** to `GitHub Actions`
     - Click **Save**

### 2. **Update Vite Configuration** (if deploying to a subdirectory)
   If your repository is not a user/organization page (e.g., `username/simple-image-project`), update `vite.config.js`:

   ```javascript
   export default {
     base: '/simple-image-project/',  // Add your repo name here
     // ... rest of config
   }
   ```

   If it's a user/organization page, you can skip this step.

### 3. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Add GitHub Actions deployment workflow"
   git push origin main
   ```

### 4. **Monitor the Workflow**
   - Go to your repository's **Actions** tab
   - Watch the workflow run automatically
   - Once complete, your app will be live at: `https://username.github.io/simple-image-project/`

## 📋 Workflow Details

### What the workflow does:

**Build Job:**
- ✅ Runs on matrix of Node 18.x and 20.x
- ✅ Installs dependencies with `npm ci`
- ✅ Runs linting with `npm run lint`
- ✅ Builds with `npm run build`
- ✅ Uploads artifacts for testing

**Deploy Job:**
- ✅ Only runs after build succeeds
- ✅ Only deploys on pushes to `main` branch
- ✅ Uploads to GitHub Pages
- ✅ Automatically updates your live site

### Triggers:
- ✅ On **push** to `main` or `master` branch
- ✅ On **pull requests** to `main` or `master` (runs build only, no deploy)

## 🔧 Environment Variables (if needed)

If your app needs environment variables, add them as GitHub Secrets:

1. Go to **Settings → Secrets and variables → Actions**
2. Click **New repository secret**
3. Add your secret (e.g., `API_KEY`)
4. Update workflow to use it:
   ```yaml
   - name: Build project
     env:
       VITE_API_KEY: ${{ secrets.API_KEY }}
     run: npm run build
   ```

## 🌍 Live Site URL

After deployment completes, your app will be available at:
- **User/Organization Page**: `https://username.github.io`
- **Project Page**: `https://username.github.io/repository-name`

## 🔄 Continuous Deployment

Every time you push to `main`:
1. GitHub Actions automatically builds your project
2. Runs linting and tests (in the build job)
3. Deploys to GitHub Pages
4. Your live site updates within ~1-2 minutes

## ❌ Troubleshooting

### Workflow fails with build errors:
- Check the **Actions** tab for detailed error logs
- Ensure all dependencies are listed in `package.json`
- Run `npm run lint` and `npm run build` locally first

### Site shows 404:
- Check that `vite.config.js` has the correct `base` path
- Verify GitHub Pages is enabled in Settings
- Check that deployment was successful in Actions tab

### Need private deployment?
- Use **Netlify**, **Vercel**, or **AWS S3** instead
- Create a new workflow file with those provider's deployment actions

## 📚 Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#github-pages)

---

**Happy deploying! 🎉**
