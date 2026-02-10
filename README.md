# Product Catalog Application

## About
This is a full-stack Product Catalog application where users can:
- Add products with images
- View product list
- Delete products

The application is built using **React** for the frontend and **Spring Boot** for the backend, following **RESTful API design** and **DTO-based data transfer**.

---

## Tech Stack

### Frontend
- React
- JavaScript (ES6+)
- Tailwind CSS
- Fetch API

### Backend
- Spring Boot
- REST APIs
- DTO Pattern

### Database
- MySQL / MongoDB

### Other
- Multipart File Upload

---

## React Hooks Used

### useState
- Manages form inputs and product list
- Enables controlled components

### useEffect
- Fetches products when the component loads
- Handles API side effects

### useContext
- Used for shared/global state management
- Helps avoid prop drilling

### useRef (Optional)
- Resets file input after product submission

---

## APIs Used

### Frontend
- Fetch API for backend communication
- Accepts product details and image
- Uses multipart/form-data
---

## Backend REST APIs

### Add Product
POST /api/products

- Accepts product details and image
- Uses multipart/form-data

### Get Products
GET /api/products

- Fetches all products
- Returns ProductResponseDTO

### Delete Product
DELETE /api/products/{id}

- Deletes a product using its ID

---

## Application Flow



User submits product
→ React manages form using useState
→ Data sent using Fetch API
→ Spring Boot REST API processes request
→ Product saved in database
→ UI updates using state
