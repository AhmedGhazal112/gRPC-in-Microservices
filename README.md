# gRPC in Microservices

A simple example of **Microservices Architecture** using **Node.js**, **gRPC**, and **Express**.

This project demonstrates the "Hybrid Architecture" pattern:
*   **Internal Communication**: Fast, strongly-typed gRPC calls between services.
*   **External Communication**: Standard RESTful JSON API for the frontend/users.

### Services

1.  **Inventory Service (`/inventory-service`)**
    *   **Type**: gRPC Server
    *   **Port**: `50051`
    *   **Responsibility**: Manages product data and stock using an in-memory database.
    *   **Tech**: `@grpc/grpc-js`, `@grpc/proto-loader`

2.  **API Gateway (`/api-gateway`)**
    *   **Type**: REST Server (Express) + gRPC Client
    *   **Port**: `3000`
    *   **Responsibility**: Entry point for clients. Converts HTTP requests to gRPC calls.
    *   **Tech**: `express`, `@grpc/grpc-js`

3.  **Protos (`/protos`)**
    *   Holds the **Contract** (`product.proto`) shared between services.

---

## 🚀 Getting Started

### Prerequisites
*   node
*   npm

### 1. Installation

Install dependencies for **both** services:

```bash
# Install Inventory Service dependencies
cd inventory-service
npm install

# Install API Gateway dependencies
cd ../api-gateway
npm install
```

### 2. Running the Services

You need to run both services simultaneously. Open two terminals:

**Terminal 1: Start Inventory Service**
```bash
cd inventory-service
node index.js
# Output: Inventory Service running at 0.0.0.0:50051
```

**Terminal 2: Start API Gateway**
```bash
cd api-gateway
node index.js
# Output: API Gateway running at http://localhost:3000
```

### 3. Usage

Now you can access the data via standard HTTP:

**Get a Product**
```bash
curl http://localhost:3000/products/1
```

**Response:**
```json
{
  "id": "1",
  "name": "Laptop",
  "description": "Dell Laptop",
  "price": 999.99,
  "stock": 10
}
```

## 🛠 Tech Stack
*   **Node.js**: Runtime environment
*   **gRPC**: High-performance RPC framework
*   **Protocol Buffers**: Interface Definition Language (IDL)
*   **Express.js**: Web framework for the Gateway
