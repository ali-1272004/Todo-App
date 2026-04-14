import "./App.css";
import TodoList from "./Components/TodoList/TodoList";
import { createTheme } from "@mui/material/styles";
// import { v4 as uuidv4 } from "uuid";

import { TodosContext } from "./Contexts/TodosContext";
import { SnackbarContext } from "./Contexts/SnackbarContext";
import { useState } from "react";
import MySnackbar from "./Components/MySnackbar/MySnackbar";

const theme = createTheme({
  typography: {
    fontFamily: ["ubuntu"],
  },
});

// const initTodos = [
//   {
//     id: uuidv4(),
//     title: "React Course",
//     desc: "Learn React fundamentals",
//     completed: false,
//   },
//   {
//     id: uuidv4(),
//     title: "Jonas Course",
//     desc: "Learn Node js fundamentals",
//     completed: false,
//   },
//   {
//     id: uuidv4(),
//     title: "Algorithms and Data Structures Course",
//     desc: "Learn fundamentals of programming",
//     completed: false,
//   },
// ];

function App() {
  const [todos, setTodos] = useState([]);
  const [open, setOpen] = useState(false);
  const [message,setMessage] = useState("")
  // handlers
  function handleShowHideSnackbar(message) {
    setOpen(true);
    setMessage(message)
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }
  return (
    <themeProvider theme={theme}>
      <SnackbarContext.Provider value={{ handleShowHideSnackbar }}>
        <div className="App">
          <MySnackbar open={open} message = {message}/>
          <TodosContext.Provider value={{ todos, setTodos }}>
            <TodoList />
          </TodosContext.Provider>
        </div>
      </SnackbarContext.Provider>
    </themeProvider>
  );
}

export default App;
