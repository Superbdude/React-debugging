import React, { useState } from 'react';
import Header from './components/Header';
import UserProfile from './components/UserProfile';
import TodoList from './components/TodoList';
import Counter from './components/Counter';
import './App.css';

function App() {
  // Bug 1: Initial state has wrong data type for age
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    age: '25' // This should be a number, not string
  });

  // Bug 2: Counter state not properly initialized
  const [count, setCount] = useState();

  // Bug 3: todos array missing key properties for some items
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Practice debugging', completed: false },
    { text: 'Master React DevTools', completed: true } // Missing id property
  ]);

  const updateUserProfile = (updatedUser) => {
    setUser(updatedUser);
  };

  const addTodo = (todoText) => {
    const newTodo = {
      id: Date.now(),
      text: todoText,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Bug 4: incrementCounter function has incorrect logic
  const incrementCounter = () => {
    setCount(count + count); // Should be count + 1
  };

  const decrementCounter = () => {
    setCount(count - 1);
  };

  const resetCounter = () => {
    setCount(0);
  };

  return (
    <div className="app">
      <Header title="React Debugging Practice" />
      
      <div className="dashboard">
        <UserProfile 
          user={user} 
          onUpdateUser={updateUserProfile}
        />
        
        <TodoList 
          todos={todos}
          onAddTodo={addTodo}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
        />
      </div>

      <Counter 
        count={count}
        onIncrement={incrementCounter}
        onDecrement={decrementCounter}
        onReset={resetCounter}
      />
    </div>
  );
}

export default App;
