
"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

import {
  getProducts,
  getCategories,
  getUsers,
} from "@/services/api";

export default function Dashboard() {
  const [stats, setStats] = useState([
    { title: "Total Products", count: 0, color: "#2563eb" },
    { title: "Total Categories", count: 0, color: "#16a34a" },
    { title: "Total Users", count: 0, color: "#ea580c" },
  ]);

  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Dashboard Data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [productsRes, categoriesRes, usersRes] =
        await Promise.all([
          getProducts(),
          getCategories(),
          getUsers(),
        ]);

      const products = productsRes.data.products || [];
      const categories = categoriesRes.data || [];
      const users = usersRes.data;

      setStats([
        {
          title: "Total Products",
          count: products.length,
          color: "#2563eb",
        },
        {
          title: "Total Categories",
          count: categories.length,
          color: "#16a34a",
        },
        {
          title: "Total Users",
          count: users.total,
          color: "#ea580c",
        },
      ]);

      setRecentProducts(products.slice(0, 5));

    } catch (error) {
      console.error("Dashboard API Error:", error);
      alert("Unable to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <Box
        sx={{
          flex: 1,
          p: 4,
          bgcolor: "#f3f4f6",
          minWidth: 0,
        }}
      >
        {/* Dashboard Heading */}
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Dashboard
        </Typography>

        <Typography color="text.secondary" mb={4}>
          Welcome to your admin dashboard!
        </Typography>

        {/* Statistics Cards */}
        {loading ? (
          <Box sx={{ textAlign: "center", p: 5 }}>
            <CircularProgress />
            <Typography mt={2}>
              Loading dashboard...
            </Typography>
          </Box>
        ) : (
          <>
            <Grid container spacing={3}>
              {stats.map((item) => (
                <Grid
                  key={item.title}
                  xs={12}
                  sm={6}
                >
                  <Card
                    sx={{
                      borderRadius: 3,
                      borderLeft: `5px solid ${item.color}`,
                      boxShadow: 2,
                    }}
                  >
                    <CardContent>
                      <Typography color="text.secondary">
                        {item.title}
                      </Typography>

                      <Typography
                        variant="h4"
                        fontWeight="bold"
                        mt={2}
                      >
                        {item.count}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Recent Products */}
            <Typography
              variant="h5"
              fontWeight="bold"
              mt={5}
              mb={3}
            >
              Recent Products
            </Typography>

            <Paper
              sx={{
                borderRadius: 3,
                overflow: "hidden",
              }}
            >
              <Table>
                <TableHead sx={{ bgcolor: "#172033" }}>
                  <TableRow>
                    <TableCell sx={{ color: "white" }}>
                      Image
                    </TableCell>

                    <TableCell sx={{ color: "white" }}>
                      Product Name
                    </TableCell>

                    <TableCell sx={{ color: "white" }}>
                      Price
                    </TableCell>

                    <TableCell sx={{ color: "white" }}>
                      Category
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {recentProducts.map((product) => (
                    <TableRow key={product.id} hover>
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
                            width: 50,
                            height: 50,
                            objectFit: "contain",
                          }}
                        />
                      </TableCell>

                      <TableCell>
                        {product.title}
                      </TableCell>

                      <TableCell>
                        ${product.price}
                      </TableCell>

                      <TableCell>
                        {typeof product.category === "string"
                          ? product.category
                          : product.category?.name || "N/A"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          </>
        )}
      </Box>
    </Box>
  );
}
