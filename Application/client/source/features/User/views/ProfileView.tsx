import { useAppStore } from "@/shared/hooks/useAppStore";
import { Alert } from "@mui/material";
import { Box } from "@mui/materials";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const ProfileView = observer(() => {
  const { UserStore, UserManager } = useAppStore();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchedUser = UserStore.get();
    if (!fetchedUser) navigate("/");
  }, [UserStore, navigate]);

  const user = UserManager.currentUser;

  if (UserStore.isLoading) {
    return (
      <Alert variant="outlined" severity="info">
        Loading user...
      </Alert>
    );
  }

  if (!user) {
    navigate("/");
  }

  return (
    <>
      <Box></Box>
    </>
  );
});
