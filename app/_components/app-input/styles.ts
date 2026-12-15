import { Theme } from "@emotion/react";
import { SxProps } from "@mui/material";

const style = {
  input: {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      lineHeight: "17px !important",
      fontSize: "14px",
      "& .mui-18p5xg2-MuiNotchedOutlined-root-MuiOutlinedInput-notchedOutline":
        {
          border: "1px solid #B9C0CA !important",
        },
      "& .mui-1wz0zhe-MuiInputBase-input-MuiOutlinedInput-input": {
        padding: "9px 12px",
      },
      "&.mui-xrmkj5-MuiInputBase-root-MuiOutlinedInput-root": {
        padding: "9px 12px",
      },
      "&.Mui-focused": {
        boxShadow: "0 0 0px 2px white,0 0 0px 4px #8203ff",
        "& .MuiOutlinedInput-notchedOutline": {
          border: "1px solid #B9C0CA !important",
        },
      },
    },
    "& .mui-er619e-MuiFormHelperText-root": {
      marginTop: "7px",
      marginLeft: "0px",
    },
    width: "100%",
  },
  label: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#33383F",
    marginBottom: "6px",
  },
} satisfies Record<string, SxProps<Theme>>;

export default style;
