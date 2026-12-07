import { Logotype } from "../../../shared/Components/Logotype/Logotype";
import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { LuArrowUp, LuSendHorizontal } from "react-icons/lu";
import { AuthStore } from "../Stores/AuthStore";
import { observer } from "mobx-react-lite";
import { useState } from "react";
import type { ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { TokenManager } from "../../../shared/Services/API/TokenManager";

export const AuthView = observer(() => {
  const [AuthStoreExample] = useState(() => new AuthStore());
  const [TokenManagerExample] = useState(() => new TokenManager());

  const navigate = useNavigate();

  const HandleLogin = async () => {
    try {
      const ResponseData = await AuthStoreExample.LogInUser();

      if (!ResponseData) return;

      TokenManagerExample.Set(ResponseData);

      navigate("/");
    } catch (Error) {
      console.error(Error);
    }
  };

  const HandleRoute = () => {
    navigate("/register");
  };

  const HandleChangeUsername = (event: ChangeEvent<HTMLInputElement>) => {
    AuthStoreExample.ChangeData("Username", event.target.value);
  };

  const HandleChangePassword = (event: ChangeEvent<HTMLInputElement>) => {
    AuthStoreExample.ChangeData("Password", event.target.value);
  };

  return (
    <Container
      maxWidth="lg"
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "80vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 3,
          border: "0.1rem solid #ddd",
          borderRadius: "1rem",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            pb: 1,
          }}
        >
          <Logotype />

          <Typography variant="h5" component="div" sx={{ fontWeight: 600 }}>
            Log In
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <TextField
            label="Username"
            variant="outlined"
            placeholder="Example: TestUser"
            type="text"
            size="small"
            value={AuthStoreExample.Username}
            onChange={HandleChangeUsername}
          />

          <TextField
            label="Password"
            variant="outlined"
            placeholder="Example: SuperSecretPassword123"
            type="password"
            size="small"
            value={AuthStoreExample.Password}
            onChange={HandleChangePassword}
          />
        </Box>

        <Box>
          <Typography
            variant="h6"
            color="textSecondary"
            sx={{ textAlign: "center", fontSize: 11, mt: 1 }}
          >
            You don't have an account? Register now.
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "row", gap: 1, mt: 2 }}>
            <Button
              variant="contained"
              sx={{ display: "flex", gap: 1 }}
              onClick={HandleLogin}
            >
              Log In
              <LuSendHorizontal />
            </Button>

            <Button
              variant="outlined"
              sx={{ display: "flex", gap: 1 }}
              onClick={HandleRoute}
            >
              Register
              <LuArrowUp />
            </Button>
          </Box>
        </Box>
      </Box>
    </Container>
  );
});
