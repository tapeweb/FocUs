import { useState, type SubmitEvent } from "react";
import { observer } from "mobx-react-lite";
import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { useAppStore } from "@/shared/hooks/useAppStore";
import { Logotype } from "@/shared/components/Logotype";
import { SendHorizontal, House } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const RegisterView = observer(() => {
  const navigate = useNavigate();

  const { AuthStore } = useAppStore();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    await AuthStore.signup({ username, email, password });

    navigate("/");
  };

  const handleRoute = (path: string) => {
    navigate(path);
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
        component="form"
        onSubmit={handleSubmit}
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
            placeholder="Example: TestUser"
            type="text"
            size="small"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />

          <TextField
            label="Email"
            placeholder="Example: test@example.com"
            type="email"
            size="small"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <TextField
            label="Password"
            placeholder="Example: SuperSecretPassword123"
            type="password"
            size="small"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </Box>

        <Box>
          <Typography
            variant="h6"
            color="textSecondary"
            sx={{
              display: "flex",
              alignItems: "center",
              textAlign: "center",
              fontSize: 12,
              mt: 1,
            }}
          >
            You already have an account?
            <Button
              variant="text"
              size="small"
              color="inherit"
              sx={{ fontSize: 11, textTransform: "capitalize" }}
              onClick={() => handleRoute("/auth")}
            >
              Login now
            </Button>
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "row", gap: 1, mt: 2 }}>
            <Button
              type="submit"
              variant="contained"
              sx={{ display: "flex", gap: 1 }}
            >
              Register
              <SendHorizontal />
            </Button>

            <Button
              variant="outlined"
              sx={{ display: "flex", gap: 1 }}
              onClick={() => handleRoute("/")}
            >
              Home
              <House />
            </Button>
          </Box>
        </Box>
      </Box>
    </Container>
  );
});
