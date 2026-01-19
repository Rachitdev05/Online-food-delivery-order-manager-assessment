# Online Food Delivery Order Manager

**Assignment 2 - SYMB Technologies Placement Drive**

A full-stack MERN application that manages food delivery orders and automatically assigns delivery to the nearest unpaid order based on distance prioritization.

---

## 📋 Project Overview

This application provides a complete solution for managing food delivery orders with intelligent assignment logic. The system allows users to add orders, view and filter existing orders, and automatically assign the nearest unpaid order for delivery based on distance constraints.

### Key Capabilities
- **Order Management**: Create and track food delivery orders with restaurant details, item counts, payment status, and delivery distance
- **Smart Filtering**: Filter orders by payment status (paid/unpaid) and maximum delivery distance
- **Intelligent Assignment**: Automatically assign the nearest unpaid order within a specified distance constraint
- **Real-time Updates**: View all orders with live status updates and assignment tracking

---

##  Features Implemented

### Mandatory Functional Requirements

#### 1. Add Order
- ✅ User-friendly form to add new food orders
- ✅ Input validation for all required fields (Order ID, Restaurant Name, Item Count, Delivery Distance)
- ✅ Support for payment status (Paid/Unpaid) checkbox
- ✅ Unique Order ID enforcement with duplicate detection
- ✅ Client-side and server-side validation

#### 2. View All Orders
- ✅ Comprehensive orders listing table
- ✅ Displays all order details: ID, Restaurant, Items, Distance, Payment Status, Assignment Status, Creation Time
- ✅ Real-time refresh capability
- ✅ Empty state handling

#### 3. Filter Orders
- ✅ Filter by Payment Status:
  - All Orders
  - Paid Only
  - Unpaid Only
- ✅ Filter by Maximum Distance (≤ X km)
- ✅ Combined filtering (status + distance)
- ✅ Reset filters functionality
- ✅ Visual feedback for active filters

#### 4. Assign Delivery
- ✅ `AssignDelivery(maxDistance)` feature implementation
- ✅ Only unpaid orders are eligible for assignment
- ✅ Nearest order selection algorithm (by distance, then by creation time)
- ✅ Optional maximum distance constraint
- ✅ Clear "No order available" message when no suitable orders exist
- ✅ Prevents re-assignment of already assigned orders

### Mandatory UI Requirements

- ✅ **Add Order Form**: Clean, validated form with all required fields
- ✅ **Orders Listing Screen**: Responsive table with all order information
- ✅ **Filter & Assign Screen**: Integrated panel with filter controls and assignment feature
- ✅ **Output Display Panel**: Shows operation results, success messages, and assigned order details

### Additional Enhancements

- ✅ Comprehensive error handling and user feedback
- ✅ Input validation with clear error messages
- ✅ Loading states for async operations
- ✅ Color-coded output messages (success/warning/error)
- ✅ Responsive design for various screen sizes
- ✅ Clean, modern UI with intuitive user experience

---

##  Tech Stack

### Backend
- **Runtime**: Node.js (v20+)
- **Framework**: Express.js 5.2
- **Database**: MongoDB with Mongoose ODM
- **Middleware**: CORS, dotenv
- **Development**: Nodemon for hot reloading

### Frontend
- **Framework**: React 19.2
- **Build Tool**: Vite 7.2
- **Styling**: CSS3 with modern design patterns
- **State Management**: React Hooks (useState, useEffect, useMemo)

### Database
- **MongoDB**: Document-based NoSQL database
- **Mongoose**: Schema modeling and validation

---

## Setup Instructions

### Prerequisites
- Node.js (v20.12.2 or higher)
- npm (v10.5.0 or higher)
- MongoDB instance (local or MongoDB Atlas)

### Local Development Setup

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd FoodieManager
```

#### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
MONGODB_URI=mongodb://localhost:27017/foodie_manager
PORT=4000
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/foodie_manager
PORT=4000
```

Start the backend server:
```bash
npm run dev
```

The server will run on `http://localhost:4000`

#### 3. Frontend Setup

Open a new terminal:
```bash
cd client
npm install
```

Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:4000
```

Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or the port shown in terminal)

### Production Setup

#### Backend Production

```bash
cd server
npm install --production
```

Set environment variables:
```env
MONGODB_URI=<your-production-mongodb-uri>
PORT=<your-port>
NODE_ENV=production
```

Start the server:
```bash
npm start
```

#### Frontend Production

```bash
cd client
npm install
```

Set environment variable:
```env
VITE_API_URL=<your-backend-api-url>
```

Build for production:
```bash
npm run build
```

The production build will be in the `client/dist` directory. Deploy this directory to your hosting service (Vercel, Netlify, etc.).

---

## 🌐 Deployment

> **📖 For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)**

### Deployment URLs
**Live Application**: [To be added after deployment]  
**Backend API**: [To be added after deployment]

### Quick Deployment Guide

#### Backend Deployment (Render)

1. **Prerequisites**: MongoDB Atlas account, Render account
2. **Configuration Files**: `server/render.yaml` (optional, for Blueprint deployment)
3. **Environment Variables**:
   - `MONGODB_URI`: MongoDB Atlas connection string
   - `PORT`: Auto-set by Render (default: 10000)
   - `NODE_ENV`: `production`
4. **Build Command**: `npm install`
5. **Start Command**: `npm start`
6. **Root Directory**: `server`

**Steps**:
- Connect GitHub repository to Render
- Create new Web Service
- Set root directory to `server`
- Add environment variables
- Deploy

#### Frontend Deployment (Vercel)

1. **Prerequisites**: Vercel account
2. **Configuration Files**: `client/vercel.json` (auto-detected)
3. **Environment Variables**:
   - `VITE_API_URL`: Your Render backend URL (e.g., `https://your-api.onrender.com`)
4. **Build Command**: `npm run build` (auto-detected)
5. **Output Directory**: `dist` (auto-detected)
6. **Root Directory**: `client`

**Steps**:
- Connect GitHub repository to Vercel
- Import project (Vercel auto-detects Vite)
- Set root directory to `client`
- Add `VITE_API_URL` environment variable
- Deploy

### Environment Variables Reference

#### Backend (Render)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/foodie_manager
PORT=10000
NODE_ENV=production
```

#### Frontend (Vercel)
```env
VITE_API_URL=https://your-backend-url.onrender.com
```

### Build Scripts Verification

✅ **Backend**: `npm start` → `node src/index.js`  
✅ **Frontend**: `npm run build` → `vite build` (outputs to `dist/`)

Both build scripts are correctly configured and ready for deployment.

---

##  Demo Video

**Demo Video Link**: [To be added]

---

##  API Endpoints

### Base URL
```
http://localhost:4000
```

### Endpoints

#### 1. Add Order
```http
POST /orders
Content-Type: application/json

{
  "orderId": "ORD-1001",
  "restaurantName": "Bistro",
  "itemCount": 3,
  "isPaid": false,
  "deliveryDistance": 5.2
}
```

**Response**: `201 Created` with order object

#### 2. Get All Orders (with optional filters)
```http
GET /orders?isPaid=false&maxDistance=10
```

**Query Parameters**:
- `isPaid` (optional): `true` | `false`
- `maxDistance` (optional): number (filters orders ≤ this distance)

**Response**: `200 OK` with array of orders

#### 3. Assign Delivery
```http
POST /orders/assign
Content-Type: application/json

{
  "maxDistance": 10
}
```

**Request Body**:
- `maxDistance` (optional): number - maximum distance constraint

**Response**: 
- `200 OK` with assigned order object
- `404 Not Found` with message "No order available"

---

##  Data Model

### Order Schema
```javascript
{
  orderId: String (required, unique),
  restaurantName: String (required),
  itemCount: Number (required, min: 1),
  isPaid: Boolean (required, default: false),
  deliveryDistance: Number (required, min: 0),
  isAssigned: Boolean (required, default: false),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

---

## 🎯 Assignment Logic

The `AssignDelivery(maxDistance)` function:
1. Filters orders where `isPaid = false` and `isAssigned = false`
2. Applies optional `maxDistance` constraint (if provided)
3. Sorts by `deliveryDistance` (ascending), then `createdAt` (ascending)
4. Selects the nearest order and marks it as `isAssigned = true`
5. Returns the assigned order or "No order available" message

---

##  Project Structure

```
FoodieManager/
├── server/
│   ├── src/
│   │   ├── index.js          # Express server setup
│   │   ├── orders.js         # Order routes and logic
│   │   └── models/
│   │       └── order.js      # Mongoose schema
│   ├── package.json
│   └── .env                  # Environment variables
│
├── client/
│   ├── src/
│   │   ├── App.jsx           # Main React component
│   │   ├── App.css           # Component styles
│   │   ├── main.jsx          # React entry point
│   │   └── index.css         # Global styles
│   ├── package.json
│   └── .env                  # Environment variables
│
└── README.md
```

---

## ✅ Testing Checklist

- [x] Add Order with all required fields
- [x] Add Order with duplicate Order ID (should fail)
- [x] View All Orders (no filters)
- [x] Filter by Paid status
- [x] Filter by Unpaid status
- [x] Filter by Max Distance
- [x] Combined filters (status + distance)
- [x] Assign nearest unpaid order
- [x] Assign with max distance constraint
- [x] Assign when no orders available (should show message)
- [x] Prevent assigning paid orders
- [x] Prevent re-assigning already assigned orders
- [x] Input validation (invalid numbers, empty fields)

---

## 👨 Author

**RACHIT CHAUHAN**  
SYMB Technologies - Placement Assessment (Round 2)

---

## 📄 License

This project is created for assessment purposes.

---

##  Acknowledgments

- SYMB Technologies for the assignment opportunity
- MERN stack community for excellent documentation
