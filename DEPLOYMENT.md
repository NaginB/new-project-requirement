# Deployment Guide

This guide covers deploying the Employee Management System to production.

## Prerequisites

- MongoDB Atlas account (or other MongoDB hosting)
- Node.js hosting (Heroku, Railway, Render, etc.)
- Frontend hosting (Vercel, Netlify, etc.)
- Domain name (optional)

## Backend Deployment

### Option 1: Railway / Render

1. **Create a new project** on Railway or Render
2. **Connect your GitHub repository**
3. **Set environment variables:**
   ```
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/dbname
   JWT_SECRET=your-very-secure-random-string-here
   PORT=4000
   ```
4. **Set build command:** `npm install`
5. **Set start command:** `npm start`
6. **Deploy**

### Option 2: Heroku

1. **Install Heroku CLI** and login
2. **Create a new app:**
   ```bash
   heroku create your-app-name
   ```
3. **Set environment variables:**
   ```bash
   heroku config:set MONGO_URL=your-mongodb-url
   heroku config:set JWT_SECRET=your-secret-key
   ```
4. **Deploy:**
   ```bash
   git push heroku main
   ```

### Option 3: AWS / DigitalOcean

1. **Set up a server** (EC2, Droplet, etc.)
2. **Install Node.js and MongoDB**
3. **Clone repository**
4. **Set environment variables**
5. **Use PM2 for process management:**
   ```bash
   npm install -g pm2
   pm2 start src/server.js --name employee-api
   pm2 save
   pm2 startup
   ```

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```
2. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```
3. **Deploy:**
   ```bash
   vercel
   ```
4. **Update GraphQL endpoint** in `src/main.jsx` to your backend URL
5. **Redeploy**

### Option 2: Netlify

1. **Build the project:**
   ```bash
   cd frontend
   npm run build
   ```
2. **Drag and drop** the `dist` folder to Netlify
3. **Or use Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

### Option 3: GitHub Pages

1. **Update `vite.config.mjs`:**
   ```js
   export default {
     base: '/your-repo-name/',
     // ... rest of config
   }
   ```
2. **Build and deploy:**
   ```bash
   npm run build
   # Deploy dist folder to gh-pages branch
   ```

## Environment Variables

### Backend (.env)
```env
MONGO_URL=mongodb+srv://user:pass@cluster.mongodb.net/dbname
JWT_SECRET=generate-a-strong-random-secret-here
PORT=4000
NODE_ENV=production
```

### Frontend
Update the GraphQL endpoint in `src/main.jsx`:
```js
const httpLink = createHttpLink({
  uri: process.env.VITE_GRAPHQL_URL || "https://your-backend-url.com/graphql"
})
```

Or use environment variables:
```env
VITE_GRAPHQL_URL=https://your-backend-url.com/graphql
```

## MongoDB Setup

### MongoDB Atlas (Recommended)

1. **Create a cluster** on MongoDB Atlas
2. **Create a database user**
3. **Whitelist IP addresses** (0.0.0.0/0 for all, or specific IPs)
4. **Get connection string:**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/dbname
   ```
5. **Update MONGO_URL** in your backend environment variables

## Security Checklist

- [ ] Change JWT_SECRET to a strong random string
- [ ] Use MongoDB connection string with authentication
- [ ] Enable CORS restrictions (update in server.js)
- [ ] Use HTTPS for all connections
- [ ] Set up rate limiting
- [ ] Enable MongoDB network access restrictions
- [ ] Use environment variables for all secrets
- [ ] Set up error logging/monitoring
- [ ] Regular database backups

## CORS Configuration

Update `backend/src/server.js` for production:

```js
app.use(cors({
  origin: process.env.FRONTEND_URL || 'https://your-frontend-url.com',
  credentials: true
}))
```

## Performance Optimization

1. **Enable MongoDB indexes** (already configured in Employee model)
2. **Use connection pooling** (Mongoose handles this)
3. **Enable GraphQL query caching** (Apollo Client handles this)
4. **Use CDN** for frontend assets
5. **Enable compression** (gzip/brotli)

## Monitoring

### Recommended Tools

- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **New Relic** - Performance monitoring
- **MongoDB Atlas Monitoring** - Database monitoring

## Backup Strategy

1. **MongoDB Atlas** - Automatic backups (if using Atlas)
2. **Manual backups:**
   ```bash
   mongodump --uri="your-connection-string" --out=./backup
   ```
3. **Schedule regular backups** (daily/weekly)

## Troubleshooting

### Backend Issues

- **Connection refused:** Check MongoDB URL and network access
- **Authentication errors:** Verify JWT_SECRET matches
- **CORS errors:** Update CORS configuration

### Frontend Issues

- **GraphQL errors:** Verify backend URL is correct
- **Build errors:** Check Node.js version compatibility
- **Routing issues:** Configure base path in vite.config

## Post-Deployment

1. **Test all features:**
   - Login/Logout
   - Create/Edit/Delete employees
   - Grid/Tile view toggle
   - Pagination
   - Sorting
   - Search and filters

2. **Monitor logs** for errors

3. **Set up alerts** for critical errors

4. **Document your deployment** URLs and credentials

## URLs to Share

After deployment, you'll have:
- **Backend GraphQL:** `https://your-backend.com/graphql`
- **Frontend App:** `https://your-frontend.com`
- **GraphQL Playground:** `https://your-backend.com/graphql` (if enabled)

## Support

For deployment issues, check:
- Hosting platform documentation
- MongoDB Atlas documentation
- Apollo Server deployment guides

