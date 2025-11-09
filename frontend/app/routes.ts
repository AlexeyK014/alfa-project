import { type RouteConfig } from "@react-router/dev/routes";

export default [
  { 
    index: true,
    file: "routes/root/home.tsx" 
  },
  { 
    path: "products",
    file: "routes/products.tsx"
  },
  { 
    path: "products/:id", 
    file: "routes/product-detail.tsx" 
  },
  { 
    path: "products/create-product", 
    file: "routes/create-product.tsx" 
  },
  { 
    path: "products/:id/edit-product", 
    file: "routes/edit-product.tsx" 
  },
  { 
    path: "products/favorites", 
    file: "routes/favorites.tsx" 
  },
] satisfies RouteConfig;