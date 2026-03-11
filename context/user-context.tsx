import React, { createContext, useState } from "react";

interface IUserContext {
  user: any;
  setUser: React.Dispatch<any>;
}

export const UserContext = createContext<IUserContext | null>(null);

const UserProvider = ({ children }: any) => {
  const [user, setUser] = useState<any>(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export { UserProvider };
