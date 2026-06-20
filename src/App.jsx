import { useState } from "react";
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import './App.css';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="app">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        {isLoggedIn ? (
          <Dashboard />
        ) : (
          <>
            <Login setIsLoggedIn={setIsLoggedIn} />
            <hr />
            <Register />
          </>
        )}
      </div>
    </div>
  );
}

export default App;