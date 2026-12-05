import { Box, Button } from "@mui/material";
import { Link } from "react-router-dom";
import splashImage from "./service-app.png";

export default function SplashPage() {
  return (
    <Box
      component="main"
      sx={{
        position: "relative",
        display: "grid",
        justifyItems: "end",
        alignItems: "end",
        minHeight: "100vh",
        "@supports (height: 100dvh)": { minHeight: "100dvh" },
        boxSizing: "border-box",
        backgroundColor: "#15151d",
        paddingRight: "max(clamp(16px, 4vw, 48px), env(safe-area-inset-right))",
        paddingBottom: "max(clamp(16px, 4vw, 48px), env(safe-area-inset-bottom))",
      }}
    >
      <Box
        component="img"
        src={splashImage}
        alt="Service App"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "54% center",
        }}
      />
      <Button
        component={Link}
        to="/login"
        variant="contained"
        sx={{
          zIndex: 1,
          minHeight: 44,
          minWidth: 112,
          backgroundColor: "#f8f6f2",
          color: "#17171e",
          textTransform: "none",
          "&:hover": { backgroundColor: "#e9e5dd" },
          "&.Mui-focusVisible": {
            outline: "3px solid #fff",
            outlineOffset: 3,
            boxShadow: "0 0 0 8px #17171e",
          },
        }}
      >
        Log in
      </Button>
    </Box>
  );
}
