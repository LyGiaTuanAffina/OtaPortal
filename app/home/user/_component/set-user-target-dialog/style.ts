import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  content: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    fontSize: "14px",
    lineHeight: "20px",
    color: "#33383F",
    wordBreak: "break-word",
  },
  footer: {
    display: "flex",
    gap: "10px",
    justifyContent: "end",
    marginTop: "14px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
