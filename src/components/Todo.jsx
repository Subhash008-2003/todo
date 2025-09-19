import React, { useState } from 'react';
import { TodoForm } from './Todoform';

export function Todo({ todos, completeTodo, removeTodo, updateTodo }) {
  const [edit, setEdit] = useState({ id: null, text: '' });

  function submitUpdate(updatedTodo) {
    updateTodo(edit.id, updatedTodo);
    setEdit({ id: null, text: '' });
  }

  if (edit.id) {
    return <TodoForm edit={edit} onSubmit={submitUpdate} />;
  }

  return todos.map((todo, index) => (
    <div
      className={todo.isComplete ? 'todo-row complete' : 'todo-row'}
      key={index}
    >
      <div onClick={() => completeTodo(todo.id)}>{todo.text}</div>
      <div className="icons">
        <span onClick={() => removeTodo(todo.id)} className="delete-icon bi bi-trash text-dark"></span>
        <span onClick={() => setEdit({ id: todo.id, text: todo.text })} className="edit-icon bi bi-pencil-square text-dark"></span>
      </div>
    </div>
  ));
}
