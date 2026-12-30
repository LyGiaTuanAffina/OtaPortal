import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  page: {
    display: "flex",
    flexDirection: "column",
    alignItems: "start",
    gap: "10px",
  },

  searchBarContainer: {
    display: "flex",
    width: "100%",
    justifyContent: "space-between",
  },

  actions: {
    display: "flex",
    gap: "10px",
  },

  appPicker: {
    width: "250px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
