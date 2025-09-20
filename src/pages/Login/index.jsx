import React from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  useTheme,
  Container,
  Grid,
  useMediaQuery,
} from "@mui/material";

import ImageLeaner from '../../assets/Images/vector-1.svg'
import leftVector from '../../assets/Images/group-1.svg'
import LeftVectorBtm from '../../assets/Images/vector-2.svg'
import RightLeanerBtm from '../../assets/Images/vector.svg'
import RightLeaner from '../../assets/Images/group.svg'
import ZainLogo from '../../assets/Images/zain-logo.png'

const Login = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.between('md', 'lg'));

  const decorativeImages = [
    {
      style: { 
        top: { xs: "-100px", sm: "-150px", md: "-189px" }, 
        left: { xs: "-80px", sm: "-120px", md: "-168px" }, 
        width: { xs: "250px", sm: "350px", md: "416px" }, 
        height: { xs: "220px", sm: "300px", md: "367px" } 
      },
      src: ImageLeaner,
      alt: "Vector",
    },
    {
      style: {
        top: { xs: "calc(50% + 100px)", sm: "calc(50% + 150px)", md: "calc(50% + 217px)" },
        left: { xs: "calc(50% - 200px)", sm: "calc(50% - 280px)", md: "calc(50% - 349px)" },
        width: { xs: "80px", sm: "110px", md: "140px" },
        height: { xs: "80px", sm: "110px", md: "140px" },
      },
      src: LeftVectorBtm,
      alt: "Vector",
    },
    {
      style: { 
        width: { xs: "45%", sm: "50%", md: "55.96%" }, 
        height: { xs: "30%", sm: "35%", md: "42.48%" }, 
        bottom: { xs: 0, md: "17.31%" }, 
        left: 0 
      },
      src: leftVector,
      alt: "Group",
    },
    {
      style: { 
        right: { xs: "-50px", sm: "-70px", md: "-87px" }, 
        bottom: { xs: "-50px", sm: "-70px", md: "-87px" }, 
        width: { xs: "120px", sm: "150px", md: "185px" }, 
        height: { xs: "120px", sm: "150px", md: "185px" } 
      },
      src: RightLeanerBtm,
      alt: "Vector",
    },
    {
      style: { 
        width: { xs: "15%", sm: "16%", md: "18.14%" }, 
        height: { xs: "8%", sm: "10%", md: "12.35%" }, 
        top: 0, 
        right: { xs: "5%", sm: "10%", md: "13.94%" }
      },
      src: RightLeaner,
      alt: "Group",
    },
  ];

  return (
    <>
      <Box
        sx={{
          width: "100vw",
          height: "100vh",
          minHeight: "100vh",
          maxWidth: "none",
          margin: 0,
          background: "#ffffff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top Navigation Buttons */}
        <Box
          sx={{
            position: "absolute",
            top: { xs: "16px", md: "28px" },
            right: { xs: "16px", md: "32px" },
            display: "flex",
            gap: { xs: "8px", md: "16px" },
            zIndex: 1000,
          }}
        >
          <Button
            variant="outlined"
            sx={{
              height: { xs: "28px", md: "34px" },
              padding: { xs: "2px 12px", md: "4px 23px" },
              fontSize: { xs: "12px", md: "14px" },
              minWidth: "auto",
            }}
          >
            Admin Screen
          </Button>
          <Button
            variant="outlined"
            sx={{
              height: { xs: "28px", md: "34px" },
              padding: { xs: "2px 12px", md: "4px 23px" },
              fontSize: { xs: "12px", md: "14px" },
              direction: "rtl",
              minWidth: "auto",
            }}
          >
            العربية
          </Button>
        </Box>

        {/* Main Content Container */}
        <Grid container sx={{ height: "100vh" }}>
          {/* Left Section - Hidden on small screens, visible on medium and up */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: { xs: "none", md: "block" },
              position: "relative",
              background: theme.palette.background.gradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              overflow: "hidden",
            }}
          >
            {/* Decorative Images */}
            {decorativeImages.map((image, index) => (
              <Box
                key={`decorative-${index}`}
                component="img"
                sx={{
                  position: "absolute",
                  ...image.style,
                }}
                alt={image.alt}
                src={image.src}
              />
            ))}

            {/* Left Content */}
            <Container
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                padding: { md: "0 40px", lg: "0 60px" },
                maxWidth: "none !important",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: { md: "30px", lg: "50px" },
                  maxWidth: { md: "350px", lg: "381px" },
                  transform: "translateY(-1rem)",
                  animation: "fadeIn 1s 200ms ease forwards",
                  opacity: 0,
                }}
              >
                <Box
                  component="img"
                  sx={{ 
                    width: { md: "160px", lg: "209.55px" }, 
                    height: { md: "43px", lg: "56px" } 
                  }}
                  alt="Zain logo"
                  src={ZainLogo}
                />

                <Typography
                  sx={{
                    color: "white",
                    fontSize: { md: "20px", lg: "27px" },
                    lineHeight: { md: "22px", lg: "27px" },
                    transform: "translateY(-1rem)",
                    animation: "fadeIn 1s 400ms ease forwards",
                    opacity: 0,
                    "& .bold": {
                      fontWeight: "bold",
                      fontSize: { md: "32px", lg: "45px" },
                      lineHeight: { md: "34px", lg: "47px" },
                    },
                  }}
                >
                  Welcome to
                  <br />
                  <span className="bold">
                    ZAIN ACTIVE AI
                    <br />
                    VOICE INTERVIEW
                  </span>
                </Typography>

                <Typography
                  sx={{
                    color: "white",
                    fontSize: { md: "16px", lg: "20px" },
                    transform: "translateY(-1rem)",
                    animation: "fadeIn 1s 600ms ease forwards",
                    opacity: 0,
                    "& .bold": {
                      fontWeight: "bold",
                    },
                  }}
                >
                  <span className="bold">
                    We're thrilled to have you here! <br />
                  </span>
                  <br />
                  Our smart, AI-powered system is designed to make your interview
                  experience simple, fast, and stress-free.
                </Typography>
              </Box>
            </Container>
          </Grid>

          {/* Right Section - Login Form */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: { xs: "20px", sm: "40px", md: "60px" },
              background: { xs: theme.palette.background.gradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", md: "#ffffff" },
            }}
          >
            {/* Mobile Logo - Only visible on small screens */}
            <Box
              sx={{
                position: "absolute",
                top: { xs: "80px", sm: "100px" },
                left: "50%",
                transform: "translateX(-50%)",
                display: { xs: "block", md: "none" },
                animation: "fadeIn 1s 200ms ease forwards",
                opacity: 0,
              }}
            >
              <Box
                component="img"
                sx={{ 
                  width: { xs: "140px", sm: "180px" }, 
                  height: { xs: "37px", sm: "48px" } 
                }}
                alt="Zain logo"
                src={ZainLogo}
              />
            </Box>

            <Container
              maxWidth="sm"
              sx={{
                width: "100%",
                maxWidth: { xs: "400px", md: "450px", lg: "500px" },
                transform: "translateY(-1rem)",
                animation: "fadeIn 1s 300ms ease forwards",
                opacity: 0,
                mt: { xs: "120px", md: "0" },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: { xs: "24px", sm: "32px", md: "40px", lg: "60px" },
                  backgroundColor: { xs: "rgba(255, 255, 255, 0.95)", md: "transparent" },
                  padding: { xs: "32px 24px", sm: "40px 32px", md: "0" },
                  borderRadius: { xs: "16px", md: "0" },
                  backdropFilter: { xs: "blur(10px)", md: "none" },
                  boxShadow: { xs: "0 8px 32px rgba(0, 0, 0, 0.1)", md: "none" },
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: "bold",
                    color: { xs: theme.palette.text.primary, md: theme.palette.text.primary },
                    fontSize: { xs: "24px", sm: "28px", md: "31.2px" },
                    textAlign: "center",
                    width: "100%",
                  }}
                >
                  Login
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: { xs: theme.palette.text.primary, md: theme.palette.text.primary },
                    fontSize: { xs: "14px", sm: "15px", md: "16px" },
                    textAlign: "center",
                    width: "100%",
                    lineHeight: 1.5,
                  }}
                >
                  Please login with the email and Authentication Code sent to your
                  registered email and Mobile Number
                </Typography>

                <Box sx={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
                  <TextField
                    label="Email"
                    variant="outlined"
                    fullWidth
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        height: { xs: "44px", md: "48px" },
                        fontSize: { xs: "14px", md: "16px" },
                      },
                      "& .MuiInputLabel-root": {
                        fontSize: { xs: "14px", md: "16px" },
                      },
                    }}
                  />
                </Box>

                <Box sx={{ display: "flex", flexDirection: "column", gap: "4px", width: "100%" }}>
                  <TextField
                    label="Authentication Code"
                    variant="outlined"
                    fullWidth
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        height: { xs: "44px", md: "48px" },
                        fontSize: { xs: "14px", md: "16px" },
                      },
                      "& .MuiInputLabel-root": {
                        fontSize: { xs: "14px", md: "16px" },
                      },
                    }}
                  />
                </Box>

                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{
                    height: "auto",
                    padding: { xs: "12px 16px", md: "13px 74px" },
                    fontSize: { xs: "14px", md: "16px" },
                    fontWeight: "600",
                  }}
                >
                  Login
                </Button>
              </Box>
            </Container>
          </Grid>
        </Grid>

        {/* Footer */}
        <Typography
          variant="caption"
          sx={{
            position: "absolute",
            bottom: { xs: "12px", md: "18px" },
            left: "50%",
            transform: "translateX(-50%)",
            color: { xs: "rgba(255, 255, 255, 0.8)", md: theme.palette.text.secondary },
            fontSize: { xs: "10px", md: "11px" },
            textAlign: "center",
            letterSpacing: "0.22px",
            zIndex: 1000,
          }}
        >
          © 2024 Copyright Zain. All rights reserved
        </Typography>

        <style jsx global>{`
          @import url("https://fonts.googleapis.com/css?family=Zain:400,700");
          
          @keyframes fadeIn {
            0% {
              opacity: 0;
              transform: translateY(-10px);
            }
            100% {
              opacity: 1;
              transform: none;
            }
          }

          /* Responsive font adjustments */
          @media (max-width: 600px) {
            html {
              font-size: 14px;
            }
          }
        `}</style>
      </Box>
    </>
  );
};

export default Login;