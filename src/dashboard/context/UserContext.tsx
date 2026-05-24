import React, { createContext, useState } from "react";

type UserContextType = {
  name: string;
  email: string;
  password: string;
};

type UserContextProviderType = {
  user: UserContextType | null;
  setUser: React.Dispatch<React.SetStateAction<UserContextType | null>>;
};

export const UserContext = createContext<UserContextProviderType | undefined >(undefined);

const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserContextType | null>(null);
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
