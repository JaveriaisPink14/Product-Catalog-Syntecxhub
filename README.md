# Product Catalog API - Syntecxhub

A robust RESTful API for managing a product catalog built with Node.js, Express.js, and MongoDB. This API provides comprehensive CRUD operations for product management with authentication and validation features.

## 🚀 Features

- **Complete CRUD Operations**: Create, Read, Update, Delete products
- **MongoDB Integration**: Uses Mongoose for data modeling and MongoDB for data storage
- **Authentication**: Secure API endpoints with bcrypt password hashing
- **Input Validation**: Comprehensive validation for all product data
- **RESTful Design**: Clean and intuitive API endpoints
- **Error Handling**: Proper error responses and status codes
- **Environment Configuration**: Flexible configuration using dotenv
- **Development Tools**: Nodemon for automatic server restarts during development

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: bcryptjs for password hashing
- **Development**: nodemon for auto-restart
- **Environment**: dotenv for configuration management

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/JaveriaisPink14/Product-Catalog-Syntecxhub.git
   cd Product-Catalog-Syntecxhub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory and add your MongoDB connection string:
   ```env
   MONGO_URI=mongodb://localhost:27017/product-catalog
   # OR for MongoDB Atlas:
   # MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/product-catalog
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system or your Atlas connection is active.

5. **Run the application**
   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:3000`

## 📚 API Endpoints

### Base URL
```
http://localhost:3000/api/products
```

### Product Schema
```json
{
  "name": "String (required)",
  "description": "String (required)",
  "price": "Number (required)",
  "category": "String (required)",
  "stock": "Number (required)",
  "imageUrl": "String (optional)"
}
```

### Endpoints

#### 1. Get All Products
- **GET** `/api/products`
- **Description**: Retrieve all products from the catalog
- **Response**: Array of product objects

#### 2. Get Single Product
- **GET** `/api/products/:id`
- **Description**: Retrieve a specific product by ID
- **Parameters**: `id` (MongoDB ObjectId)
- **Response**: Single product object

#### 3. Create New Product
- **POST** `/api/products`
- **Description**: Add a new product to the catalog
- **Body**: Product object (without _id)
- **Response**: Created product object

#### 4. Update Product
- **PUT** `/api/products/:id`
- **Description**: Update an existing product
- **Parameters**: `id` (MongoDB ObjectId)
- **Body**: Updated product fields
- **Response**: Updated product object

#### 5. Delete Product
- **DELETE** `/api/products/:id`
- **Description**: Remove a product from the catalog
- **Parameters**: `id` (MongoDB ObjectId)
- **Response**: Success message

## 🧪 API Testing Examples

### Using cURL

#### Get All Products
```bash
curl -X GET http://localhost:3000/api/products
```

#### Create a Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wireless Headphones",
    "description": "High-quality wireless headphones with noise cancellation",
    "price": 199.99,
    "category": "Electronics",
    "stock": 50,
    "imageUrl": "https://example.com/headphones.jpg"
  }'
```

#### Get Specific Product
```bash
curl -X GET http://localhost:3000/api/products/{product_id}
```

#### Update a Product
```bash
curl -X PUT http://localhost:3000/api/products/{product_id} \
  -H "Content-Type: application/json" \
  -d '{
    "price": 179.99,
    "stock": 45
  }'
```

#### Delete a Product
```bash
curl -X DELETE http://localhost:3000/api/products/{product_id}
```

## 📁 Project Structure

```
product-catalog/
├── controllers/
│   └── productController.js    # Product business logic
├── models/
│   └── Product.js             # Product data model
├── routes/
│   └── productRoutes.js       # API route definitions
├── .env                       # Environment variables
├── package.json               # Dependencies and scripts
├── server.js                  # Main application entry point
└── README.md                  # Project documentation
```

## 🔒 Security Features

- **Input Validation**: All inputs are validated using Mongoose schemas
- **Error Handling**: Proper error responses prevent information leakage
- **CORS Ready**: Configured for cross-origin requests
- **Environment Variables**: Sensitive data stored securely

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production Deployment
1. Set up your production MongoDB database
2. Update `.env` with production credentials
3. Run the application:
   ```bash
   npm start
   ```

### Docker Deployment (Optional)
```dockerfile
FROM node:14
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

If you have any questions or need help with this project, please open an issue on GitHub or contact the maintainers.

## 🔄 Future Enhancements

- [ ] User authentication and authorization
- [ ] Product image upload functionality
- [ ] Advanced filtering and search capabilities
- [ ] Product reviews and ratings system
- [ ] Inventory management features
- [ ] API documentation with Swagger
- [ ] Rate limiting and caching
- [ ] Admin dashboard
