import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  tableContainer: {
    borderRadius: "14px",
    border: "1px solid #DDE2E8",
    overflow: "hidden",
    width: "100%",
  },
  tableHeaderCell: {
    padding: "12px 16px",
    color: "#4A4F57",
    fontSize: "12px",
    textTransform: "uppercase",
    fontWeight: 700,
    backgroundColor: "#F4F7FA",
  },
  tableCell: {
    padding: "12px 16px",
  },
  tableFooter: {
    padding: "12px 16px",
    position: "relative",
  },
  title: {
    color: "#5B6068",
    fontSize: "13px",
    lineHeight: "15px",
  },
  buttonsContainer: {
    display: "flex",
    gap: "6px",
    width: "100%",
    justifyContent: "center",
  },
  quanityOptions: {
    display: "flex",
    justifyContent: "end",
    gap: 2,
    alignItems: "center",
    width: "200px",
  },
  relativeContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
