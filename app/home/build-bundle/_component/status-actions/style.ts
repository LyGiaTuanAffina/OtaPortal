import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  actions: {
    display: "flex",
    justifyContent: "end",
    gap: "10px",
    padding: "14px 16px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
