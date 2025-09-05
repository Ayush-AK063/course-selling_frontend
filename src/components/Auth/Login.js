import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { login } from "../../redux/actions/user";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  const submitHandler = e => {
    e.preventDefault();
    dispatch(login(email, password));
  };

  return (
    <div className="flex h-[95vh] w-full items-center justify-center">
      <div className="flex flex-col h-full justify-center space-y-8">
        <h1 className="text-2xl font-bold">Welcome to CourseBundler</h1>

        <form className="w-full" onSubmit={submitHandler}>
          <div className="my-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email Address
            </label>
            <input
              required
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="abc@gmail.com"
              type="email"
              className="block mx-auto w-full p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div className="my-4">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              required
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Your Password"
              type="password"
              className="block mx-auto w-full p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div>
            <Link to="/forgetpassword">
              <button className="text-sm" type="link">
                Forget Password?
              </button>
            </Link>
          </div>

          <button
            className="my-4 w-full bg-yellow-400 p-2 rounded"
            type="submit"
          >
            Login
          </button>

          <div className="my-2">
            New User?{" "}
            <Link to="/Register">
              <button className="text-yellow-400" type="link">
                Sign Up
              </button>{" "}
              here
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
