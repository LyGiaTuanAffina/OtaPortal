import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  dialog: {
    "& .mui-19y0nqh-MuiPaper-root-MuiDialog-paper": {
      backgroundColor: "white",
      borderRadius: "16px",
      padding: "24px",
      width: "540px",
    },
  },
  title: {
    color: "#202020",
    fontSize: "18px",
    lineHeight: "22px",
    marginBottom: "14px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
