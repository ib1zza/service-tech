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
        paddingRight: {
          xs: "calc(env(safe-area-inset-right) + 10px)",
          sm: "calc(env(safe-area-inset-right) + 16px)",
        },
        paddingBottom: {
          xs: "calc(env(safe-area-inset-bottom) + 10px)",
          sm: "calc(env(safe-area-inset-bottom) + 16px)",
        },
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
        variant="outlined"
        disableRipple
        sx={{
          zIndex: 1,
          minHeight: "clamp(3.5rem, 6.14vw, 8.625rem)",
          minWidth: "clamp(6.75rem, 11.1vw, 15.625rem)",
          px: "0.65em",
          border: "clamp(2px, 0.134vw, 3px) solid #92d050",
          borderRadius: "clamp(12px, 1.15vw, 26px)",
          backgroundColor: { xs: "rgb(24 22 24 / 50%)", sm: "rgb(24 22 24 / 6%)" },
          color: "#5b9bd5",
          fontFamily: '"Times New Roman", Times, serif',
          fontSize: "clamp(1.5rem, 2.36vw, 3.3125rem)",
          fontWeight: 700,
          lineHeight: 1.1,
          whiteSpace: "nowrap",
          textTransform: "none",
          textShadow: "0 0 0.18em #b8ff86, 0 0 0.26em #a9ee78, 0 0 0.36em #80da4c, 0 0 0.44em #80da4c",
          WebkitTextStroke: "clamp(1px, 0.09vw, 2px) #fff",
          "&:hover": { borderColor: "#b1ed74", backgroundColor: "rgb(24 22 24 / 72%)" },
          "&:active": { backgroundColor: "rgb(24 22 24 / 88%)" },
          "&.Mui-focusVisible": {
            boxShadow: "inset 0 0 0 2px #17171e, inset 0 0 0 4px #fff",
          },
          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
          "@media (forced-colors: active)": {
            WebkitTextStroke: 0,
            textShadow: "none",
            "&.Mui-focusVisible": { outline: "2px solid Highlight", outlineOffset: -5 },
          },
        }}
      >
        Log in
      </Button>
    </Box>
  );
}
