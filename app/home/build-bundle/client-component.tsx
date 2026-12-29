"use client";

import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import useSocket from "../_custom-hook/use-socket";
import BuildBundleLog from "./_component/build-bundle-log";
import BuildBundleForm from "./_component/bulid-bundle-form";
import { Status } from "@/utils/api/dto/app-event";

const ClientComponent = () => {
  const [showForm, setShowForm] = useState(false);
  const { currentStatus } = useSocket();

  useEffect(() => {
    setShowForm(currentStatus === Status.AVAILABLE);
  }, [currentStatus]);

  return (
    <>
      <Box sx={{ display: showForm ? "block" : "none" }}>
        <BuildBundleForm />
      </Box>
      <Box sx={{ display: !showForm ? "block" : "none" }}>
        <BuildBundleLog />
      </Box>
    </>
  );
};

export default ClientComponent;
