# Product Listings Dashboard

A React application featuring an API-based product listing page with search/sort/pagination and a user registration form with validation.

**Repository:** https://github.com/umairkdst/product-listings.git

## Features

**Task 1: Product Listing**
- Fetch products from mock API
- Search by name (debounced)
- Sort by name and price
- Pagination with page size control
- Loading and error states
- Responsive grid layout

**Task 2: User Registration Form**
- Form fields: Full Name, Email, Phone, Password
- Real-time validation with error messages
- Validation: required fields, valid email, min 6-char password
- Prevents submission if invalid
- Success message on valid submit

## Tech Stack

- React 19 with hooks (useState, useEffect, useCallback, useMemo)
- Vite 8
- Custom useDebounce hook
- Modular CSS with responsive design
- Lucide React icons

## Setup

```bash
npm install
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Production build
npm run lint         # Run ESLint
```

## Project Structure

```
src/
├── components/
│   ├── common/        # StatusState (loading/error)
│   ├── form/          # FormField
│   └── listing/       # ProductCard, ListingControls
├── css/               # Component styles
├── hooks/             # useDebounce
├── pages/             # ListingPage, FormPage
├── services/          # productService
├── utils/             # formValidation
└── App.jsx            # Main app with tab navigation
```

## Key Implementation Details

- **Search**: Debounced 300ms for performance
- **Sorting**: Client-side sort by name (A-Z, Z-A) and price (low-high, high-low)
- **Pagination**: Customizable page size (items per page)
- **Validation**: Real-time feedback with prevent-on-invalid submit
- **State Management**: useState for local state, useCallback/useMemo for optimization
- **API**: Mock service in productService.js
- **Responsive**: Mobile-first CSS grid/flexbox design

