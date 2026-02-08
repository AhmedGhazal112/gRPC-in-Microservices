const express = require('express');
const bodyParser = require('body-parser');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const app = express();
app.use(bodyParser.json());

const PROTO_PATH = path.join(__dirname, '../protos/product.proto');
const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const productProto = grpc.loadPackageDefinition(packageDefinition).ecommerce;

const client = new productProto.ProductService(
    'localhost:50051',
    grpc.credentials.createInsecure()
);

app.get('/products/:id', (req, res) => {
    const id = req.params.id;

    client.getProduct({ id: id }, (err, response) => {
        if (err) {
            if (err.code === grpc.status.NOT_FOUND) {
                res.status(404).json({ error: "Product not found" });
            } else {
                console.error("gRPC Error:", err);
                res.status(500).json({ error: "Internal Server Error" });
            }
        } else {
            res.json(response);
        }
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API Gateway running at http://localhost:${PORT}`);
    console.log(`Try GET http://localhost:${PORT}/products/1`);
});