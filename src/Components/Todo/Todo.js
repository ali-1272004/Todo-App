import "./Todo.css";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

// Dialog
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
// => end Dialog

import { useState } from "react";
import { useContext } from "react";
import { TodosContext } from "../../Contexts/TodosContext";

export default function Todo({ todo }) {
  const [showDeleteDialog,setShowDeleteDialog] = useState(false)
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
  }

  function handleClose(){
    setShowDeleteDialog(false)
  }
  function handleDeleteClick(){
    setShowDeleteDialog(true)
  }
  function handleDeleteTodo(){
    const newTodos = todos.filter((t)=> t.id !== todo.id)
    setTodos(newTodos)
  }
  // == Event Handler ==
  return (
    <>

      {/* Delete Dialog */}
        <Dialog
        open={showDeleteDialog}
        onClose={handleClose}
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
          <Button onClick={handleClose} autoFocus>
            Close
          </Button>
          <Button onClick={handleDeleteTodo}>Agree</Button>
        </DialogActions>
      </Dialog>
      {/* end Delete Dialog */}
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
                sx={{ fontWeight: "bold" }}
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
                    ? "todo-card__action todo-card__action--check"
                    : "todo-card__action--checked"
                }
                onClick={() => {
                  handleCheck();
                }}
              >
                <CheckIcon />
              </IconButton>
              {/* end check icon */}
              <IconButton
                aria-label="add to shopping cart"
                className="todo-card__action todo-card__action--edit"
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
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
