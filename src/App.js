// import logo from './logo.svg';
// import './App.css';

// // Reusable button component
// function MyButton({ title }) {
//   return (
//     <button>{title}</button>
//   ); 
// }

// // Main App component
// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>

//       <div class="Own"> 
//         <h1>Welcome to my app</h1>
//         <MyButton title="I'm a button" />
//         <p>hello Everyone my name is batta sathish</p>
//       </div>
//     </div>
//   );
// }

// export default App;
// import React, { useState } from "react";

// export default function CounterApp() {
//   // Step 1: Define state variable "count"
//   const [count, setCount] = useState(0);

//   // Step 2: Functions to update state
//   const increase = () => {
//     setCount(count + 1); // Increment
//   };

//   const decrease = () => {
//     setCount(count - 1); // Decrement
//   };

//   return (
//     <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
//       {/* Counter Value */}
//       <h1 className="text-3xl font-bold mb-6">Counter: {count}</h1>

//       {/* Buttons */}
//       <div className="flex gap-4">
//         <button
//           onClick={decrease}
//           className="px-6 py-2 bg-red-500 text-white rounded-2xl shadow hover:bg-red-600"
//         >
//           ➖
//         </button>
//         <button
//           onClick={increase}
//           className="px-6 py-2 bg-green-500 text-white rounded-2xl shadow hover:bg-green-600"
//         >
//           ➕
//         </button>
//       </div>
//     </div>
//   );
// }
//////////////////////////////
// import React, { useState } from "react";
// import styles from "./Todo.module.css"; // CSS Module
// import "./App.css"; // external CSS

// export default function TodoApp() {
//   const [tasks, setTasks] = useState([]);
//   const [newTask, setNewTask] = useState("");

//   // Add Task
//   const addTask = () => {
//     if (newTask.trim() === "") return;
//     const task = { id: Date.now(), text: newTask, completed: false };
//     setTasks([...tasks, task]);
//     setNewTask("");
//   };

//   // Toggle Task
//   const toggleTask = (id) => {
//     setTasks(
//       tasks.map((task) =>
//         task.id === id ? { ...task, completed: !task.completed } : task
//       )
//     );
//   };

//   // Delete Task
//   const deleteTask = (id) => {
//     setTasks(tasks.filter((task) => task.id !== id));
//   };

//   return (
//     <div className="app-container">
//       <h1 style={{ color: "#2563eb", fontSize: "32px" }}>✅ To-Do List</h1>

//       {/* Input Section */}
//       <div className="input-container">
//         <input
//           type="text"
//           value={newTask}
//           onChange={(e) => setNewTask(e.target.value)}
//           placeholder="Enter a task..."
//           className="input-box"
//         />
//         <button onClick={addTask} className={styles.addBtn}>
//           Add
//         </button>
//       </div>

//       {/* Conditional Rendering */}
//       {tasks.length === 0 ? (
//         <p className="empty-text">No tasks yet. Add one!</p>
//       ) : (
//         <ul className="task-list">
//           {tasks.map((task) => (
//             <li key={task.id} className="task-item">
//               {/* Inline + Conditional Style */}
//               <span
//                 style={{
//                   textDecoration: task.completed ? "line-through" : "none",
//                   color: task.completed ? "gray" : "black",
//                   cursor: "pointer",
//                 }}
//                 onClick={() => toggleTask(task.id)}
//               >
//                 {task.text}
//               </span>

//               {/* Ternary Operator */}
//               <span className="status">
//                 {task.completed ? "✅" : "❌"}
//               </span>

//               <button
//                 onClick={() => deleteTask(task.id)}
//                 className="deleteBtn"
//               >
//                 Delete
//               </button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

//Login page
import React from "react";
import Login from "./Login";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./Signup";
import Home from "./Home";

function App() {
   return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
      
        <Route path="/Signup" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;




