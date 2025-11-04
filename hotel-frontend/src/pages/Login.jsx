import { useState } from "react";
import axios from "../api/axios";


const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

// const LOGIN_URL ='/auth';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); 

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(""); 

    if (!isValidEmail(email) || !isValidPassword(password)) {
      setError("Invalid email or password");
      return;
    }
  };

  return (
    <div>
     
      <form onSubmit={submitHandler}>
        {error && <p>{error}</p>} 
 <h2>Login</h2>
        <label htmlFor="email">Email:</label>
        <input
          type="email" 
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
