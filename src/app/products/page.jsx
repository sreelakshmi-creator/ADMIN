
"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
} from "@mui/material";

import { Add, Edit, Delete, Search } from "@mui/icons-material";

import {
  getProducts,
  getCategories,
  addProduct,
  updateProduct,
  deleteProduct,
} from "@/services/api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  // Search and Filter
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: "",
    images: ["https://placehold.co/100"],
  });

  // Fetch Products and Categories
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const [productsResponse, categoriesResponse] =
        await Promise.all([
          getProducts(),
          getCategories(),
        ]);

      setProducts(productsResponse.data.products || []);
      setCategories(categoriesResponse.data || []);

    } catch (error) {
      console.error("API Error:", error);
      alert("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Open Add Dialog
  const handleAdd = () => {
    setEditId(null);

    setForm({
      title: "",
      price: "",
      description: "",
      categoryId: "",
      images: ["https://placehold.co/100"],
    });

    setOpen(true);
  };

  // Open Edit Dialog
  const handleEdit = (product) => {
    setEditId(product.id);

    const category =
      typeof product.category === "object"
        ? product.category?.slug || product.category?.name || ""
        : product.category || "";

    setForm({
      title: product.title || "",
      price: product.price || "",
      description: product.description || "",
      categoryId: category,
      images: product.images?.length
        ? product.images
        : [product.thumbnail || "https://placehold.co/100"],
    });

    setOpen(true);
  };

  // Save Product
  const handleSave = async () => {
    if (!form.title || !form.price || !form.categoryId) {
      alert("Please fill in the product name, price and category.");
      return;
    }

    try {
      const data = {
        ...form,
        price: Number(form.price),
        categoryId: form.categoryId,
      };

      if (editId) {
        await updateProduct(editId, data);
      } else {
        await addProduct(data);
      }

      setOpen(false);
      await fetchProducts();

      alert(editId ? "Product updated!" : "Product added!");

    } catch (error) {
      console.error(error);
      alert("Unable to save product");
    }
  };

  // Delete Product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await deleteProduct(id);

      setProducts((prev) =>
        prev.filter((product) => product.id !== id)
      );

      alert("Product deleted!");

    } catch (error) {
      console.error(error);
      alert("Unable to delete product");
    }
  };

  // Display Category Name
  const getCategoryName = (product) => {
    const productCategory =
      typeof product.category === "object"
        ? product.category?.slug || product.category?.name
        : product.category;

    const matchedCategory = categories.find(
      (category) =>
        (category.slug || category.name || category) === productCategory
    );

    return matchedCategory
      ? matchedCategory.name || matchedCategory.slug || matchedCategory
      : productCategory === "1"
        ? "Please edit category"
        : productCategory || "N/A";
  };

  // Search and Category Filter
  const filteredProducts = products.filter((product) => {
    const matchesName = product.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const productCategory =
      typeof product.category === "object"
        ? product.category?.slug || product.category?.name
        : product.category;

    const matchesCategory =
      selectedCategory === "all" ||
      productCategory === selectedCategory;

    return matchesName && matchesCategory;
  });

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <Box sx={{ flex: 1, p: 4, bgcolor: "#f3f4f6", minWidth: 0 }}>

        {/* Heading */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h4" fontWeight="bold">
            Products
          </Typography>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleAdd}
          >
            Add Product
          </Button>
        </Box>

        {/* Search and Category Filter */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            mb: 3,
            flexWrap: "wrap",
          }}
        >
          {/* Search by Product Name */}
          <TextField
            fullWidth
            placeholder="Search products by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              flex: 2,
              minWidth: 220,
              bgcolor: "white",
            }}
            InputProps={{
              startAdornment: (
                <Search sx={{ mr: 1, color: "gray" }} />
              ),
            }}
          />

          {/* Filter by Category */}
          <TextField
            select
            label="Filter by Category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            sx={{
              flex: 1,
              minWidth: 200,
              bgcolor: "white",
            }}
          >
            <MenuItem value="all">
              All Categories
            </MenuItem>

            {categories.map((category) => {
              const slug = category.slug || category.name || category;

              return (
                <MenuItem key={slug} value={slug}>
                  {category.name || category.slug || category}
                </MenuItem>
              );
            })}
          </TextField>
        </Box>

        {/* Products Table */}
        <Paper sx={{ borderRadius: 3, overflow: "hidden" }}>

          {loading ? (
            <Box sx={{ p: 5, textAlign: "center" }}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer>
              <Table>

                <TableHead sx={{ bgcolor: "#172033" }}>
                  <TableRow>
                    <TableCell sx={{ color: "white" }}>ID</TableCell>
                    <TableCell sx={{ color: "white" }}>Image</TableCell>
                    <TableCell sx={{ color: "white" }}>Product</TableCell>
                    <TableCell sx={{ color: "white" }}>Price</TableCell>
                    <TableCell sx={{ color: "white" }}>Category</TableCell>
                    <TableCell sx={{ color: "white" }}>Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id} hover>

                      <TableCell>{product.id}</TableCell>

                      <TableCell>
                        <Box
                          component="img"
                          src={
                            product.images?.[0] ||
                            product.thumbnail ||
                            "https://placehold.co/100"
                          }
                          alt={product.title}
                          sx={{
                            width: 55,
                            height: 55,
                            objectFit: "contain",
                          }}
                        />
                      </TableCell>

                      <TableCell>{product.title}</TableCell>

                      <TableCell>${product.price}</TableCell>

                      <TableCell>
                        {getCategoryName(product)}
                      </TableCell>

                      <TableCell>
                        <IconButton
                          color="primary"
                          onClick={() => handleEdit(product)}
                        >
                          <Edit />
                        </IconButton>

                        <IconButton
                          color="error"
                          onClick={() => handleDelete(product.id)}
                        >
                          <Delete />
                        </IconButton>
                      </TableCell>

                    </TableRow>
                  ))}

                  {filteredProducts.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        No products found.
                      </TableCell>
                    </TableRow>
                  )}

                </TableBody>
              </Table>
            </TableContainer>
          )}

        </Paper>

        {/* Add / Edit Product Dialog */}
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle>
            {editId ? "Edit Product" : "Add New Product"}
          </DialogTitle>

          <DialogContent>

            {/* Product Name */}
            <TextField
              fullWidth
              label="Product Name"
              margin="normal"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            {/* Price */}
            <TextField
              fullWidth
              label="Price"
              type="number"
              margin="normal"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
            />

            {/* Description */}
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              margin="normal"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            {/* Category Dropdown */}
            <TextField
              select
              fullWidth
              label="Category"
              margin="normal"
              value={form.categoryId}
              onChange={(e) =>
                setForm({ ...form, categoryId: e.target.value })
              }
            >
              {categories.map((category) => {
                const slug = category.slug || category.name || category;

                return (
                  <MenuItem key={slug} value={slug}>
                    {category.name || category.slug || category}
                  </MenuItem>
                );
              })}
            </TextField>

            {/* Product Image URL */}
            <TextField
              fullWidth
              label="Product Image URL"
              margin="normal"
              value={form.images?.[0] || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  images: [e.target.value],
                })
              }
            />

          </DialogContent>

          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setOpen(false)}>
              Cancel
            </Button>

            <Button variant="contained" onClick={handleSave}>
              {editId ? "Update" : "Save"}
            </Button>
          </DialogActions>
        </Dialog>

      </Box>
    </Box>
  );
}
