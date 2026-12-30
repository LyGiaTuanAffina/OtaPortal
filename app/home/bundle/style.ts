import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

// Nút và nhãn cùng độ rộng để các dòng thẳng cột với nhau
export const ACTION_WIDTH = "90px";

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
    gap: "10px",
  },

  filters: {
    display: "flex",
    gap: "10px",
  },

  filter: {
    width: "220px",
  },

  targetLabel: {
    width: ACTION_WIDTH,
    textAlign: "center",
    fontSize: "14px",
    color: "#6200C8",
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
