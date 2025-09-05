import React, { useEffect, useState } from "react";
import Sidebar from "../Sidebar";
import { createCourse } from "../../../redux/actions/admin";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

const CreateCourses = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [imagePrev, setImagePrev] = useState("");

  const dispatch = useDispatch();
  const { error, message } = useSelector((state) => state.admin);

  const Categories = [
    "Web development",
    "Artificial Intelegence",
    "Data Structure",
    "Machine Learning",
    "App Development",
    "Game Development",
  ];

  const changeImageHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend = () => {
      setImagePrev(reader.result);
      setImage(file);
    };
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!image) {
      alert("Please select an avatar image");
      return;
    }
    const myForm = new FormData();

    myForm.append("title", title);
    myForm.append("description", description);
    myForm.append("category", category);
    myForm.append("createdBy", createdBy);
    myForm.append("file", image);

    dispatch(createCourse(myForm));
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch({
        type: "clearError",
      });
    }
    if (message) {
      toast.success(message);
      dispatch({
        type: "clearMessage",
      });
    }
  }, [dispatch, error, message]);

  return (
    <div className="h-full">
      <div className="flex flex-col md:flex-row">
        <div className="md:flex items-center justify-center w-full h-auto md:w-[80%] rounded-sm shadow-sm py-16  box-border">
          <form onSubmit={submitHandler}>
            <h1 className="mb-16 text-2xl font-bold text-center uppercase md:pr-64 md:text-left">
              Create Courses
            </h1>

            <div className="flex flex-col px-8 space-y-8 md:px-0">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
                type="text"
                className="block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
              />

              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description"
                type="text"
                className="block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
              />

              <input
                value={createdBy}
                onChange={(e) => setCreatedBy(e.target.value)}
                placeholder="Creator Name"
                type="text"
                className="block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
              />

              <select
                className="block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value={""}>Select Categories</option>

                {Categories.map((item) => {
                  return (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  );
                })}
              </select>

              <input
                required
                accept="image/*"
                id="chooseAvatar"
                type="file"
                className="block w-full p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                onChange={changeImageHandler}
              />

              {imagePrev && (
                <img
                  alt="course img"
                  src={imagePrev}
                  className="object-contain w-64 h-64"
                />
              )}

              <button
                className="w-full px-2 py-1 bg-purple-500 rounded-md"
                type="submit"
              >
                Create
              </button>
            </div>
          </form>
        </div>

        <div className="flex flex-col h-auto w-full md:w-[20%] ">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default CreateCourses;
