import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const COLUMNS = "1fr 1fr 80px";

const style = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    marginTop: "20px",
    padding: "16px",
    borderRadius: "14px",
    border: "1px solid #DDE2E8",
    backgroundColor: "white",
  },
  title: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#33383F",
  },
  dropZone: {
    position: "relative",
    padding: "18px",
    borderRadius: "8px",
    border: "1px dashed #B9C0CA",
    textAlign: "center",
    fontSize: "13px",
    color: "#33383F",
    cursor: "pointer",
    "&:hover, &:focus-within": {
      borderColor: "#8203ff",
    },
  },
  activeDropZone: {
    borderColor: "#8203ff",
    backgroundColor: "#F7F0FF",
  },
  fileInput: {
    position: "absolute",
    inset: 0,
    width: "100%",
    opacity: 0,
    cursor: "pointer",
  },
  table: {
    maxHeight: "320px",
    overflowY: "auto",
    // Chừa chỗ cho viền focus của input không bị cắt
    padding: "0 4px 4px",
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 2,
    display: "grid",
    gridTemplateColumns: COLUMNS,
    gap: "10px",
    paddingBottom: "8px",
    fontSize: "13px",
    fontWeight: 500,
    color: "#33383F",
    backgroundColor: "white",
  },
  rows: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  row: {
    display: "grid",
    gridTemplateColumns: COLUMNS,
    gap: "10px",
    alignItems: "start",
    // Không bị tiêu đề che khi cuộn tới
    scrollMarginTop: "32px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
