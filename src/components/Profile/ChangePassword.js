import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changePassword } from "../../redux/actions/profile";
import toast from "react-hot-toast";

const ChangePassword = () => {
  const [oldpassword, setOldPassword] = useState();
  const [newpassword, setNewPassword] = useState();

  const dispatch = useDispatch();
  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(changePassword(oldpassword, newpassword));
  };

  const {loading,message,error} = useSelector(state=>state.profile)

  useEffect(() => {
    if(error){
      toast.error(error);
      dispatch({type: 'clearError'});
    }
    if(message){
      toast.success(message);
      dispatch({type: 'clearMessage'});
    }
  },[dispatch,error,message])

  return (
    <div className="flex items-center justify-center">
      <div className="container py-8 min-h-[90vh] max-w-fit">
        <form onSubmit={submitHandler}>
          <h1 className="my-16 mr-16 text-2xl font-bold text-center uppercase md:text-left">
            Change Password
          </h1>

          <div className="flex flex-col space-y-8">
            <input
              required
              value={oldpassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="Enter Old Password"
              type="password"
              className="block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <input
              required
              value={newpassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter New Password"
              type="password"
              className="block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <button
              className="w-full px-1 py-2 bg-yellow-400 rounded-md"
              type="submit"
              isLoading={loading}
            >
              Change
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
