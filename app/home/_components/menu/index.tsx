"use client";

import { Box, Button } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useMemo, useRef } from "react";
import style from "./style";

type MenuItemType = {
  title: string;
  subTitle: string;
  path: string;
};

const MenuItem = ({ title, subTitle, path }: MenuItemType) => {
  const currentPath = usePathname();
  const router = useRouter();
  const onClick = useCallback(() => {
    router.push(path);
  }, [path]);
  return (
    <Button
      sx={[style.menuItem, path === currentPath && style.activeMenuItem]}
      onClick={onClick}
    >
      <Box sx={style.menuItemTitle}>{title}</Box>
      <Box sx={style.menuItemSubTitle}>{subTitle}</Box>
    </Button>
  );
};

const Menu = () => {
  const menuItems = useRef([
    {
      title: "Build bundle",
      subTitle: "Build bundle",
      path: "/home/build-bundle",
    },
    {
      title: "Ứng dụng",
      subTitle: "App",
      path: "/home/app",
    },
    {
      title: "Native version",
      subTitle: "Native version",
      path: "/home/native-version",
    },
    {
      title: "Danh sách bundle",
      subTitle: "Bundle",
      path: "/home/bundle",
    },
    {
      title: "Danh sách user",
      subTitle: "User",
      path: "/home/user",
    },
    {
      title: "Danh sách lỗi",
      subTitle: "Error report",
      path: "/home/error-report",
    },
  ]);
  return (
    <Box sx={style.menu}>
      {menuItems.current.map((menuItem, index) => {
        return <MenuItem key={index} {...menuItem} />;
      })}
    </Box>
  );
};

export default Menu;
