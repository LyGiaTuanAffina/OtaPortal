import useSocket from "@/app/home/_custom-hook/use-socket";
import { Box } from "@mui/material";
import style from "./style";
import { isFailStatus, Status } from "@/utils/api/dto/app-event";
import StatusActions from "../status-actions";
import LogItem from "./_components/log-item";
import STATUS_DESCRIPTION from "./status-description";

const BuildBundleLog = () => {
  const { bundleEventMap } = useSocket();

  return (
    <Box sx={style.log}>
      {Object.keys(bundleEventMap).map((key) => {
        const _key = key as keyof typeof Status;
        const consoleLogs = bundleEventMap[_key]
          ? bundleEventMap[_key].map((item) => {
              return item.message;
            })
          : [];
        return (
          <LogItem
            key={_key}
            title={_key}
            subTitle={STATUS_DESCRIPTION[Status[_key]]}
            consoleLogs={consoleLogs}
            isError={isFailStatus(Status[_key])}
          />
        );
      })}
      <StatusActions />
    </Box>
  );
};

export default BuildBundleLog;
