import { Logotype } from "../../../shared/Components/Logotype/Logotype";
import { Container, Box, Typography, TextField, Button } from "@mui/material";
import { useState, type ChangeEvent } from "react";
import { LuSendHorizontal, LuArrowUp } from "react-icons/lu";
import { RegisterStore } from "../Stores/RegisterStore";
import { useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { TokenManager } from "../../../shared/Services/API/TokenManager";

export const RegisterView = observer(() => {
  const [RegisterStoreExample] = useState(() => new RegisterStore());
  const [TokenManagerExample] = useState(() => new TokenManager());

  const navigate = useNavigate();

  const HandleRegister = async () => {
    try {
      const ResponseData = await RegisterStoreExample.SignUpUser();

      if (!ResponseData) return;

      TokenManagerExample.Set(ResponseData);

      navigate("/");
    } catch (Error) {
      console.error(Error);
    }
  };

  const HandleRoute = async () => {
    navigate("/auth");
  };

  const HandleChangeUsername = (event: ChangeEvent<HTMLInputElement>) => {
    RegisterStoreExample.ChangeData("Username", event.target.value);
  };

  const HandleChangeEmail = (event: ChangeEvent<HTMLInputElement>) => {
    RegisterStoreExample.ChangeData("Email", event.target.value);
  };

  const HandleChangePassword = (event: ChangeEvent<HTMLInputElement>) => {
    RegisterStoreExample.ChangeData("Password", event.target.value);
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
            Register
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <TextField
            label="Username"
            variant="outlined"
            placeholder="Example: TestUser"
            type="text"
            size="small"
            value={RegisterStoreExample.Username}
            onChange={HandleChangeUsername}
          />

          <TextField
            label="Email"
            variant="outlined"
            placeholder="Example: TestUser"
            type="text"
            size="small"
            value={RegisterStoreExample.Email}
            onChange={HandleChangeEmail}
          />

          <TextField
            label="Password"
            variant="outlined"
            placeholder="Example: SuperSecretPassword123"
            type="password"
            size="small"
            value={RegisterStoreExample.Password}
            onChange={HandleChangePassword}
          />
        </Box>

        <Box>
          <Typography
            variant="h6"
            color="textSecondary"
            sx={{ textAlign: "center", fontSize: 11, mt: 1 }}
          >
            You have already account? Log In.
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "row", gap: 1, mt: 2 }}>
            <Button
              variant="contained"
              sx={{ display: "flex", gap: 1 }}
              onClick={HandleRegister}
            >
              Register
              <LuSendHorizontal />
            </Button>

            <Button
              variant="outlined"
              sx={{ display: "flex", gap: 1 }}
              onClick={HandleRoute}
            >
              Login
              <LuArrowUp />
            </Button>
          </Box>
        </Box>
      </Box>
    </Container>
  );
});
