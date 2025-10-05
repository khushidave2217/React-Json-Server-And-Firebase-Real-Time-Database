import React, { useState, useEffect } from "react";
import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "firebase/auth";
import Login from "./Login.jsx";
import Crud from "./Crud.jsx";

const App = () => {
  const [user, setUser] = useState(null);

  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Logout function
  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <div>
      <h1>React Firebase CRUD + Google Auth</h1>

      {!user ? (
        <Login setUser={setUser} />
      ) : (
        <div>
          <p>Welcome, {user.displayName}</p>
          <button onClick={handleLogout}>Logout</button>
          <Crud />
        </div>
      )}
    </div>
  );
};

export default App;
