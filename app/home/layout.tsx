import { Box } from "@mui/material";
import { Toaster } from "sonner";
import style from "./style";
import Menu from "./_components/menu";
import Header from "./_components/header";
import SocketProvider from "./_components/socket-provider";

export default function HomeLayout({ children }: LayoutProps<"/home">) {
  return (
    <SocketProvider>
      <Box sx={style.pageContainer}>
        <Box>
          <Box sx={style.menuContainer}>
            <Box sx={style.avatarContainer}>
              <Box sx={style.avatar}>A</Box>
              <Box sx={style.avatarTitleContainer}>
                <Box sx={style.avatarTitle}>Affina Portal</Box>
                <Box sx={style.avatarSubTile}>OTA · cập nhật app</Box>
              </Box>
            </Box>
            <Box>
              <Menu />
            </Box>
          </Box>
        </Box>
        <Box sx={style.page}>
          <Header />
          <Box sx={style.mainPage}>{children}</Box>
        </Box>
      </Box>
      <Toaster position="top-right" richColors closeButton />
    </SocketProvider>
  );
}
