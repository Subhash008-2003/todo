import React, { useState } from 'react';
import { TodoForm } from './Todoform';
import { Todo } from './Todo';

export function TodoList() {
  const [todos, setTodos] = useState([]);

  function addTodo(todo) {
    if (!todo.text.trim()) return;
    setTodos([todo, ...todos]);
  }

  function updateTodo(id, newValue) {
    if (!newValue.text.trim()) return;
    setTodos(todos.map((todo) => (todo.id === id ? newValue : todo)));
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function completeTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo
      )
    );
  }

  return (
    <>
      <h1>What's the Plan for Today?</h1>
      <TodoForm onSubmit={addTodo} />
      <Todo
        todos={todos}
        completeTodo={completeTodo}
        removeTodo={deleteTodo}
        updateTodo={updateTodo}
      />
    </>
  );
}
