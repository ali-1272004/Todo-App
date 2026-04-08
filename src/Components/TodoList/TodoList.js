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

import {useState} from "react"
import { TodosContext } from "../../Contexts/TodosContext";
import { useContext } from "react";

import "./TodoList.css";
import Todo from "../Todo/Todo";

import { v4 as uuidv4 } from "uuid";



export default function TodoList() {
  const {todos,setTodos} = useContext(TodosContext)
  const [todoTitle,setTodoTitle] = useState("") 
  const todosJsx = todos.map((todo)=>{
    return <Todo key={todo.id} todo={todo}/>
  })
  
  function handleAddClick(){
    let newTodo = {
      id: uuidv4(),
      title: todoTitle,
      desc: "",
      completed:false
    }
    setTodos([...todos,newTodo])
    setTodoTitle("")
  }
  
  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="md">
        <Card
          className="todo-card"
          sx={{ minWidth: 275, borderRadius: "16px" }}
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
              style={{
                marginTop: "20px",
                display: "flex",
                justifyContent: "center",
                alignContent: "center",
              }}
            >
              <ToggleButton value="All" className="todo-card__filter-button">
                All
              </ToggleButton>
              <ToggleButton
                value="Success"
                className="todo-card__filter-button"
              >
                Success
              </ToggleButton>
              <ToggleButton
                value="Unfinished"
                className="todo-card__filter-button"
              >
                Unfinished
              </ToggleButton>
            </ToggleButtonGroup>
            {/* end filter buttons */}

            {/* Todo list */}
            <div className="todo-card__list">
              {todosJsx}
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
                  onChange={(e)=>{
                    setTodoTitle(e.target.value)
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
                  className="todo-card__footer-button"
                  onClick={()=>{
                    handleAddClick()
                  }}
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
