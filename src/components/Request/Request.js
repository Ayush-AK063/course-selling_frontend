import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { courseRequest } from "../../redux/actions/other";
import toast from "react-hot-toast";

const Request = () => {
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Course, setCourse] = useState("");

  const dispatch = useDispatch();
  const { error, message } = useSelector((state) => state.other);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(courseRequest(Name, Email, Course));
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch({ type: "clearError" });
    }
    if (message) {
      toast.success(message);
      dispatch({ type: "clearMessage" });
    }
  }, [dispatch, error, message]);

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="flex flex-col h-full justify-center space-y-8">
        <h1 className="text-2xl text-center md:text-left font-bold">
          Request New Course
        </h1>

        <form onSubmit={submitHandler} className="w-full max-w-lg mx-auto">
          <div className="my-4">
            <label
              htmlFor="Name"
              className="block text-sm font-medium text-gray-700"
            >
              Name
            </label>
            <input
              required
              id="name"
              value={Name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              type="text"
              className="block mx-auto w-full md:w-96 lg:w-[500px] p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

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
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="abc@gmail.com"
              type="email"
              className="block mx-auto w-full md:w-96 lg:w-[500px] p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div className="my-4">
            <label
              htmlFor="Course"
              className="block text-sm font-medium text-gray-700"
            >
              Course
            </label>
            <textarea
              required
              id="Course"
              value={Course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="Explain the Course......"
              rows="3"
              className="block mx-auto w-full md:w-96 lg:w-[500px] p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <button
            className="my-4 w-full bg-yellow-400 p-2 rounded"
            type="submit"
          >
            Send Mail
          </button>

          <div className="my-2">
            See Available Courses!{" "}
            <Link to="/Courses">
              <button className="text-yellow-400" type="link">
                Click
              </button>{" "}
              here
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Request;
