import { useState } from "react";

const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
const isValidPassword = (password) => password.length >= 6;

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); 

  const submitHandler = (e) => {
    e.preventDefault();
    setError(""); 

    if (!isValidEmail(email) || !isValidPassword(password)) {
      setError("Invalid email or password");
      return;
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={submitHandler}>
        {error && <p>{error}</p>} 

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password:</label>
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
