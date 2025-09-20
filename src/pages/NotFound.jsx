import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <AppLayout>
      <Container maxWidth="md">
        <Box sx={{ minHeight: "60dvh", display: "grid", placeItems: "center", textAlign: "center" }}>
          <Box>
            <Typography variant="h2">404</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Oops! Page not found
            </Typography>
            <Button sx={{ mt: 3 }} variant="contained" href="/">Return to Home</Button>
          </Box>
        </Box>
      </Container>
    </AppLayout>
  );
};

export default NotFound;
