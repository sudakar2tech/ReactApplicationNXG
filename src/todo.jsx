import React , { useState } from 'react';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import InputGroup from "react-bootstrap/InputGroup";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";



let nextid =1;
function Todo() {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    const text = input.trim();
  if(!text) return;
  setTodos([...todos, { id: nextid++, text }]);
  setInput(''); 
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    const text = editText.trim();
    if(text){
      setTodos(todos.map((t)=>(t.id === editingId ? { ...t, text } : t)));

    }
    setEditingId(null);
  };





  return (
    <Container>
      <h1 className="text-center my-4">Todo List</h1>
      <Row>
        <Col className="col-md-6 offset-md-3">
        <Form onSubmit={addTodo}>
        <InputGroup className="mb-3">
          <Form.Control
            size="lg"
            placeholder="Add item..."
            value ={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Add a todo item"
          />
          <Button variant="dark" type="submit">
            Add
          </Button>
        </InputGroup>
        </Form>
        </Col>
      </Row>
      <Row>
        <Col className="col-md-6 offset-md-3">
        { todos.length === 0 && (
          <p className="text-center">No items in the list</p>
        )}
        <ListGroup>
          {todos.map((todo) =>(
            <ListGroup.Item key={todo.id} 
            className="d-flex justify-content-between align-items-center">
              {editingId === todo.id ? (   
                <>            
                  <Form.Control
                    autoFocus
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if(e.key === 'Enter'){
                        saveEdit();
                      }
                      if(e.key === 'Escape'){
                        setEditingId(null);
                      }
                    }}
                  />
                  <span className="d-flex gap-2">
                      <Button variant="success" onClick={saveEdit}>
                        Save
                      </Button>
                      <Button variant="light" onClick={() => setEditingId(null)}>
                        Cancel
                      </Button>
                    </span>
                     </>
                       ) : (
                 <>
                    <span className="todo-text">{todo.text}</span>
                    <span className="d-flex gap-2">
                      <Button variant="light" onClick={() => deleteTodo(todo.id)}>
                        Delete
                      </Button>
                      <Button variant="light" onClick={() => startEdit(todo)}>
                        Edit
                      </Button>
                    </span>
                  </>
                )}
              </ListGroup.Item>
            ))}
          </ListGroup>
        
        </Col>
      </Row>
    </Container>
  );
}

export default Todo;