import { AppBar, Box, Button, Container, Toolbar } from "@mui/material";
import { Logotype } from "@/shared/components/Logotype";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAppStore } from "@/shared/hooks/useAppStore";
import { useEffect } from "react";
import { observer } from "mobx-react-lite";

export const Header = observer(() => {
  const navigate = useNavigate();
  const { AuthStore, UserStore } = useAppStore();

  useEffect(() => {
    if (!AuthStore.isAuthenticated) return;

    UserStore.get();
  }, [AuthStore.isAuthenticated, UserStore]);

  return (
    <Container maxWidth="xl">
      <AppBar
        position="static"
        elevation={0}
        sx={{
          backgroundColor: "#fff",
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
            {!AuthStore.isAuthenticated ? (
              <>
                <Button component={RouterLink} to="/register">
                  Sign Up
                </Button>

                <Button component={RouterLink} to="/auth" variant="contained">
                  Log In
                </Button>
              </>
            ) : (
              <Button variant="contained" onClick={() => navigate("/profile")}>
                Profile
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>
    </Container>
  );
});
