import { Autocomplete, Box, TextField } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import style from "./style";

type AppDropdownType<T> = {
  options: T[];
  label?: keyof T;
  optionKey?: keyof T;
  value?: T;
  onChangeValue: (value: T) => void;
  handleChangeKeyword?: (keyword: string) => void;
  title?: string;
  disabled?: boolean;
};

const AppDropdown = <T,>({
  options,
  label,
  value,
  optionKey,
  onChangeValue,
  title,
  handleChangeKeyword,
  disabled = false,
}: AppDropdownType<T>) => {
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    if (!handleChangeKeyword) {
      return;
    }
    const timeoutId = setTimeout(() => {
      handleChangeKeyword?.(keyword);
    }, 500);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [keyword]);

  return (
    <Box>
      {title && <Box sx={style.title}>{title}</Box>}
      <Autocomplete
        disabled={disabled}
        options={options}
        getOptionLabel={(option) => `${label ? option[label] : option}`}
        getOptionKey={(option) => `${optionKey ? option[optionKey] : option}`}
        isOptionEqualToValue={(option, value) => {
          return optionKey
            ? option[optionKey] === value[optionKey]
            : option === label;
        }}
        value={value}
        sx={style.autocomplete}
        onInputChange={(_, newInputValue, reason) => {
          // Không có tìm kiếm thì không cần giữ từ khóa. Nếu vẫn setState, React
          // báo lỗi khi ô bị khóa lúc đang focus vì MUI gọi hàm này lúc render
          if (!handleChangeKeyword || reason === "selectOption") {
            return;
          }
          setKeyword(newInputValue);
        }}
        onChange={(_, value) => {
          if (value != null) {
            onChangeValue(value);
          }
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            sx={{ "& .MuiOutlinedInput-root": { fontSize: "13px" } }}
          />
        )}
      />
    </Box>
  );
};

export default AppDropdown;
