import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  menuItem: {
    backgroundColor: "transparent",
    padding: "10px 12px",
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    textTransform: "none",
    alignItems: "start",
    ":hover": {
      backgroundColor: "#333333",
    },
    width: "100%",
    borderRadius: "10px",
  },
  activeMenuItem: {
    backgroundColor: "#6200C8",
    ":hover": {
      backgroundColor: "#6200C8",
    },
  },
  menuItemTitle: {
    fontSize: "14px",
    color: "#E7D6FF",
    lineHeight: "17px",
  },
  menuItemSubTitle: {
    fontSize: "11px",
    color: "#E7D6FF",
    textAlign: "start",
    lineHeight: "13px",
  },
  menu: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
