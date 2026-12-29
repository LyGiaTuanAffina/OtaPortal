"use client";
import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { BundleEvent, BundleEventMap, Status } from "@/utils/api/dto/app-event";
import Cookies from "js-cookie";
import { io, Socket } from "socket.io-client";
import EventType from "./event-type";

export const SocketContext = createContext<{
  bundleEventMap: BundleEventMap;
  currentStatus: Status | undefined;
}>({
  bundleEventMap: {},
  currentStatus: undefined,
});

const SocketProvider = ({ children }: { children: ReactNode }) => {
  const [bundleEventMap, setBundleEventMap] = useState<BundleEventMap>({});
  const currentStatus = useRef<Status>(undefined);
  const connection = useRef<Socket>(undefined);

  const addCurrentEventListener = useRef((_bundleEventMap: BundleEventMap) => {
    const statuses = Object.keys(_bundleEventMap) as Status[];
    currentStatus.current = statuses[statuses.length - 1];
    setBundleEventMap(_bundleEventMap);
  });

  const connectSocket = useRef(() => {
    const token = Cookies.get("token");
    connection.current = io(process.env.NEXT_PUBLIC_SOCKET_URL, {
      extraHeaders: {
        Authorization: `Bearer ${token}`,
      },
      reconnectionAttempts: 5,
    });

    connection.current.on(
      EventType.CURRENT_STATUS,
      addCurrentEventListener.current,
    );
  });

  const addNewStatusListener = useCallback(
    (bundleEvent: BundleEvent) => {
      const _key = bundleEvent.status;
      let bundleEvents = bundleEventMap[_key];
      if (!bundleEvents) {
        bundleEvents = [];
      }
      bundleEvents = [...bundleEvents, bundleEvent];
      bundleEventMap[_key] = bundleEvents;
      currentStatus.current = bundleEvent.status;
      setBundleEventMap({ ...bundleEventMap });
    },
    [bundleEventMap],
  );

  const disconnectSocket = useRef(() => {
    connection.current?.off(
      EventType.CURRENT_STATUS,
      addCurrentEventListener.current,
    );
    connection.current?.disconnect();
  });

  useEffect(() => {
    connection.current?.on(EventType.NEW_STATUS, addNewStatusListener);

    return () => {
      connection.current?.off(EventType.NEW_STATUS, addNewStatusListener);
    };
  }, [addNewStatusListener]);

  useEffect(() => {
    connectSocket.current();
    return () => {
      disconnectSocket.current();
    };
  }, [connectSocket]);

  return (
    <SocketContext.Provider
      value={{
        bundleEventMap: bundleEventMap,
        currentStatus: currentStatus.current,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export default SocketProvider;
