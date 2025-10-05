import React from "react";
import { auth, provider } from "./firebase";
import { signInWithPopup } from "firebase/auth";

const Login = ({ setUser }) => {
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
      console.log(result.user);
    } catch (error) {
      console.log(error.message);
    }
  };

  return <button onClick={handleGoogleSignIn}>Sign in with Google</button>;
};

export default Login;
