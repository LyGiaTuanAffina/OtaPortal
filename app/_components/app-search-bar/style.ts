import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  searchBar: {
    display: "flex",
    gap: "10px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
