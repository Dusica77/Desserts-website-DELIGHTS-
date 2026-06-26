# Delights Cafe Website

A full-stack dessert shop platform built with React and Node.js, featuring a RESTful API, real-time cart functionality, and Material-UI components. Perfect for bakery businesses looking to establish an online presence.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### Frontend

- **Elegant Design**: Sophisticated pink and white color scheme with refined typography
- **Responsive Layout**: Fully responsive design compatible with all devices
- **Modern UI Components**: Built with Material-UI for consistent, professional appearance
- **Smooth Animations**: CSS animations and transitions for enhanced user experience
- **Shopping Cart**: Full cart functionality with add, remove, and quantity controls

### E-commerce Functionality

- **Product Catalog**: Beautiful menu display with category filtering
- **Shopping Cart**: Persistent cart with item management
- **Checkout Process**: Multi-step checkout with form validation
- **Order Confirmation**: Professional order confirmation page
- **Real-time Updates**: Dynamic cart updates and inventory management

### Technical Features

- **RESTful API**: Clean API structure for easy integration
- **Database Ready**: MongoDB integration for product and order management
- **State Management**: React Context API for cart state
- **Modern Routing**: React Router for seamless navigation
- **Error Handling**: Comprehensive error handling and loading states

---

## Tech Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| React 18 | Modern React with hooks |
| Material-UI (MUI) | Beautiful UI components |
| React Router | Client-side routing |
| Axios | HTTP client for API calls |
| CSS3 | Custom styles with animations |

### Backend

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Web application framework |
| MongoDB | Database management |
| Mongoose | ODM for data modeling |
| JWT | Authentication |

---


---

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- MongoDB (local or cloud instance)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Dusica77/Desserts-website-DELIGHTS-.git
cd Desserts-website-DELIGHTS-
Step 2: Backend Setup
bash
cd backend
npm install
Create a .env file in the backend directory:

env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dessert-shop
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key
Start the backend server:

bash
npm run dev
The server will run on http://localhost:5000

Step 3: Frontend Setup
bash
cd frontend
npm install
Start the frontend development server:

bash
npm start
The application will run on http://localhost:3000

Step 4: Access the Application
Frontend: http://localhost:3000

Backend API: http://localhost:5000

API Documentation: http://localhost:5000/api-docs (if configured)

Usage
For Customers
Browse Menu

View all available desserts and pastries on the homepage

Navigate through different product categories

Filter Products

Filter by categories such as Signature, Classics, and Pastries

Search for specific items

Shopping Cart

Add items to cart with desired quantities

Update quantities or remove items from cart

View cart total in real-time

Checkout Process

Complete a multi-step checkout process

Provide shipping and payment information

Review order before submission

Receive order confirmation with tracking details

Order Management

View order history

Track current orders

Receive email notifications (if configured)

API Endpoints

Products
Method	Endpoint	Description
GET	/api/products	Get all products
GET	/api/products/:id	Get product by ID
GET	/api/products/category/:category	Get products by category
POST	/api/products	Create new product (Admin)
PUT	/api/products/:id	Update product (Admin)
DELETE	/api/products/:id	Delete product (Admin)

Orders
Method	Endpoint	Description
GET	/api/orders	Get all orders (Admin)
GET	/api/orders/:id	Get order by ID
POST	/api/orders	Create new order
PUT	/api/orders/:id/status	Update order status (Admin)
Environment Variables

Backend (.env)
env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dessert-shop
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password


Frontend (.env)
env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SERVER_URL=http://localhost:5000
Deployment
Deploy Backend to Heroku


bash
cd backend
heroku create your-backend-app
git push heroku main
Deploy Frontend to Netlify

bash
cd frontend
npm run build
netlify deploy --prod
Deploy Frontend to Vercel

bash
cd frontend
vercel --prod
Deploy with Docker

bash
# Build Docker images
docker-compose build

# Run containers
docker-compose up -d
Contributing
Fork the repository


License
This project is licensed under the MIT License - see the LICENSE file for details.



