import "./Todo.css";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import TextField from "@mui/material/TextField";
// Dialog
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
// => end Dialog

import { useState } from "react";
import { useContext } from "react";
import { TodosContext } from "../../Contexts/TodosContext";

export default function Todo({ todo }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState({ ...todo });
  const { todos, setTodos } = useContext(TodosContext);
  
  // Event Handler
  function handleCheck() {
    let updatedTodos = todos.map((t) => {
      if (todo.id === t.id) {
        t.completed = !t.completed;
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos",JSON.stringify(updatedTodos))
  }

  function handleDeleteDialogClose() {
    setShowDeleteDialog(false);
  }
  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }
  function handleDeleteTodo() {
    const newTodos = todos.filter((t) => t.id !== todo.id);
    setTodos(newTodos);
    localStorage.setItem("todos",JSON.stringify(newTodos))
  }

  function handleUpdateDialogClose() {
    setShowUpdateDialog(false);
  }
  function handleUpdateClick() {
    setShowUpdateDialog(true);
  }
  function handleUpdateTodo() {
    const newTodos = todos.map((t) => {
      if (t.id === todo.id) {
        return { ...t, title: updatedTodo.title, desc: updatedTodo.desc };
      }
      return t;
    });
    setTodos(newTodos);
    setShowUpdateDialog(false);
    localStorage.setItem("todos",JSON.stringify(newTodos))
  }
  // == Event Handler ==
  return (
    <>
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
            value={updatedTodo.title}
            onChange={(e) => {
              setUpdatedTodo({ ...updatedTodo, title: e.target.value });
            }}
          />
          <TextField
            id="outlined-basic"
            label="Todo Description"
            variant="outlined"
            style={{ width: "100%", marginTop: "10px", color: "black" }}
            className="todo-card__update-input"
            value={updatedTodo.desc}
            onChange={(e) => {
              setUpdatedTodo({ ...updatedTodo, desc: e.target.value });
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
                sx={{ fontWeight: "bold" ,textDecoration: todo.completed? "line-through" : "none",}}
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
