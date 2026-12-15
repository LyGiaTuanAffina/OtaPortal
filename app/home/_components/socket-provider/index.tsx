"use client";
import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { BundleEventMap, Status } from "@/utils/api/dto/app-event";
import Cookies from "js-cookie";
import { io, Socket } from "socket.io-client";

export const SocketContext = createContext<{
  bundleEventMap: BundleEventMap;
}>({
  bundleEventMap: {},
});

const SocketProvider = ({ children }: { children: ReactNode }) => {
  const connection = useRef<Socket>(undefined);

  const [bundleEventMap, setBundleEventMap] = useState<BundleEventMap>({});

  const connectSocket = useCallback(async () => {
    setTimeout(() => {
      const token = Cookies.get("token");
      connection.current = io(process.env.NEXT_PUBLIC_SOCKET_URL, {
        extraHeaders: {
          Authorization: `Bearer ${token}`,
        },
        reconnectionAttempts: 5,
      });

      connection.current?.on(
        "BUNDLE_STATUS",
        (_bundleEventMap: BundleEventMap) => {
          if (Object.values(_bundleEventMap).length !== 1) {
            setBundleEventMap(_bundleEventMap);
          } else {
            Object.keys(_bundleEventMap).forEach((key) => {
              const _key = key as keyof typeof Status;
              let bundleEvents = bundleEventMap[_key];
              if (!bundleEvents) {
                bundleEvents = [];
              }

              bundleEvents = [
                ...bundleEvents,
                ...(_bundleEventMap[_key] ?? []),
              ];

              bundleEventMap[_key] = bundleEvents;
            });
            setBundleEventMap({ ...bundleEventMap });
          }
        },
      );
    });
  }, []);

  const disconnectSocket = () => {
    // connection.current?.disconnect();
  };

  useEffect(() => {
    connectSocket();
    return () => {
      disconnectSocket();
    };
  }, [connectSocket]);

  return (
    <SocketContext.Provider value={{ bundleEventMap: bundleEventMap }}>
      {children}
    </SocketContext.Provider>
  );
};

export default SocketProvider;
