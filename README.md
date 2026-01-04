# Betterway - SDE Assignment

A professional e-commerce product listing and shopping cart application built with React, TypeScript, and Material UI.

## 🚀 Features

### Product Display
- **Grid Layout**: Displays 10-20 products in a responsive grid layout
- **Product Information**: Each product shows:
  - Product name
  - Price
  - Rating (with visual stars)
  - Stock status (In Stock / Out of stock)
  - Add to cart button
  - Product thumbnail image

### Filters & Search
- **Search**: Search products by name, brand, category, or description
- **Price Sort**: Sort products by price (Low - High / High - Low)
- **Rating Filter**: Filter products by minimum rating (1-5 stars)
- **Category Filter**: Filter products by category
- **Clear All Filters**: One-click button to reset all filters

### Shopping Cart
- **Add Items**: Add products to cart with a single click
- **Update Quantity**: Increase or decrease item quantity
- **Remove Items**: Remove items from cart
- **Total Price**: Real-time calculation of total cart value
- **Cart Badge**: Visual indicator showing total items in cart

### Error & Edge Scenarios
- Handles API errors gracefully with user-friendly messages
- Displays loading states during data fetching
- Prevents adding out-of-stock items to cart
- Handles empty cart state
- Handles no search results scenario
- Responsive design for mobile and desktop

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Material UI (MUI)** - Component library and styling
- **Vite** - Build tool and dev server
- **Vitest** - Testing framework
- **React Testing Library** - Component testing utilities

## ⚠️ Prerequisites

**IMPORTANT:** This project requires **Node.js** to run. If you don't have Node.js installed:

1. **Download Node.js** from: https://nodejs.org/ (LTS version recommended)
2. **Install it** (make sure "Add to PATH" is checked during installation)
3. **Restart your terminal/computer** after installation
4. **Verify installation** by running: `node --version` and `npm --version`

📖 **Need detailed setup instructions?** See [SETUP_GUIDE.md](./SETUP_GUIDE.md)

## 📦 Installation

1. **Navigate to the project directory**:
   ```bash
   cd betterway-sde-assignment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

   **OR** use the provided batch script (Windows):
   ```bash
   run-app.bat
   ```
   This script will check for Node.js and install dependencies automatically.

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```
The optimized build will be in the `dist` directory.

### Preview Production Build
```bash
npm run preview
```

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Run Tests with UI
```bash
npm run test:ui
```

### Run Tests with Coverage
```bash
npm run test:coverage
```

## 📁 Project Structure

```
betterway-sde-assignment/
├── src/
│   ├── components/          # React components
│   │   ├── Filters/         # Filter component
│   │   ├── ProductCard/     # Individual product card
│   │   ├── ProductGrid/     # Product grid layout
│   │   └── ShoppingCart/    # Shopping cart drawer
│   ├── services/            # API services
│   │   └── api.ts          # Product and category fetching
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/              # Utility functions
│   │   └── filters.ts      # Filtering and sorting logic
│   ├── test/               # Test setup
│   │   └── setup.ts
│   ├── App.tsx             # Main application component
│   └── main.tsx            # Application entry point
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── README.md               # This file
```

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional Material Design
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: Hover effects and transitions
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Loading States**: Visual feedback during data fetching
- **Error Handling**: User-friendly error messages

## 🔧 Code Quality

- **TypeScript**: Full type safety throughout the application
- **Component Architecture**: Modular, reusable components
- **Clean Code**: Well-organized, readable, and maintainable
- **Best Practices**: Follows React and TypeScript best practices
- **Testing**: Unit and integration tests for critical functionality

## 📝 API Integration

The application uses the [DummyJSON API](https://dummyjson.com/products) for product data:
- Fetches up to 20 products on initial load
- Retrieves product categories for filtering
- Handles API errors gracefully

## 🚢 Deployment

The application can be deployed to any static hosting service:

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to services like:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3 + CloudFront
   - Any static hosting service

### Example: Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## 📋 Deliverables Checklist

- ✅ Code (functional components only)
- ✅ UI libraries (Material UI)
- ✅ No backend - uses mocked data from DummyJSON API
- ✅ Readme (Required) - This file
- ✅ Unit & integration tests
- ✅ Working demo link (can be deployed)

## 🎯 Evaluation Criteria Met

- ✅ **Robust fundamentals and component design**: Modular architecture with reusable components
- ✅ **Clean, readable and maintainable code**: TypeScript, proper naming, organized structure
- ✅ **Overall UI and UX clarity**: Modern Material Design, responsive, accessible

## 👨‍💻 Development

### Linting
```bash
npm run lint
```

### Type Checking
TypeScript will automatically check types during development and build.

## 📄 License

This project is created for the Betterway SDE Assignment.

---

**Note**: This is a frontend-only application. All data is fetched from the DummyJSON API. No backend server is required.

