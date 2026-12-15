import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  page: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "end",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
