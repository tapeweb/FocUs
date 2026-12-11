import { SideBar } from "@/shared/components/SideBar";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

export const FullLayout = () => {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "background.default",
      }}
    >
      <SideBar />

      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          p: 4,
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};
