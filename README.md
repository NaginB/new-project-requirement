# Employee Management System - Full Stack Application

A beautiful, modern full-stack application built with React, GraphQL, Node.js, and MongoDB. Features include role-based authentication, pagination, sorting, grid/tile views, and a responsive design.

## 🚀 Features

### Frontend
- **Hamburger Menu** with one-level sub-menu navigation
- **Horizontal Menu** for filtering by department
- **Grid View** - Beautiful 10-column table view for employees
- **Tile View** - Card-based layout showing essential information
- **Toggle Between Views** - Switch between grid and tile views seamlessly
- **Employee Detail Modal** - Expanded view with full employee information
- **Search & Filter** - Real-time search and department filtering
- **Pagination** - Efficient data loading with pagination controls
- **Sorting** - Sort by name, age, class, or attendance
- **Role-Based UI** - Different features for Admin vs Employee roles
- **Modern Design** - Beautiful, responsive UI with smooth animations

### Backend
- **GraphQL API** - Type-safe API with Apollo Server
- **Authentication** - JWT-based authentication with role-based access control
- **Authorization** - Admin and Employee roles with different permissions
- **Pagination** - Efficient pagination support for large datasets
- **Sorting** - Flexible sorting by multiple fields
- **Filtering** - Advanced filtering capabilities
- **Performance Optimizations** - Database indexing for fast queries
- **Data Validation** - Input validation and error handling

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## 🛠️ Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
MONGO_URL=mongodb://127.0.0.1:27017/ultraship_test
PORT=4000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

4. Start MongoDB (if running locally):
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or use Docker
docker run -d -p 27017:27017 mongo
```

5. Seed the database:
```bash
npm run seed
```

6. Start the backend server:
```bash
npm run dev
```

The GraphQL server will be running at `http://localhost:4000/graphql`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Update the GraphQL endpoint in `src/main.jsx` if needed (default: `http://localhost:4000/graphql`)

4. Start the development server:
```bash
npm run dev
```

The frontend will be running at `http://localhost:5173` (or the port Vite assigns)

## 🔐 Default Credentials

After running the seed script, you can login with:

**Admin Account:**
- Email: `admin@test.com`
- Password: `admin123`

**Employee Account:**
- Email: `employee@test.com`
- Password: `employee123`

## 🎯 Usage

### Admin Features
- Create new employees
- Edit any employee
- Delete employees
- Flag/unflag employees
- View all employees
- Access admin menu items

### Employee Features
- View employees
- Edit employees (limited)
- Flag employees
- Cannot delete employees
- Cannot create new employees

## 📁 Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── Employee.js
│   │   │   └── User.js
│   │   ├── resolvers.js
│   │   ├── seed.js
│   │   ├── server.js
│   │   └── typeDefs.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── employees.js
│   │   ├── components/
│   │   │   ├── base/
│   │   │   ├── EmployeeDetail.jsx
│   │   │   ├── EmployeeForm.jsx
│   │   │   ├── EmployeeGrid.jsx
│   │   │   ├── EmployeeGridView.jsx
│   │   │   ├── HorizontalMenu.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── SideMenu.jsx
│   │   │   └── TopBar.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   └── package.json
└── README.md
```

## 🚀 Deployment

### Backend Deployment

1. Set environment variables on your hosting platform:
   - `MONGO_URL` - Your MongoDB connection string
   - `PORT` - Port number (usually set by hosting platform)
   - `JWT_SECRET` - A secure random string

2. Build and start:
```bash
npm start
```

### Frontend Deployment

1. Build for production:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting platform (Vercel, Netlify, etc.)

3. Update the GraphQL endpoint in `src/main.jsx` to point to your deployed backend

## 🔧 GraphQL API

### Queries

**Get Employees (with pagination, sorting, filtering)**
```graphql
query {
  employees(
    filter: { className: "Engineering", text: "John" }
    pagination: { page: 1, pageSize: 20 }
    sort: { field: name, order: ASC }
  ) {
    employees {
      id
      name
      age
      className
      subjects
      attendance
      flagged
    }
    totalCount
    page
    pageSize
    totalPages
  }
}
```

**Get Single Employee**
```graphql
query {
  employee(id: "employee-id") {
    id
    name
    age
    className
    subjects
    attendance
    flagged
  }
}
```

### Mutations

**Create Employee (Admin only)**
```graphql
mutation {
  createEmployee(input: {
    name: "John Doe"
    age: 28
    className: "Engineering"
    subjects: ["React", "Node.js"]
    attendance: 95.5
  }) {
    id
    name
  }
}
```

**Update Employee**
```graphql
mutation {
  updateEmployee(
    id: "employee-id"
    input: { name: "Jane Doe", age: 29 }
  ) {
    id
    name
  }
}
```

**Delete Employee (Admin only)**
```graphql
mutation {
  deleteEmployee(id: "employee-id")
}
```

**Login**
```graphql
mutation {
  login(input: {
    email: "admin@test.com"
    password: "admin123"
  }) {
    token
    user {
      id
      email
      role
    }
  }
}
```

## 🎨 Design Highlights

- **Modern UI** - Clean, minimalist design with smooth animations
- **Responsive** - Works beautifully on desktop, tablet, and mobile
- **Accessible** - Proper contrast ratios and keyboard navigation
- **Performance** - Optimized queries with pagination and indexing
- **User Experience** - Intuitive navigation and clear visual feedback

## 🧪 Testing

To test the application:

1. Start both backend and frontend servers
2. Login with admin credentials
3. Try creating, editing, and deleting employees
4. Switch between grid and tile views
5. Test pagination and sorting
6. Login as employee to see restricted features

## 📝 License

This is a test project for demonstration purposes.

## 👨‍💻 Development

### Backend Scripts
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run seed` - Seed the database with sample data

### Frontend Scripts
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🔒 Security Notes

- Change `JWT_SECRET` in production
- Use environment variables for sensitive data
- Implement rate limiting in production
- Add CORS restrictions for production
- Use HTTPS in production
- Implement proper password hashing (already done with bcrypt)

## 📞 Support

For issues or questions, please refer to the code comments or GraphQL schema definitions.

