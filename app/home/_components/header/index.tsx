"use client";

import { Box } from "@mui/material";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import style from "./style";

const Header = () => {
  const path = usePathname();
  const title = useMemo(() => {
    switch (path) {
      case "/home/app":
        return "Ứng dụng";
      case "/home/build-bundle":
        return "Build bundle"
    }
  }, [path]);
  return (
    <Box sx={style.header}>
      <Box sx={style.title}>{title}</Box>
    </Box>
  );
};

export default Header;
