import React from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import './App.css';


export default function App() {
  return (
    <div>
      <h1>Ma Todo List Redux</h1>
      <AddTask />
      <TaskList />
    </div>
  );
}
