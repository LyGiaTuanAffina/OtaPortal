import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Box, Button } from "@mui/material";
import style from "./style";
import { useState } from "react";

type LogItemType = {
  title: string;
  subTitle: string;
  consoleLogs: string[];
  isError?: boolean;
};
const LogItem = ({
  title,
  subTitle,
  consoleLogs,
  isError = false,
}: LogItemType) => {
  // Bước lỗi thì mở sẵn để thấy ngay nguyên nhân
  const [open, setOpen] = useState(isError);
  return (
    <Button
      sx={style.logItem}
      onClick={() => {
        setOpen(!open);
      }}
    >
      <Box sx={style.header}>
        <Box>
          <Box sx={[style.title, isError && style.errorTitle]}>{title}</Box>
          <Box sx={style.subTitle}>{subTitle}</Box>
        </Box>
        <ExpandMoreIcon sx={[style.icon, open && style.activeIcon]} />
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
