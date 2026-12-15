import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  button: {
    backgroundColor: "#6200C8",
    borderRadius: "8px",
    color: "white",
    fontSize: "14px",
    textTransform: "none",
  },
  secondaryButton: {
    border: "1px solid #CBD2DA",
    backgroundColor: "white",
    color: "#202020",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
