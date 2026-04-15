import { createContext, useContext, useState } from "react";
import MySnackbar from "../Components/MySnackbar/MySnackbar";

const SnackbarContext = createContext({});

export const SnackbarProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  // handlers
  function handleShowHideSnackbar(message) {
    setOpen(true);
    setMessage(message);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }
  return (
    <>
      <MySnackbar open={open} message={message} />
      <SnackbarContext.Provider value={{ handleShowHideSnackbar }}>
        {children}
      </SnackbarContext.Provider>
      ;
    </>
  );
};

export const useSnackbar = () => {
  return useContext(SnackbarContext);
};
