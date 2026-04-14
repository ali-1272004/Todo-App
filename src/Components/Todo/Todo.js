import "./Todo.css";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { useContext } from "react";
import { TodosContext } from "../../Contexts/TodosContext";
import { SnackbarContext } from "../../Contexts/SnackbarContext";

export default function Todo({ todo, handleDeleteOpen,handleUpdateOpen }) {
  const { todos, setTodos } = useContext(TodosContext);
  const {handleShowHideSnackbar} = useContext(SnackbarContext)
  // Event Handler
  function handleCheck() {
    let updatedTodos = todos.map((t) => {
      if (todo.id === t.id) {
        t.completed = !t.completed;
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    handleShowHideSnackbar(todo.completed ? "Todo Marked as Compeleted" : "Todo Marked as Incompleted")
  }
  function handleDeleteClick() {
    handleDeleteOpen(todo);
  }
  function handleUpdateClick() {
    handleUpdateOpen(todo)
  }
  // == Event Handler ==
  return (
    <>
      <Card
        className="todo-card"
        sx={{ minWidth: 275, borderRadius: "16px", marginTop: "20px" }}
      >
        <CardContent className="todo-card__content">
          <Grid container spacing={2} className="todo-card__grid">
            <Grid size={8} className="todo-card__info">
              <Typography
                gutterBottom
                variant="h5"
                component="h2"
                sx={{
                  fontWeight: "bold",
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
                className="todo-card__title"
              >
                {todo.title}
              </Typography>
              <Typography
                gutterBottom
                variant="h5"
                component="h2"
                className="todo-card__description"
              >
                {todo.desc}
              </Typography>
            </Grid>
            <Grid
              size={4}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              className="todo-card__actions"
            >
              {/* check icon */}
              <IconButton
                aria-label="add an alarm"
                className={
                  todo.completed
                    ? "todo-card__action--checked"
                    : "todo-card__action todo-card__action--check"
                }
                onClick={() => {
                  handleCheck();
                }}
              >
                <CheckIcon />
              </IconButton>
              {/* end check icon */}
              {/* start update Icon */}
              <IconButton
                aria-label="add to shopping cart"
                className="todo-card__action todo-card__action--edit"
                onClick={handleUpdateClick}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
              {/* end update Icon */}
              {/* start Delete Icon */}
              <IconButton
                aria-label="add an alarm"
                className="todo-card__action todo-card__action--delete"
                onClick={handleDeleteClick}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
              {/* end Delete Icon */}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
