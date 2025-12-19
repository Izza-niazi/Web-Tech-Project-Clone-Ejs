# E-commerce Full Stack Application

Express.js + EJS + MongoDB e-commerce application with admin panel.

## Technology Stack

- **Backend**: Express.js, Node.js
- **Database**: MongoDB with Mongoose
- **Templating**: EJS (Embedded JavaScript)
- **Authentication**: Session-based with bcrypt password hashing
- **File Upload**: Multer for product images

## Run Locally

### Prerequisites

- Node.js 16.18.1
- MongoDB running locally or connection string
- Nodemon (optional, for development)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install nodemon globally (optional):
```bash
npm i nodemon -g
```

3. Configure MongoDB connection in `config/development.json`:
```json
{
  "db": "mongodb://localhost:27017/fullstack",
  "port": "4000",
  "sessionSecret": "YourSessionSecret",
  "jwtPrivateKey": "YourJWTKey"
}
```

4. Start the application:
```bash
npm run dev
```

Application will start at `http://localhost:4000`

## Features

### Customer Features
- Product listing with pagination
- Gender filter (Men/Women)
- Shopping cart (cookie-based)
- User registration and login
- Account management

### Admin Features
- Separate admin panel layout
- Full CRUD operations for products
- Product image upload
- Admin-only access control

## Creating Admin User

Use Postman to create an admin user:

**POST** `http://localhost:4000/api/users/create-admin`

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "yourpassword"
}
```

## Project Structure

```
├── app.js                 # Main Express application
├── bin/www               # Server entry point
├── models/               # Mongoose models (User, Product)
├── routes/               # Route handlers
│   ├── index.js         # Auth routes
│   ├── shop.js          # Product listing, cart
│   ├── protected.js     # Protected user routes
│   ├── api/             # REST API endpoints
│   └── super-admin/     # Admin panel routes
├── middlewares/          # Custom middleware
├── views/               # EJS templates
│   ├── layout.ejs       # Main layout
│   ├── super-admin-layout.ejs  # Admin layout
│   ├── site/            # Customer pages
│   └── super-admin/     # Admin pages
└── public/              # Static files (CSS, images)
```

## Default Routes

- `/` - Product listing
- `/login` - User login
- `/register` - User registration
- `/cart` - Shopping cart
- `/my-account` - User account (requires login)
- `/super-admin` - Admin dashboard (admin only)
- `/super-admin/products` - Product management (admin only)
