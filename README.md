# Grocery Products E-Commerce App

A full-stack React Native application with a Node.js/Express backend following MVC architecture.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn
- Expo CLI (for React Native app)

## Setup Instructions

### Backend Setup

1. Navigate to server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up MongoDB:
   
   **Option A: Local MongoDB**
   - Install MongoDB locally: https://www.mongodb.com/try/download/community
   - Start MongoDB service:
     ```bash
     # macOS (using Homebrew)
     brew services start mongodb-community
     
     # Linux
     sudo systemctl start mongod
     
     # Windows
     # MongoDB should start automatically as a service
     ```

   **Option B: MongoDB Atlas (Cloud)**
   - Create a free account at https://www.mongodb.com/cloud/atlas
   - Create a cluster and get your connection string
   - Set environment variable:
     ```bash
     export MONGO_URI="mongodb+srv://username:password@cluster.mongodb.net/grocery_homework"
     ```

4. Seed the database:
   ```bash
   npm run seed
   ```

5. Build TypeScript:
   ```bash
   npm run build
   ```

6. Start the server:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to project root:
   ```bash
   cd ..  # if you're in server directory
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure API URL:
   
   Open `constants/api.ts` and update the API base URL:
   
   - **Android Emulator**: Already set to `http://10.0.2.2:5000`
   - **iOS Simulator**: Already set to `http://localhost:5000`
   - **Real Device**: Update `LOCAL_IP` with your computer's IP address
   
   To find your IP address:
   ```bash
   # macOS/Linux
   ifconfig | grep "inet " | grep -v 127.0.0.1
   
   # Windows
   ipconfig
   ```
   
   Look for something like `192.168.1.100` and update `LOCAL_IP` in `constants/api.ts`

4. Start the Expo app:
   ```bash
   npm start
   ```

5. Run on device:
   - Press `a` for Android emulator
   - Press `i` for iOS simulator
   - Scan QR code with Expo Go app (for real device)

## API Documentation

### Endpoints

| Method | Endpoint | Description | Query Params |
|--------|----------|-------------|--------------|
| GET | `/products` | List all products | `q`, `category`, `page`, `limit` |
| GET | `/products/:id` | Get single product | - |
| POST | `/products` | Create product | - |
| PUT | `/products/:id` | Update product | - |
| DELETE | `/products/:id` | Delete product | - |
| GET | `/health` | Health check | - |

### Query Parameters

- `q` - Search products by name (case-insensitive)
- `category` - Filter by category (e.g., "Fruits", "Vegetables", "Dairy")
- `page` - Page number for pagination (default: 1)
- `limit` - Items per page (default: 100)

### Testing with cURL

**List all products:**
```bash
curl http://localhost:5000/products
```

**Get single product:**
```bash
curl http://localhost:5000/products/<PRODUCT_ID>
```

**Search products:**
```bash
curl "http://localhost:5000/products?q=apple"
```

**Filter by category:**
```bash
curl "http://localhost:5000/products?category=Fruits"
```

**Pagination:**
```bash
curl "http://localhost:5000/products?page=1&limit=5"
```

**Create a product:**
```bash
curl -X POST http://localhost:5000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "price": 99,
    "category": "Fruits",
    "stock": 50,
    "description": "A test product"
  }'
```

**Update a product:**
```bash
curl -X PUT http://localhost:5000/products/<PRODUCT_ID> \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Product",
    "price": 150
  }'
```

**Delete a product:**
```bash
curl -X DELETE http://localhost:5000/products/<PRODUCT_ID>
```

### Request/Response Format

**Product Schema:**
```json
{
  "_id": "string",
  "name": "string",
  "price": "number",
  "imageUrl": "string (optional)",
  "category": "string (optional)",
  "description": "string (optional)",
  "stock": "number",
  "createdAt": "date"
}
```

**POST/PUT Request Body:**
```json
{
  "name": "Product Name",
  "price": 100,
  "category": "Fruits",
  "stock": 50,
  "description": "Product description",
  "imageUrl": "https://example.com/image.jpg"
}
```
