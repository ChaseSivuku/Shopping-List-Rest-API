# Shopping List REST API

A simple shopping list REST API built with Node.js, TypeScript, and Express. This API allows you to manage shopping list items with full CRUD operations.

## Features

- Create, read, update, and delete shopping list items
- Input validation for all endpoints
- CORS enabled for cross-origin requests
- TypeScript support with type safety
- Error handling middleware
- RESTful API design

## Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd shopping-list-rest-api
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode

To run the application in development mode with auto-reload:

```bash
npm run dev
```

This will start the server using `ts-node-dev` which automatically restarts the server when you make changes to the source code.

### Production Mode

1. First, build the TypeScript code:
   ```bash
   npm run build
   ```

2. Then start the production server:
   ```bash
   npm start
   ```

The API will be available at `http://localhost:3000` (or the port specified in the PORT environment variable).

## API Endpoints

### Base URL
```
http://localhost:3000
```

### Endpoints

#### 1. Health Check
- **GET** `/`
- **Description**: Check if the API is running
- **Response**: 
  ```json
  {
    "success": true,
    "data": "Shopping List API"
  }
  ```

#### 2. Get All Items
- **GET** `/items`
- **Description**: Retrieve all shopping list items
- **Response**:
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "1",
        "name": "Milk",
        "quantity": "2L"
      }
    ]
  }
  ```

#### 3. Get Single Item
- **GET** `/items/:id`
- **Description**: Retrieve a specific item by ID
- **Parameters**: `id` (string) - The item ID
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "id": "1",
      "name": "Milk",
      "quantity": "2L"
    }
  }
  ```

#### 4. Create New Item
- **POST** `/items`
- **Description**: Add a new item to the shopping list
- **Request Body**:
  ```json
  {
    "name": "Bread",
    "quantity": "1 loaf"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "id": "2",
      "name": "Bread",
      "quantity": "1 loaf"
    }
  }
  ```

#### 5. Update Item
- **PUT** `/items/:id`
- **Description**: Update an existing item
- **Parameters**: `id` (string) - The item ID
- **Request Body** (all fields optional):
  ```json
  {
    "name": "Whole Wheat Bread",
    "quantity": "2 loaves"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "id": "2",
      "name": "Whole Wheat Bread",
      "quantity": "2 loaves"
    }
  }
  ```

#### 6. Delete Item
- **DELETE** `/items/:id`
- **Description**: Remove an item from the shopping list
- **Parameters**: `id` (string) - The item ID
- **Response**: 204 No Content

## Data Model

### Item
```typescript
interface Item {
  id: string;        // Unique identifier (auto-generated)
  name: string;      // Item name (required)
  quantity: string;  // Item quantity (required, e.g., "2L", "1 pack")
}
```

## Error Handling

The API returns consistent error responses in the following format:

```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "details": "Additional error details (if any)"
  }
}
```

### Common Error Codes
- `400` - Bad Request (validation errors)
- `404` - Not Found (item not found, route not found)
- `500` - Internal Server Error

## Validation Rules

### Creating Items
- `name`: Required, must be a non-empty string
- `quantity`: Required, must be a non-empty string

### Updating Items
- `name`: Optional, must be a non-empty string if provided
- `quantity`: Optional, must be a non-empty string if provided

## Example Usage

### Using curl

1. **Get all items**:
   ```bash
   curl http://localhost:3000/items
   ```

2. **Create a new item**:
   ```bash
   curl -X POST http://localhost:3000/items \
     -H "Content-Type: application/json" \
     -d '{"name": "Apples", "quantity": "1 kg"}'
   ```

3. **Update an item**:
   ```bash
   curl -X PUT http://localhost:3000/items/1 \
     -H "Content-Type: application/json" \
     -d '{"name": "Green Apples", "quantity": "2 kg"}'
   ```

4. **Delete an item**:
   ```bash
   curl -X DELETE http://localhost:3000/items/1
   ```

## Project Structure

```
shopping-list-rest-api/
├── src/                    # TypeScript source files
│   ├── app.ts             # Express app configuration
│   ├── server.ts          # Server entry point
│   ├── models/
│   │   └── item.ts        # Item data model
│   ├── routes/
│   │   └── items.ts       # Items API routes
│   ├── middleware/
│   │   └── errorHandler.ts # Error handling middleware
│   └── utils/
│       └── validate.ts    # Input validation utilities
├── dist/                  # Compiled JavaScript files
├── package.json           # Project dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── README.md             # This file
```

## Development

### Available Scripts

- `npm run dev` - Start development server with auto-reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start production server

### TypeScript Configuration

The project uses TypeScript with strict mode enabled. The configuration is defined in `tsconfig.json` and compiles the source files from the `src/` directory to the `dist/` directory.

## License

This project is open source and available under the MIT License.
