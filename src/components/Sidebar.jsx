
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Dashboard,
  Inventory,
  Category,
  Logout,
} from "@mui/icons-material";
import { Box, Typography } from "@mui/material";

const menuItems = [
  { title: "Dashboard", path: "/dashboard", icon: <Dashboard /> },
  { title: "Products", path: "/products", icon: <Inventory /> },
  { title: "Categories", path: "/categories", icon: <Category /> },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <Box
      sx={{
        width: 250,
        minHeight: "100vh",
        bgcolor: "#172033",
        color: "white",
        p: 3,
      }}
    >
      <Typography variant="h5" fontWeight="bold" mb={5}>
        ADMIN PANEL
      </Typography>

      {menuItems.map((item) => (
        <Link
          href={item.path}
          key={item.path}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              p: 1.8,
              mb: 1,
              borderRadius: 2,
              bgcolor: pathname === item.path ? "#2563eb" : "transparent",
              "&:hover": { bgcolor: "#334155" },
            }}
          >
            {item.icon}
            <Typography>{item.title}</Typography>
          </Box>
        </Link>
      ))}

      <Box sx={{ mt: 5, display: "flex", gap: 2, alignItems: "center" }}>
        <Logout />
        <Typography>Logout</Typography>
      </Box>
    </Box>
  );
}
