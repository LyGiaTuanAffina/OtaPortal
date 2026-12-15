'use client'
import { createContext, ReactNode, useContext, useState } from "react";

type UserDataType = {
  token: string;
  username: string;
};

type userContextType = {
  userData: UserDataType;
  setUserData: (userData: UserDataType) => void;
};

const userContextData: userContextType = {
  userData: { token: "", username: "" },
  setUserData: () => {},
};

const UserContext = createContext(userContextData);

const useUserContextData = () => {
  return useContext(UserContext);
};

const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [userData, setUserData] = useState({ token: "", username: "" });
  return (
    <UserContext.Provider value={{ userData, setUserData }}>
      {children}
    </UserContext.Provider>
  );
};

export { useUserContextData, UserContextProvider };
