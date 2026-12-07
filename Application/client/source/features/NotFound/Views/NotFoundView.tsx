import {
  Button,
  Card,
  CardActions,
  CardContent,
  Container,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export const NotFoundView = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    return navigate("/");
  };
  return (
    <>
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          height: "80vh",
        }}
      >
        <Card variant="elevation" sx={{ borderRadius: "1rem" }}>
          <CardContent>
            <Typography
              gutterBottom
              sx={{ color: "text.secondary", fontSize: 12 }}
            >
              Page not found.
            </Typography>
            <Typography variant="h5" component="div" sx={{ fontSize: 14 }}>
              Page in route not found.
            </Typography>

            <Typography variant="h6" component="div" sx={{ fontSize: 12 }}>
              Please return to home.
            </Typography>

            <CardActions sx={{ flexDirection: "column" }}>
              <Button variant="contained" onClick={handleClick}>
                Home
              </Button>
            </CardActions>
          </CardContent>
        </Card>
      </Container>
    </>
  );
};
