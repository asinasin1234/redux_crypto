import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import Cookies from "js-cookie";
import "./login.css";

function Login({setLogin}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({Email: email ,Password: password});
    localStorage.setItem("login", "true");
    localStorage.setItem("email", email);
    Cookies.set("token", "123#daa", {expires: 7});
    setLogin(true);
  }

  return (
    <div className="login-container">
      <Form onSubmit={handleSubmit}>
        <h2 className="login-title">🔐 Please Login</h2>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>
        <Button variant="primary" type="submit" className="login-btn">
          Login
        </Button>
      </Form>
    </div>
  );
}

export default Login;
