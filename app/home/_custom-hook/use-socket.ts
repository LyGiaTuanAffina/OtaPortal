import { useContext } from "react";
import { SocketContext } from "../_components/socket-provider";

const useSocket = () => {
  return useContext(SocketContext);
};

export default useSocket;
