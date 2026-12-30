import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  pageContainer: {
    display: "flex",
    height: "100%",
    justifyContent: "start",
    overflow: "hidden",
  },
  page: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    // Cho phép co lại nhỏ hơn nội dung, nếu không nội dung rộng sẽ đẩy cả view
    minWidth: 0,
  },
  menuContainer: {
    width: "250px",
    backgroundColor: "black",
    height: "100%",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  avatarContainer: {
    width: "100%",
    display: "flex",
    gap: "10px",
  },
  avatar: {
    width: "34px",
    height: "34px",
    fontSize: 18,
    borderRadius: "10px",
    backgroundColor: "#8203FF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontWeight: 700,
  },
  avatarTitleContainer: {
    display: "flex",
    flexDirection: "column",
  },
  avatarTitle: {
    fontSize: "16px",
    color: "white",
    lineHeight: "19px",
  },
  avatarSubTile: {
    fontSize: "12px",
    color: "#B9BEC6",
    lineHeight: "14px",
  },
  mainPage: {
    padding: "24px 28px",
    flex: 1,
    minHeight: 0,
    overflow: "auto",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
