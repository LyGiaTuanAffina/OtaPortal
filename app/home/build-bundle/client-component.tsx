"use client";

import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import useSocket from "../_custom-hook/use-socket";
import BuildBundleLog from "./_component/build-bundle-log";
import BuildBundleForm from "./_component/bulid-bundle-form";

const ClientComponent = () => {
  const [showForm, setShowForm] = useState(true);
  const { bundleEventMap } = useSocket();

  useEffect(() => {
    if (
      Object.values(bundleEventMap).length === 1 &&
      bundleEventMap.AVAILABLE
    ) {
      setShowForm(true);
    } else {
      setShowForm(false);
    }
  }, [bundleEventMap]);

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
