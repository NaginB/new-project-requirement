# Quick Setup Guide

## Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

This will install:
- apollo-server-express
- bcryptjs (for password hashing)
- jsonwebtoken (for JWT authentication)
- mongoose (for MongoDB)
- And other dependencies

## Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
```

This will install:
- @apollo/client
- react
- react-dom
- And other dependencies

## Step 3: Set Up MongoDB

### Option A: Local MongoDB
```bash
# macOS
brew install mongodb-community
brew services start mongodb-community

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string
4. Update `MONGO_URL` in backend `.env`

## Step 4: Configure Backend

Create `backend/.env`:
```env
MONGO_URL=mongodb://127.0.0.1:27017/ultraship_test
PORT=4000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

## Step 5: Seed Database

```bash
cd backend
npm run seed
```

This creates:
- Admin user: admin@test.com / admin123
- Employee user: employee@test.com / employee123
- 10 sample employees

## Step 6: Start Backend

```bash
cd backend
npm run dev
```

Backend runs on: http://localhost:4000/graphql

## Step 7: Start Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on: http://localhost:5173

## Step 8: Login

1. Open http://localhost:5173
2. Login with:
   - Email: admin@test.com
   - Password: admin123

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check MONGO_URL in .env file
- For Atlas, check IP whitelist

### Port Already in Use
- Change PORT in backend/.env
- Update frontend GraphQL URL in main.jsx

### Module Not Found
- Run `npm install` in both backend and frontend
- Delete node_modules and package-lock.json, then reinstall

## Next Steps

- Read README.md for detailed documentation
- Read DEPLOYMENT.md for production deployment
- Explore the GraphQL playground at http://localhost:4000/graphql

