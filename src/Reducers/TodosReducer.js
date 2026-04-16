import { v4 as uuidv4 } from "uuid";
export default function TodosReducer(currentTodos, action) {
  switch (action.type) {
    case "addTodo": {
      let newTodo = {
        id: uuidv4(),
        title: action.payload.title,
        desc: "",
        completed: false,
      };
      const updatedTodos = [...currentTodos, newTodo];
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    case "deleteTodo": {
      const newTodos = currentTodos.filter((t) => t.id !== action.payload.id);
      localStorage.setItem("todos", JSON.stringify(newTodos));
      return newTodos;
    }
    case "updateTodo": {
      const newTodos = currentTodos.map((t) => {
        if (t.id === action.payload.id) {
          return {
            ...t,
            title: action.payload.title,
            desc: action.payload.desc,
          };
        }
        return t;
      });
      localStorage.setItem("todos", JSON.stringify(newTodos));
      return newTodos;
    }
    case "getTodos": {
      const storedTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
      return storedTodos;
    }
    case "todoState": {
      let updatedTodos = currentTodos.map((t) => {
        if (t.id === action.payload.id) {
          const newTodo = { // solving the mutation problem
            ...t,completed: !t.completed
          }
          return newTodo
        }
        return t;
      });
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos
    }
    default: {
      throw Error("the error came from type", action.type);
    }
  }
}
