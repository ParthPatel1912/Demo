import { useContext } from 'react';
import './App.css'
import { UserContext } from './context/UserContext';
import { Link } from 'react-router-dom';

function App() {
  const user = useContext(UserContext);
  return (
    <>
      <div className="App">
        <nav>
          <Link to="/signup">signup</Link>
          <Link to="/login">login</Link>
        </nav>
        {user?.user ? (
          <div style={{ marginTop: "20px" }}>
            <h3>User Info:</h3>
            <p>Name: {user.user.name}</p>
            <p>Email: {user.user.email}</p>
          </div>
        ) : (
          <p>No user signed up yet.</p>
        )}
      </div>
    </>
  );
}

export default App
