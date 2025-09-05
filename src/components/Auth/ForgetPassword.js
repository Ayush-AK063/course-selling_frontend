import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { forgetPassword } from "../../redux/actions/profile";
import toast from "react-hot-toast";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");

  const { loading, message, error } = useSelector((state) => state.profile);

  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(forgetPassword(email));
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
    <div className="flex items-center justify-center h-[90vh]">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-6 bg-white rounded-md"
      >
        <h1 className="mb-8 text-2xl font-bold text-center md:text-left uppercase">
          Forget Password
        </h1>

        <div className="flex flex-col items-center space-y-4">
          <input
            required
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="abc@gmail.com"
            type="email"
            className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />

          <button
            className="w-auto px-4 py-2 text-white bg-yellow-400 rounded-md hover:bg-yellow-500 transition"
            type="submit"
            isLoading={loading}
          >
            Send Reset Link
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgetPassword;
