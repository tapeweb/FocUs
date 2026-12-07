import { Container } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useAppStore } from "@/shared/Hooks/useAppStore";
import { Header } from "./Header/Header";

export const FullLayout = () => {
  const { UserStore } = useAppStore();

  useEffect(() => {
    UserStore.getUser();
  }, [UserStore]);

  return (
    <>
      <Header />
      <Container>
        <Outlet />
      </Container>
    </>
  );
};
