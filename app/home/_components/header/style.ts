import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  header: {
    padding: "16px 28px",
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
    borderBottom: "1px solid #DDE2E8",
  },
  title: {
    fontSize: "22px",
    fontWeight: 700,
    lineHeight: "27px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
