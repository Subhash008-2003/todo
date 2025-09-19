import React, { useState, useEffect, useRef } from 'react';

export function TodoForm({ onSubmit, edit }) {
  const [input, setInput] = useState(edit ? edit.text : '');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  function handleChange(e) {
    setInput(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ id: Math.floor(Math.random() * 1000), text: input });
    setInput('');
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text" placeholder={edit ? '' : 'Add a todo'}
        value={input}
        onChange={handleChange}
        name="text"
        className={`todo-input ${edit ? 'edit' : ''}`}
        ref={inputRef}
      />
      <button className={`todo-button ${edit ? 'edit' : ''}`}>
        {edit ? 'Update' : 'Add Todo'}
      </button>
    </form>
  );
}
