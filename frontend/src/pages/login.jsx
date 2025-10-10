import React from "react";

export default function Login() {
  return (
    <div>
      <h1>Login here!</h1>
      <form action="">
        Email
        <input type="email" placeholder="Enter your email" />
        Password
        <input type="password" placeholder="Enter your password" />
        <button>Login</button>
      </form>
    </div>
  );
}
