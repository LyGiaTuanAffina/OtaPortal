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
      case "/home/native-version":
        return "Native version";
      case "/home/build-bundle":
        return "Build bundle";
      case "/home/bundle":
        return "Danh sách bundle";
      case "/home/user":
        return "Danh sách user";
      case "/home/error-report":
        return "Danh sách lỗi";
    }
  }, [path]);
  return (
    <Box sx={style.header}>
      <Box sx={style.title}>{title}</Box>
    </Box>
  );
};

export default Header;
