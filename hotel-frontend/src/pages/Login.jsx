import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";



const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
   const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");


      try {
      const response = await api.post("/login", { email, password });
      
  if (response.data && response.data.token) {
      sessionStorage.setItem("token", response.data.token);
    const role = email.includes("manager") ? "manager" : "employee";
  sessionStorage.setItem("userRole", role);

 await onLogin(role);
 navigate("/reservations");
} else {
  setError("Invalid email or password");
}
  } catch {
     
      setError("Invalid email or password");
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
