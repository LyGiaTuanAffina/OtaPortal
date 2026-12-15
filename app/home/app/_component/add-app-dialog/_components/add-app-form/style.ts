import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  fieldContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  footer: {
    display: "flex",
    gap: "10px",
    justifyContent: "end",
    marginTop: "14px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
