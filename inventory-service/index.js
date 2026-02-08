const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const PROTO_PATH = path.join(__dirname, '../protos/product.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH);

const productProto = grpc.loadPackageDefinition(packageDefinition).ecommerce;

const products = [
    { id: '1', name: 'Laptop', description: 'Dell Laptop', price: 999.99, stock: 10 },
];

function getProduct(call, callback) {
    const id = call.request.id;
    const product = products.find(p => p.id === id);

    if (product) {
        callback(null, product);
    } else {
        callback({
            code: grpc.status.NOT_FOUND,
            details: 'Product not found'
        });
    }
}

function main() {
    const server = new grpc.Server();
    server.addService(productProto.ProductService.service, {
        getProduct: getProduct,
    });

    const address = '0.0.0.0:50051';
    server.bindAsync(address, grpc.ServerCredentials.createInsecure(), (err, port) => {
        if (err) {
            console.error("Failed to bind:", err);
            return;
        }
        console.log(`Inventory Service running at ${address}`);
    });
}

main();
