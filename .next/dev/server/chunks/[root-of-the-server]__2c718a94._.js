module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/pages/api/products.js [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>handler
]);
function handler(req, res) {
    const products = [
        {
            id: 1,
            title: "Classic Leather Bag",
            description: "Made with premium leather — compact & stylish.",
            image: "https://images.unsplash.com/photo-1473188588951-666fce8e7c68?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1574",
            price: 5300,
            rating: 4.5,
            status: "in-stock"
        },
        {
            id: 2,
            title: "Sport Sneakers",
            description: "Lightweight sneakers for daily runs.",
            image: "https://images.unsplash.com/photo-1756707235708-01aa79b8bf51?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fFNwb3J0JTIwU25lYWtlcnN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
            price: 599,
            rating: 4.2,
            status: "sale"
        },
        {
            id: 3,
            title: "Luxury Watch",
            description: "Elegant design with waterproof build.",
            image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=694",
            price: 19900,
            rating: 4.9,
            status: "out-of-stock"
        }
    ];
    res.status(200).json(products);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__2c718a94._.js.map