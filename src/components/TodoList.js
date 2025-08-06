import React, { useState } from 'react';

const TodoList = ({ todos, onAddTodo, onToggleTodo, onDeleteTodo }) => {
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      onAddTodo(newTodo.trim());
      setNewTodo('');
    }
  };

  return (
    <div className="todo-list">
      <h2>Todo List</h2>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          className="todo-input"
        />
        <button type="submit" className="btn-primary">
          Add Todo
        </button>
      </form>

      <div>
        {todos.map((todo, index) => (
          // Bug 7: Using index as key instead of unique id, and some todos don't have id
          <div key={index} className="todo-item">
            <span 
              style={{ 
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#666' : '#000'
              }}
            >
              {todo.text}
            </span>
            <div>
              <button
                className="btn-primary"
                onClick={() => onToggleTodo(todo.id)}
                style={{marginRight: '5px'}}
              >
                {todo.completed ? 'Undo' : 'Complete'}
              </button>
              <button
                className="btn-danger"
                onClick={() => onDeleteTodo(todo.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {todos.length === 0 && (
        <p>No todos yet. Add one above!</p>
      )}
    </div>
  );
};

export default TodoList;
