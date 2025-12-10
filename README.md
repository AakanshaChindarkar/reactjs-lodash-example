React + Lodash Product Dashboard

A simple React project demonstrating how to use Lodash with props, state, and UI interactions including:

- Debounced search
- Cleaning & deduplicating props
- Filtering by category
- Sorting
- Deep updating nested state safely
- Safe access to nested fields
- Performance-optimized UI patterns

This project is perfect for learning real practical use-cases of Lodash in React.

- Features

* Use Lodash with Props

- uniqBy() → remove duplicate products
- get() → safely read nested values from props without crashing

- Use Lodash with State

  - cloneDeep() → deep cloning when updating nested objects
  - debounce() → debounce search input so it doesn’t fire on every keystroke
  - filter() → filter by search + category
    - sortBy() → sort by price or name
    - Realistic Dashboard Demo

- Search products with debounce
- Filter by category (tech, fashion, etc.)

- Sort products by price or name

- Update product prices with deep immutable state updates

- Project Structure
  src/
  ├─ components/
  │ └─ ProductDashboard.jsx
  ├─ App.jsx
  ├─ main.jsx
  └─ assets/

* Installation
  git clone <your-repo-url>
  cd your-project-folder
  npm install
  npm run dev

ProductDashboard Component Overview
🔸 Clean Props
const cleanProducts = uniqBy(products, "id");

🔸 Debounced Search
const handleSearch = useCallback(
debounce((value) => setSearch(value), 400),
[]
);

🔸 Safe Filtering
const name = get(item, "name", "").toLowerCase();
const matchesSearch = name.includes(search.toLowerCase());

🔸 Sorting
const sorted = sortBy(filtered, sort);

🔸 Deep Update State
const copy = cloneDeep(items);
const product = copy.find((p) => p.id === id);
product.price = newPrice;
setItems(copy);

- Demo Code (App.jsx)
  <ProductDashboard products={productsFromAPI} />

Dummy product data:

[
{ id: 1, name: "Laptop", price: 1500, category: "tech" },
{ id: 1, name: "Laptop", price: 1500, category: "tech" },
{ id: 2, name: "Shoes", price: 200, category: "fashion" },
{ id: 3, name: "Phone", price: 800, category: "tech" }
]

+Lodash Functions Used
Function Purpose

- uniqBy Remove duplicate products from props
- get Safely read nested props without crashing
- filter Filter items by search & category
- sortBy Sort items by price/name
- debounce Optimize search input
- cloneDeep Deep clone state before updating

- What You Learn From This Project

How to integrate Lodash cleanly with React components
How to avoid bugs from missing fields (get())
How to safely update nested objects (cloneDeep())
How to filter & sort large lists efficiently
How to use debouncing for real-time search performance
How to manage combined UI logic: search + filter + sort

- Useful Commands
  npm run dev # start Vite dev server
  npm run build # build for production
  npm run preview # preview production build
