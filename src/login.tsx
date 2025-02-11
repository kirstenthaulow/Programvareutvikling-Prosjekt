import { useState } from "react";
import { auth } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import "./login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Logged in successfully!");
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Account created successfully!");
      }
    } catch (error) {
      alert((error as Error).message);
    }
  };

  return (
    <div className="container">
      <h1>🔐 {isLogin ? "Welcome to My Notes" : "Create Account"}</h1>
      <p>{isLogin ? "Enter your credentials to log in." : "Sign up for a new account."}</p>

      <form className="login-form" onSubmit={handleAuth}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit">{isLogin ? "Log In" : "Sign Up"}</button>
      </form>

      <p>{isLogin ? "Don't have an account?" : "Already have an account?"}</p>
      <button className="toggle-button" onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Create Account" : "Go to Login"}
      </button>
    </div>
  );
}

export default Login;
