import { Logotype } from "@/shared/Components/Logotype/Logotype";
import { TokenManager } from "@/shared/Services/API/TokenManager";
import { AppBar, Box, Button, Container, Toolbar } from "@mui/material";
import { observer } from "mobx-react-lite";
import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";

export const Header = observer(() => {
  const [TokenManagerSettings] = useState(() => new TokenManager());
  const navigate = useNavigate();

  const handleRoute = () => {
    navigate("/profile");
  };
  return (
    <Container maxWidth="xl">
      <AppBar
        position="static"
        elevation={0}
        sx={{
          backgroundColor: "#FFFFFF",
          color: "#202124",
          borderRadius: "1rem",
          border: "0.1rem solid #ddd",
        }}
      >
        <Toolbar>
          <Logotype />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            {TokenManagerSettings.get() ? (
              <>
                <Button component={RouterLink} to="/register" variant="text">
                  Sign Up
                </Button>

                <Button component={RouterLink} to="/auth" variant="contained">
                  Log In
                </Button>
              </>
            ) : (
              <>
                <Button variant="contained" onClick={handleRoute}>
                  Profile
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>
    </Container>
  );
});
