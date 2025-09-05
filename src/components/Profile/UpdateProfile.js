import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../../redux/actions/profile";
import { loadUser } from "../../redux/actions/user";
import { useNavigate } from "react-router-dom";

const UpdateProfile = ({ user }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const submitHandler = async (e) => {
    e.preventDefault();
    await dispatch(updateProfile(name, email));
    dispatch(loadUser());
    navigate('/profile');
  };

  const { loading } = useSelector((state) => state.profile);

  return (
    <div className="flex items-center justify-center">
      <div className="container py-8 min-h-[90vh] max-w-fit">
        <form onSubmit={submitHandler}>
          <h1 className="my-16 mr-32 text-2xl font-bold text-center uppercase md:text-left">
            Update Profile
          </h1>

          <div className="flex flex-col space-y-8">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              type="text"
              className="block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              type="email"
              className="block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <button
              className="w-full px-1 py-2 bg-yellow-400 rounded-md"
              type="submit"
              isLoading={loading}
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;
