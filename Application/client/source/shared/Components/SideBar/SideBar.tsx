import {
  Box,
  Button,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import { observer } from "mobx-react-lite";
import { NavLink } from "react-router-dom";
import {
  Archive,
  CircleUserRound,
  ClipboardCheck,
  LogIn,
  UserPlus,
} from "lucide-react";
import { useEffect } from "react";

import { Logotype } from "@/shared/components/Logotype";
import { useAppStore } from "@/shared/hooks/useAppStore";

export const SideBar = observer(() => {
  const { AuthStore, UserStore, UserManager } = useAppStore();

  useEffect(() => {
    if (AuthStore.isAuthenticated) {
      UserStore.get();
    }
  }, [AuthStore.isAuthenticated, UserStore]);

  const user = UserManager.currentUser;

  const navigationItems = [
    {
      label: "Active",
      path: "/active",
      icon: ClipboardCheck,
    },
    {
      label: "Archive",
      path: "/archive",
      icon: Archive,
    },
  ];

  const navigationMainItems = [
    {
      label: "Profile",
      path: "/profile",
      icon: CircleUserRound,
    },
  ];

  return (
    <Box
      component="aside"
      sx={{
        display: "flex",
        flexDirection: "column",
        width: 240,
        px: 2,
        py: 2,
        borderRight: "0.15rem solid #141D32",
        boxShadow: "0 0 1.5rem #141D32",
      }}
    >
      <Box sx={{ pt: 2, pb: 6 }}>
        <Logotype />
      </Box>

      {AuthStore.isAuthenticated ? (
        UserStore.isLoading ? (
          <Typography color="#AAB4C8" sx={{ px: 2 }}>
            Loading user...
          </Typography>
        ) : user ? (
          <List
            disablePadding
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 0.1,
            }}
          >
            <List
              sx={{
                pb: 2,
                borderBottom: "0.1rem solid #ccc",
              }}
            >
              {navigationItems.map(({ label, path, icon: Icon }) => (
                <ListItemButton key={path} component={NavLink} to={path}>
                  <ListItemIcon sx={{ color: "inherit" }}>
                    <Icon size={18} />
                  </ListItemIcon>

                  <ListItemText primary={label} />
                </ListItemButton>
              ))}
            </List>
            <List>
              {navigationMainItems.map(({ label, path, icon: Icon }) => (
                <ListItemButton key={path} component={NavLink} to={path}>
                  <ListItemIcon sx={{ color: "inherit" }}>
                    <Icon size={18} />
                  </ListItemIcon>
                  <ListItemText primary={label} />
                </ListItemButton>
              ))}
            </List>
          </List>
        ) : (
          <Typography color="#AAB4C8" sx={{ px: 2 }}>
            Unable to load user.
          </Typography>
        )
      ) : (
        <Box>
          <Button
            component={NavLink}
            to="/register"
            variant="contained"
            endIcon={<UserPlus size={18} />}
            fullWidth
          >
            Sign Up
          </Button>

          <Button
            component={NavLink}
            to="/auth"
            variant="outlined"
            fullWidth
            endIcon={<LogIn size={18} />}
          >
            Log In
          </Button>
        </Box>
      )}
    </Box>
  );
});
