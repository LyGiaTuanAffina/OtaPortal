import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const CONSOLE_HEIGHT = 300;
const CONSOLE_MARGIN = 14;

const style = {
  logItem: {
    padding: "11px 16px",
    borderBottom: "1px solid #EDF0F4",
    width: "100%",
    display: "block",
    textAlign: "start",
    textTransform: "none",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  icon: {
    color: "#5B6068",
    transition: "transform 0.2s",
  },
  activeIcon: {
    transform: "rotate(180deg)",
  },
  title: {
    fontFamily: "ui-monospace, Menlo, Consolas, monospace",
    lineHeight: "15px",
    color: "black",
  },
  errorTitle: {
    color: "#D32F2F",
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
    transition: "height 0.25s ease",
  },
  activeConsoleContainer: {
    // Phải là số cố định thì height mới có animation
    height: `${CONSOLE_HEIGHT + CONSOLE_MARGIN * 2}px`,
  },
  console: {
    margin: `${CONSOLE_MARGIN}px 16px ${CONSOLE_MARGIN}px 54px`,
    padding: "14px",
    backgroundColor: "black",
    color: "white",
    fontFamily: "ui-monospace,Menlo,Consolas,monospace",
    borderRadius: "10px",
    height: `${CONSOLE_HEIGHT}px`,
    display: "flex",
    flexDirection: "column",
    overflow: "auto",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
