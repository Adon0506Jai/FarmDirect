# FarmDirect - Farmer-Consumer Direct Marketplace

A full-stack React web application for a direct marketplace connecting farmers and consumers, built with React and localStorage as a pseudo-backend.

## Features

### User Roles
- **Admin**: Manage users, approve farmers, view all products and orders
- **Farmer**: Sell products, manage orders, chat with consumers
- **Consumer**: Browse products, place orders, chat with farmers

### Key Features
- Phone number-based authentication (10 digits)
- Role-based access control
- Farmer approval workflow
- Product management with CSS Grid display
- Shopping cart and order management
- Real-time chat system (localStorage-based)
- Responsive design for all devices

## Tech Stack
- React 18.2.0
- React Router DOM 6.8.0
- localStorage for data persistence
- CSS Grid for product layouts
- Modern, responsive UI/UX

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Hardcoded Admin Accounts

For testing purposes, the following admin accounts are pre-configured:

- **Admin 1**: Phone: `9000000001`, Password: `admin@1`
- **Admin 2**: Phone: `9000000002`, Password: `admin@2`
- **Admin 3**: Phone: `9000000003`, Password: `admin@3`

## Usage

### Sign Up
1. Select your role (Farmer or Consumer)
2. Fill in the required information
3. Farmers must provide FSSAI document URL
4. Agree to Terms & Conditions
5. Submit the form

### Farmer Approval
- New farmers are created with `approved: false` status
- Admin must approve farmers before they can access their dashboard
- Unapproved farmers see a pending approval message

### Product Management
- Farmers can add, edit, and delete products
- Products are displayed using CSS Grid layout
- All products persist in localStorage

### Orders
- Consumers can add products to cart and place orders
- Orders are grouped by farmer
- Farmers can accept/reject orders and mark as delivered
- Order status: Pending → Accepted → Delivered

### Chat
- Chat is available for each order
- Messages persist in localStorage
- Real-time messaging between farmers and consumers

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── Layout.js    # Main layout with navigation
│   ├── Logo.js      # Logo component
│   ├── ProductGrid.js # CSS Grid product display
│   ├── ProtectedRoute.js # Route protection
│   └── TermsModal.js # Terms & Conditions modal
├── pages/           # Page components
│   ├── Login.js
│   ├── Signup.js
│   ├── Admin*.js    # Admin pages
│   ├── Farmer*.js   # Farmer pages
│   ├── Consumer*.js # Consumer pages
│   └── Chat.js      # Chat component
├── utils/
│   └── storage.js   # localStorage utilities
└── App.js           # Main app with routing
```

## Data Storage

All data is stored in localStorage with the following keys:
- `users`: All user accounts
- `products`: All products
- `orders`: All orders
- `chats`: All chat conversations
- `currentUser`: Currently logged-in user

## Important Notes

- This is a prototype/demo application
- No real payments are processed
- All data is stored locally in the browser
- Data will be lost if browser cache is cleared
- Image uploads are URL-based only (no file upload)

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This is a demo project for educational purposes.
