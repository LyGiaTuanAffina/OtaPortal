"use client";
import { createContext, ReactNode, useEffect, useState } from "react";

import { BundleEvent, BundleEventMap, Status } from "@/utils/api/dto/app-event";
import Cookies from "js-cookie";
import { io } from "socket.io-client";
import EventType from "./event-type";
import notifyBuildStatus, { dismissBuildStatus } from "./notify-build-status";

type BuildState = {
  bundleEventMap: BundleEventMap;
  currentStatus: Status | undefined;
};

const INITIAL_STATE: BuildState = {
  bundleEventMap: {},
  currentStatus: undefined,
};

export const SocketContext = createContext<BuildState>(INITIAL_STATE);

const SocketProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<BuildState>(INITIAL_STATE);

  useEffect(() => {
    const token = Cookies.get("token");
    const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL, {
      extraHeaders: {
        Authorization: `Bearer ${token}`,
      },
      reconnectionAttempts: 5,
    });

    // Mỗi trạng thái có thể gửi nhiều dòng log, chỉ thông báo ở dòng đầu
    let lastStatus: Status | undefined;

    // Backend luôn để trạng thái mới nhất ở cuối
    socket.on(EventType.CURRENT_STATUS, (bundleEventMap: BundleEventMap) => {
      const statuses = Object.keys(bundleEventMap) as Status[];
      lastStatus = statuses[statuses.length - 1];
      setState({
        bundleEventMap,
        currentStatus: lastStatus,
      });
    });

    socket.on(EventType.NEW_STATUS, (bundleEvent: BundleEvent) => {
      const { status } = bundleEvent;
      if (status !== lastStatus) {
        lastStatus = status;
        notifyBuildStatus(bundleEvent);
      }
      if (status === Status.AVAILABLE) {
        // Đã về từ đầu nên bỏ log của lần trước
        setState({
          bundleEventMap: { [status]: [bundleEvent] },
          currentStatus: status,
        });
        return;
      }
      setState((prev) => {
        // Bỏ ra rồi thêm lại để trạng thái mới nhất nằm cuối, giống backend
        const { [status]: events = [], ...others } = prev.bundleEventMap;
        return {
          bundleEventMap: { ...others, [status]: [...events, bundleEvent] },
          currentStatus: status,
        };
      });
    });

    socket.on(EventType.RESET_STATUS, () => {
      lastStatus = Status.AVAILABLE;
      dismissBuildStatus();
      setState({ bundleEventMap: {}, currentStatus: Status.AVAILABLE });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <SocketContext.Provider value={state}>{children}</SocketContext.Provider>
  );
};

export default SocketProvider;
