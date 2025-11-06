import { useState } from "react";
import axios from "../api/axios";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

 try {
      
      const response = await axios.post("/login", { email, password });

      
      const token = response.data.token;
      
if (token) {
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("userRole", "manager"); 
        onLogin("manager");
      } else {
        setError("Invalid login credentials."); 
      }

    } catch (error) {
      console.log("Login failed:", error);
      setError("Invalid login credentials."); 
    }
  };

  return (
    <div>
      <h2>Login</h2>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Email:</label>
        <input
          type="email"
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />

        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
