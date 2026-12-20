
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
} from "@mui/material";

import {
  AdminPanelSettings,
  EmailOutlined,
  LockOutlined,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setError("");
    router.push("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
        background:
          "linear-gradient(135deg, #141E46 0%, #35206B 50%, #7555C9 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circles */}
      <Box
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.07)",
          top: -100,
          left: -80,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.07)",
          bottom: -150,
          right: -100,
        }}
      />

      {/* Login Card */}
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 430,
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          position: "relative",
          zIndex: 1,
          background: "rgba(255,255,255,0.97)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
        }}
      >
        {/* Admin Icon */}
        <Box
          sx={{
            width: 75,
            height: 75,
            borderRadius: 3,
            background: "linear-gradient(135deg, #5145CD, #8066E8)",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 2,
          }}
        >
          <AdminPanelSettings sx={{ fontSize: 42 }} />
        </Box>

        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
          color="#202044"
        >
          Admin Login
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          sx={{ mt: 1, mb: 4 }}
        >
          Welcome back! Please sign in to continue.
        </Typography>

        <Box component="form" onSubmit={handleLogin}>
          <Typography fontWeight={600} mb={1} color="#333">
            Email Address
          </Typography>

          <TextField
            fullWidth
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            sx={{
              mb: 2.5,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#F8F8FC",
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlined color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />

          <Typography fontWeight={600} mb={1} color="#333">
            Password
          </Typography>

          <TextField
            fullWidth
            placeholder="Enter your password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#F8F8FC",
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          {error && (
            <Typography color="error" fontSize={14} mb={2}>
              {error}
            </Typography>
          )}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 2,
              py: 1.6,
              borderRadius: 2,
              fontSize: 16,
              fontWeight: "bold",
              textTransform: "none",
              background: "linear-gradient(135deg, #5145CD, #8066E8)",
              boxShadow: "0 5px 15px rgba(81,69,205,0.3)",
              "&:hover": {
                background: "linear-gradient(135deg, #4035B5, #694DD0)",
                transform: "translateY(-2px)",
                boxShadow: "0 8px 20px rgba(81,69,205,0.4)",
              },
              transition: "0.3s",
            }}
          >
            Login to Dashboard
          </Button>
        </Box>

        <Typography
          textAlign="center"
          color="text.secondary"
          fontSize={13}
          sx={{ mt: 4 }}
        >
          © 2026 Admin Panel. All rights reserved.
        </Typography>
      </Paper>
    </Box>
  );
}
