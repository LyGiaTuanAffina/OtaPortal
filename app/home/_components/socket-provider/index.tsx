"use client";
import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { BundleEvent, BundleEventMap } from "@/utils/api/dto/app-event";
import Cookies from "js-cookie";
import { io, Socket } from "socket.io-client";
import EventType from "./event-type";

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

      connection.current?.on(EventType.CURRENT_STATUS, setBundleEventMap);

      connection.current?.on(
        EventType.NEW_STATUS,
        (bundleEvent: BundleEvent) => {
          const _key = bundleEvent.status;
          let bundleEvents = bundleEventMap[_key];
          if (!bundleEvents) {
            bundleEvents = [];
          }
          bundleEvents = [...bundleEvents, bundleEvent];
          bundleEventMap[_key] = bundleEvents;
          setBundleEventMap({ ...bundleEventMap });
        }
      );

      connection.current?.on(EventType.RESET_STATUS, () => {});
    });
  }, [bundleEventMap, setBundleEventMap]);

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
