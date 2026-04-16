import { createContext, useReducer, useContext } from "react";
import TodosReducer from "../Reducers/TodosReducer";

const TodosContext = createContext([]);
const DispatchContext = createContext(null);

export const TodosProvider = ({ children }) => {
  const [todos, dispatch] = useReducer(TodosReducer, []);
  return (
    <TodosContext.Provider value={todos}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </TodosContext.Provider>
  );
};

export const useTodos = () => {
  return useContext(TodosContext);
};
export const useDispatch = () => {
  return useContext(DispatchContext);
};
