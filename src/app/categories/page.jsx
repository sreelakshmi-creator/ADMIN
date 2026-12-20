
"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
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
} from "@mui/material";

import {
  Add,
  Edit,
  Delete,
  Search,
} from "@mui/icons-material";

import { getCategories } from "@/services/api";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryName, setCategoryName] = useState("");

  // Fetch Categories
  const fetchCategories = async () => {
    try {
      setLoading(true);

      const response = await getCategories();

      setCategories(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (error) {
      console.error("Category Error:", error);
      alert("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Open Add Dialog
  const handleAdd = () => {
    setEditId(null);
    setCategoryName("");
    setOpen(true);
  };

  // Open Edit Dialog
  const handleEdit = (category) => {
    setEditId(category.slug);
    setCategoryName(category.name);
    setOpen(true);
  };

  // Save Category
  const handleSave = () => {
    if (!categoryName.trim()) {
      alert("Please enter category name");
      return;
    }

    const slug = categoryName
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-");

    if (
      categories.some(
        (category) =>
          category.slug === slug && category.slug !== editId
      )
    ) {
      alert("Category already exists");
      return;
    }

    if (editId) {
      setCategories((prev) =>
        prev.map((category) =>
          category.slug === editId
            ? {
                ...category,
                name: categoryName.trim(),
                slug,
              }
            : category
        )
      );
    } else {
      setCategories((prev) => [
        ...prev,
        {
          name: categoryName.trim(),
          slug,
        },
      ]);
    }

    setOpen(false);
    setCategoryName("");
    setEditId(null);
  };

  // Delete Category
  const handleDelete = (slug) => {
    if (!window.confirm("Delete this category?")) {
      return;
    }

    setCategories((prev) =>
      prev.filter((category) => category.slug !== slug)
    );
  };

  // Search Categories
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <Box sx={{ flex: 1, p: 4, bgcolor: "#f3f4f6", minWidth: 0 }}>

        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h4" fontWeight="bold">
            Categories
          </Typography>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleAdd}
          >
            Add Category
          </Button>
        </Box>

        {/* Search */}
        <TextField
          fullWidth
          placeholder="Search categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 3, bgcolor: "white" }}
          InputProps={{
            startAdornment: (
              <Search sx={{ mr: 1, color: "gray" }} />
            ),
          }}
        />

        {/* Categories Table */}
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
                    <TableCell sx={{ color: "white" }}>
                      ID
                    </TableCell>

                    <TableCell sx={{ color: "white" }}>
                      Category Name
                    </TableCell>

                    <TableCell sx={{ color: "white" }}>
                      Slug
                    </TableCell>

                    <TableCell sx={{ color: "white" }}>
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredCategories.map((category) => {
                    const categoryIndex = categories.findIndex(
                      (item) => item.slug === category.slug
                    );

                    return (
                      <TableRow key={category.slug} hover>
                        <TableCell>
                          {categoryIndex + 1}
                        </TableCell>

                        <TableCell>
                          {category.name}
                        </TableCell>

                        <TableCell>
                          {category.slug}
                        </TableCell>

                        <TableCell>
                          <IconButton
                            color="primary"
                            onClick={() => handleEdit(category)}
                          >
                            <Edit />
                          </IconButton>

                          <IconButton
                            color="error"
                            onClick={() =>
                              handleDelete(category.slug)
                            }
                          >
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}

                  {filteredCategories.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} align="center">
                        No categories found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Paper>

        {/* Add / Edit Dialog */}
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          fullWidth
        >
          <DialogTitle>
            {editId ? "Edit Category" : "Add New Category"}
          </DialogTitle>

          <DialogContent>
            <TextField
              fullWidth
              label="Category Name"
              margin="normal"
              value={categoryName}
              onChange={(e) =>
                setCategoryName(e.target.value)
              }
            />
          </DialogContent>

          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setOpen(false)}>
              Cancel
            </Button>

            <Button
              variant="contained"
              onClick={handleSave}
            >
              {editId ? "Update" : "Save"}
            </Button>
          </DialogActions>
        </Dialog>

      </Box>
    </Box>
  );
}
