import "./App.css";
import TodoList from "./Components/TodoList/TodoList";
import { createTheme } from "@mui/material/styles";
// import { v4 as uuidv4 } from "uuid";

import { TodosContext } from "./Contexts/TodosContext";
import { SnackbarProvider } from "./Contexts/SnackbarContext";
import { useState } from "react";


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

  
  return (
    <themeProvider theme={theme}>
      <SnackbarProvider>
        <div className="App">
          
          <TodosContext.Provider value={{ todos, setTodos }}>
            <TodoList />
          </TodosContext.Provider>
        </div>
      </SnackbarProvider>
    </themeProvider>
  );
}

export default App;
