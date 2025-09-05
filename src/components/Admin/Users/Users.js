import React, { useEffect } from "react";
import Sidebar from "../Sidebar";
import { RiDeleteBin7Fill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, getAllUsers, updateUserRole } from "../../../redux/actions/admin";
import toast from "react-hot-toast";

const Users = () => {
  const { users, error, message } = useSelector(
    (state) => state.admin
  );

  const dispatch = useDispatch();

  const updateHandler = (userId) => {
    dispatch(updateUserRole(userId));
  };

  const deleteButtonHandler = (userId) => {
    console.log(userId);
    dispatch(deleteUser(userId));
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
    dispatch(getAllUsers());
  }, [dispatch, error, message]);

  return (
    <div className="h-full">
      <div className="flex flex-col md:flex-row">
        {/* Main Content */}
        <div className="w-full h-full md:w-[80%] rounded-sm shadow-sm md:p-16 overflow-x-auto">
          <h1 className="mb-16 text-2xl font-bold text-center uppercase md:pr-64 md:text-left">
            All Users
          </h1>

          <table className="w-full border border-collapse border-gray-300 table-auto">
            <caption className="my-4 text-lg font-semibold text-gray-700 caption-bottom">
              All available Users in the Database
            </caption>
            <thead>
              <tr>
                <th className="px-4 py-2 text-left border-b">ID</th>
                <th className="px-4 py-2 text-left border-b">Name</th>
                <th className="px-4 py-2 text-left border-b">Email</th>
                <th className="px-4 py-2 text-left border-b">Role</th>
                <th className="px-4 py-2 text-left border-b">Subscription</th>
                <th className="px-4 py-2 text-right border-b">Action</th>
              </tr>
            </thead>
            <tbody>
              {users &&
                users.map((item) => (
                  <Row
                    updateHandler={updateHandler}
                    deleteButtonHandler={deleteButtonHandler}
                    key={item._id}
                    item={item}
                  />
                ))}
            </tbody>
          </table>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col w-full h-auto md:w-[20%]">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default Users;

function Row({ item, updateHandler, deleteButtonHandler }) {
  return (
    <tr>
      <td className="px-4 py-2 border-b">#{item._id}</td>
      <td className="px-4 py-2 border-b">{item.name}</td>
      <td className="px-4 py-2 border-b">{item.email}</td>
      <td className="px-4 py-2 border-b">{item.role}</td>
      <td className="px-4 py-2 border-b">
        {item.subscription && item.subscription.status === "active"
          ? "Active"
          : "Not Active"}
      </td>
      <td className="px-4 py-2 text-right border-b">
        <div className="flex items-center justify-end space-x-2">
          <button
            onClick={() => updateHandler(item._id)}
            className="px-4 py-2 text-purple-500 rounded-md outline outline-gray-100 hover:bg-purple-100"
            aria-label="Change Role"
          >
            Change Role
          </button>
          <button
            onClick={() => deleteButtonHandler(item._id)}
            className="px-4 py-3 text-purple-600 bg-gray-100 rounded-md outline-none hover:bg-purple-100"
            aria-label="Delete User"
          >
            <RiDeleteBin7Fill />
          </button>
        </div>
      </td>
    </tr>
  );
}
