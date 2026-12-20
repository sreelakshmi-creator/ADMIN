
import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com",
});

const STORAGE_KEY = "admin-products";

// Get Users
export const getUsers = () => API.get("/users");

// Get all products
export const getProducts = async () => {
  const savedProducts = localStorage.getItem(STORAGE_KEY);

  if (savedProducts !== null) {
    return {
      data: {
        products: JSON.parse(savedProducts),
      },
    };
  }

  // Fetch initial products
  const response = await API.get("/products?limit=100");

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(response.data.products)
  );

  return response;
};

// Add Product
export const addProduct = async (data) => {
  const savedProducts = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
  );

  // Generate sequential ID
  const existingIds = savedProducts
    .map((product) => Number(product.id))
    .filter((id) => Number.isFinite(id) && id < 1000000000);

  const newId =
    Math.max(0, ...existingIds) + 1;

  const newProduct = {
    ...data,
    id: newId,
    images: data.images || ["https://placehold.co/100"],
    thumbnail:
      data.images?.[0] || "https://placehold.co/100",
    category: data.categoryId,
  };

  // Remove extra categoryId property
  delete newProduct.categoryId;
savedProducts.push(newProduct);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(savedProducts)
  );

  return { data: newProduct };
};

// Update Product
export const updateProduct = async (id, data) => {
  const savedProducts = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
  );

  const updatedProducts = savedProducts.map((product) => {
    if (product.id === id) {
      return {
        ...product,
        title: data.title,
        price: Number(data.price),
        description: data.description,
        category: data.categoryId,
        images: data.images,
        thumbnail:
          data.images?.[0] || "https://placehold.co/100",
      };
    }

    return product;
  });

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedProducts)
  );

  return { data: { id, ...data } };
};

// Delete Product
export const deleteProduct = async (id) => {
  const savedProducts = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
  );

  const updatedProducts = savedProducts.filter(
    (product) => product.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedProducts)
  );

  return {
    data: {
      id,
      isDeleted: true,
    },
  };
};

// Get Categories
export const getCategories = () =>
  API.get("/products/categories");
