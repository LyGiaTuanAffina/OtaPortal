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
  message: {
    maxHeight: "360px",
    overflow: "auto",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #DDE2E8",
    backgroundColor: "#F4F7FA",
    fontFamily: "monospace",
    fontSize: "12px",
    lineHeight: "18px",
    whiteSpace: "pre-wrap",
  },
  footer: {
    display: "flex",
    justifyContent: "end",
    marginTop: "14px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
