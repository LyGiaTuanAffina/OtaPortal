import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  logItem: {
    padding: "11px 16px",
    borderBottom: "1px solid #EDF0F4",
    width: "100%",
    display: "block",
    textAlign: "start",
    textTransform: "none",
  },
  title: {
    fontFamily: "ui-monospace, Menlo, Consolas, monospace",
    lineHeight: "15px",
    color: "black",
  },
  subTitle: {
    marginTop: "2px",
    fontSize: "12.5px",
    color: "#5B6068",
    lineHeight: "15px",
  },
  consoleContainer: {
    display: "block",
    overflow: "hidden",
    boxSizing: "border-box",
    height: "0px",
  },
  activeConsoleContainer: {
    height: "auto",
  },
  console: {
    margin: "14px 16px 14px 54px",
    padding: "14px",
    backgroundColor: "black",
    color: "white",
    fontFamily: "ui-monospace,Menlo,Consolas,monospace",
    borderRadius: "10px",
    maxHeight: "300px",
    display: "flex",
    flexDirection: "column",
    width: "900px",
    overflow: "auto",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
