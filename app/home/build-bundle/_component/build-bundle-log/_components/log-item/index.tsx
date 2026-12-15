import { Box, Button } from "@mui/material";
import style from "./style";
import { useState } from "react";

type LogItemType = {
  title: string;
  subTitle: string;
  consoleLogs: string[];
};
const LogItem = ({ title, subTitle, consoleLogs }: LogItemType) => {
  const [open, setOpen] = useState(false);
  return (
    <Button
      sx={style.logItem}
      onClick={() => {
        setOpen(!open);
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box>
          <Box sx={style.title}>{title}</Box>
          <Box sx={style.subTitle}>{subTitle}</Box>
        </Box>
        <Box>xuống</Box>
      </Box>

      <Box sx={[style.consoleContainer, open && style.activeConsoleContainer]}>
        <Box sx={style.console}>
          {consoleLogs.map((consoleLog, index) => (
            <Box key={index}>
              {consoleLog.split(/\r\n|\r|\n/).map((subConsoleLog, subIndex) => (
                <Box key={`${index}-${subIndex}`}>{subConsoleLog}</Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    </Button>
  );
};

export default LogItem;
