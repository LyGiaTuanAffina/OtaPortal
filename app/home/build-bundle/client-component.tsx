"use client";

import { Status } from "@/utils/api/dto/app-event";
import { Box } from "@mui/material";
import useSocket from "../_custom-hook/use-socket";
import BuildBundleLog from "./_component/build-bundle-log";
import BuildBundleForm from "./_component/bulid-bundle-form";
import EnvForm from "./_component/env-form";

const ClientComponent = () => {
  const { currentStatus } = useSocket();
  const showForm = currentStatus === Status.AVAILABLE;

  return (
    <>
      <Box sx={{ display: showForm ? "block" : "none" }}>
        <BuildBundleForm />
      </Box>
      <Box sx={{ display: !showForm ? "block" : "none" }}>
        <BuildBundleLog />
      </Box>
      {currentStatus === Status.INSTALL_SUCCESS && <EnvForm />}
    </>
  );
};

export default ClientComponent;
