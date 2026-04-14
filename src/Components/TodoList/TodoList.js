import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
// Dialog
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
// => end Dialog

import { useState, useContext, useEffect, useMemo } from "react";
import { TodosContext } from "../../Contexts/TodosContext";
import { SnackbarContext } from "../../Contexts/SnackbarContext";

import "./TodoList.css";
import Todo from "../Todo/Todo";

import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const { handleShowHideSnackbar} = useContext(SnackbarContext)
  const [dialogTodo, setDialogTodo] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [todoTitle, setTodoTitle] = useState("");
  const [todosType, setTodosType] = useState("all");

  // filterring todos using useMemo for optimization
  const completedTodos = useMemo(() => {
    return todos.filter((t) => t.completed);
  }, [todos]);
  const unCompletedTodos = useMemo(() => {
    return todos.filter((t) => !t.completed);
  }, [todos]);

  function changeTodosType(e) {
    setTodosType(e.target.value);
  }
  let filteredTodos = todos;
  if (todosType === "completed") {
    filteredTodos = completedTodos;
  } else if (todosType === "unCompleted") {
    filteredTodos = unCompletedTodos;
  } else {
    filteredTodos = todos;
  }

  // useEffect for handling localStorage
  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storedTodos);
  }, []);

  // Event Handlers
  function handleAddClick() {
    let newTodo = {
      id: uuidv4(),
      title: todoTitle,
      desc: "",
      completed: false,
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTodoTitle("");
    handleShowHideSnackbar("Todo Added Successfully")
  }

  // delete and update handlers
  function handleOpenDeleteDialog(todo) {
    setShowDeleteDialog(true);
    setDialogTodo(todo);
  }
  function handleDeleteDialogClose() {
    setShowDeleteDialog(false);
  }
  function handleDeleteTodo() {
    const newTodos = todos.filter((t) => t.id !== dialogTodo.id);
    setTodos(newTodos);
    localStorage.setItem("todos", JSON.stringify(newTodos));
    setShowDeleteDialog(false);
    handleShowHideSnackbar("Todo Deleted Successfully")
  }
  function handleUpdateDialogClose() {
    setShowUpdateDialog(false);
  }

  function handleOpenUpdateDialog(todo) {
    setShowUpdateDialog(true);
    setDialogTodo(todo);
  }
  function handleUpdateTodo() {
    const newTodos = todos.map((t) => {
      if (t.id === dialogTodo.id) {
        return { ...t, title: dialogTodo.title, desc: dialogTodo.desc };
      }
      return t;
    });
    setTodos(newTodos);
    setShowUpdateDialog(false);
    localStorage.setItem("todos", JSON.stringify(newTodos));
    handleShowHideSnackbar("Todo Updated Successfully")
  }
  // == end delete and update handlers ==
  const todosJsx = filteredTodos.map((todo) => {
    return (
      <Todo
        key={todo.id}
        todo={todo}
        handleDeleteOpen={handleOpenDeleteDialog}
        handleUpdateOpen={handleOpenUpdateDialog}
      />
    );
  });
  return (
    <React.Fragment>
      <CssBaseline />
      {/* Delete Dialog */}
      <Dialog
        open={showDeleteDialog}
        onClose={handleDeleteDialogClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {"Are you sure You Want to Delete This Todo?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            you can not return back after this action
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose} autoFocus>
            Close
          </Button>
          <Button onClick={handleDeleteTodo}>Delete</Button>
        </DialogActions>
      </Dialog>
      {/* end Delete Dialog */}
      {/* start update dialog */}
      <Dialog
        open={showUpdateDialog}
        onClose={handleUpdateDialogClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {"Are you sure You Want to Delete This Todo?"}
        </DialogTitle>
        <DialogContent>
          <TextField
            id="outlined-basic"
            label="Todo Title"
            variant="outlined"
            color="black"
            style={{ width: "100%", marginTop: "10px", color: "black" }}
            className="todo-card__update-input"
            value={dialogTodo?.title || ""}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, title: e.target.value });
            }}
          />
          <TextField
            id="outlined-basic"
            label="Todo Description"
            variant="outlined"
            style={{ width: "100%", marginTop: "10px", color: "black" }}
            className="todo-card__update-input"
            value={dialogTodo?.desc || ""}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, desc: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateDialogClose} autoFocus>
            Close
          </Button>
          <Button onClick={handleUpdateTodo}>Update</Button>
        </DialogActions>
      </Dialog>
      {/* end update dialog */}
      <Container maxWidth="md">
        <Card
          className="todo-card"
          sx={{
            minWidth: 275,
            borderRadius: "16px",
            height: "95vh",
            overflowY: "auto",
          }}
        >
          <CardContent className="todo-card__content">
            <Typography
              gutterBottom
              variant="h2"
              component="h2"
              sx={{ margin: "auto", textAlign: "center", fontWeight: "bold" }}
              className="todo-card__header-title"
            >
              My Todos
            </Typography>
            <Divider
              variant="middle"
              component="li"
              style={{ margin: "auto", width: "300px", listStyleType: "none" }}
              className="todo-card__divider"
            />

            {/* filter buttons */}
            <ToggleButtonGroup
              className="todo-card__filters"
              value={todosType}
              // exclusive
              onChange={changeTodosType}
              style={{
                marginTop: "20px",
                display: "flex",
                justifyContent: "center",
                alignContent: "center",
              }}
            >
              <ToggleButton value="all" className="todo-card__filter-button">
                All
              </ToggleButton>
              <ToggleButton
                value="completed"
                className="todo-card__filter-button"
              >
                Success
              </ToggleButton>
              <ToggleButton
                value="unCompleted"
                className="todo-card__filter-button"
              >
                Unfinished
              </ToggleButton>
            </ToggleButtonGroup>
            {/* end filter buttons */}

            {/* Todo list */}
            <div className="todo-card__list">
              {todosJsx.length > 0 ? (
                todosJsx
              ) : (
                <Typography
                  className="noTodos"
                  variant="h5"
                  component="h2"
                  sx={{
                    textAlign: "center",
                    color: "#d2b48c",
                    fontSize: "1.4rem",
                    fontWeight: 600,
                    letterSpacing: "1px",
                  }}
                >
                  ✨ No Todos ✨
                </Typography>
              )}
            </div>
            {/* end Todo list */}
          </CardContent>

          <CardActions className="todo-card__footer" sx={{ padding: "15px" }}>
            <Grid
              container
              spacing={2}
              className="todo-card__footer-grid"
              width={"100%"}
            >
              <Grid
                size={9}
                display="flex"
                justifyContent={"center"}
                alignItems={"center"}
              >
                <TextField
                  id="outlined-basic"
                  label="Todo Title"
                  variant="outlined"
                  style={{ width: "100%" }}
                  className="todo-card__footer-input"
                  value={todoTitle}
                  onChange={(e) => {
                    setTodoTitle(e.target.value);
                  }}
                />
              </Grid>
              <Grid
                size={3}
                display="flex"
                justifyContent={"center"}
                alignItems={"center"}
              >
                <Button
                  variant="contained"
                  sx={{ padding: "15px", width: "100%" }}
                  className={
                    todoTitle.trim() === ""
                      ? "todo-card__footer-button-disabled"
                      : "todo-card__footer-button"
                  }
                  onClick={() => {
                    handleAddClick();
                  }}
                  disabled={todoTitle.trim() === ""}
                >
                  Add Todo
                </Button>
              </Grid>
            </Grid>
          </CardActions>
        </Card>
      </Container>
    </React.Fragment>
  );
}
