import { createContext } from "react";

export const DataUser = createContext(null);

const DataContextProvider = ({ children }) => {
  const contactUser = {
    email: "samyakbasawnathe9@gmail.com",
    phone: 9370330931,
  };

  return (
    <DataUser.Provider value={{contactUser}
    }>
      {children}
    </DataUser.Provider>
  );
};

export default DataContextProvider;
