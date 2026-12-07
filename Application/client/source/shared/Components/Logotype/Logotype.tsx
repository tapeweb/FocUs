import { keyframes, Box, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const LogoAppear = keyframes`
  0% {
    opacity: 0;
    transform: translateY(1rem) scale(0.6) rotate(-15deg);
  }

  70% {
    opacity: 1;
    transform: translateY(-0.25rem) scale(1.08) rotate(3deg);
  }

  100% {
    opacity: 1;
    transform: translateY(0) scale(1) rotate(0);
  }
`;

const TextAppear = keyframes`
  from {
    opacity: 0;
    transform: translateX(-12px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

export const Logotype = () => {
  return (
    <Box
      component={RouterLink}
      to="/"
      sx={{
        display: "flex",
        alignItems: "center",
        mr: "auto",
        textDecoration: "none",
        gap: "1rem",
      }}
    >
      <Box
        component="img"
        src="/Logotype/FocusLogoWithoutBackground.png"
        alt="FocUs"
        sx={{
          width: 50,
          height: 50,
          objectFit: "contain",
          opacity: 0,
          animation: `${LogoAppear} 0.8s ease-out forwards`,
        }}
      />

      <Box
        component="div"
        sx={{
          display: "flex",
          flexDireciton: "row",
          opacity: 0,
          animation: `${TextAppear} 0.5s ease-out 0.4s forwards`,
          mt: 1,
        }}
      >
        <Typography
          variant="h5"
          component="div"
          sx={{ fontWeight: 600 }}
          color="textPrimary"
        >
          Foc
        </Typography>
        <Typography
          variant="h5"
          component="div"
          sx={{ fontWeight: 600 }}
          color="primary"
        >
          Us
        </Typography>
      </Box>
    </Box>
  );
};
