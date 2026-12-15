"use client";

import { Box } from "@mui/material";
import style from "./style";
import AppInput from "../app-input";
import { ChangeEvent, useState } from "react";
import AppButton from "../app-button";

type AppSearchBarType = {
  inputs: {
    label: string;
    key: string;
  }[];
  handleCLick: (data: Record<string, string>) => void;
};

const AppSearchBar = ({ inputs, handleCLick }: AppSearchBarType) => {
  const [value, setValue] = useState<Record<string, string>>({});
  return (
    <Box sx={style.searchBar}>
      {inputs.map((input, key) => {
        return (
          <AppInput
            key={key}
            placeholder={input.label}
            onChange={(e) => {
              setValue({ ...value, [input.key]: e.target.value });
            }}
          />
        );
      })}
      <AppButton
        label={"Tìm kiếm"}
        onClick={() => {
          handleCLick(value);
        }}
      />
    </Box>
  );
};

export default AppSearchBar;
