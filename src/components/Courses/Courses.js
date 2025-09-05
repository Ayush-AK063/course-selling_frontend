import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getAllCourses } from "../../redux/actions/course";
import { addToPlaylist, loadUser } from "../../redux/actions/user";
import toast from "react-hot-toast";

const Course = ({
  views,
  title,
  imagesrc,
  id,
  handler,
  creator,
  description,
  lecture,
  loading,
}) => {
  return (
    <div className="flex flex-col items-center course md:items-start">
      <img src={imagesrc} alt="" className="object-contain size-60" />
      <h1
        className="text-center md:text-left max-w-[200px] font-bold font-sans line-clamp-3"
        children={title}
      />
      <p className="line-clamp-2" children={description} />

      <div className="flex space-x-1">
        <p className="font-sans font-bold uppercase" children={creator} />

        <p className="" children={creator} />
      </div>

      <h1
        className="text-xs font-bold uppercase"
        children={`Lectures -${lecture}`}
      />

      <h1
        className="text-xs font-bold uppercase"
        children={`Views -${views}`}
      />

      <div className="flex flex-col items-center md:space-x-4 md:flex-row">
        <Link to={`/course/${id}`}>
          <button className="p-2 bg-yellow-200 rounded-md">Watch Now</button>
        </Link>
        <button
          isLoading={loading}
          className="mt-2 text-yellow-400 md:mt-0"
          onClick={() => handler(id)}
        >
          Add to playlist
        </button>
      </div>
    </div>
  );
};

const Courses = () => {
  const [keyword, setkeyword] = useState("");
  const [Category, setcategory] = useState("");
  const dispatch = useDispatch();

  const handler = async (courseId) => {
    await dispatch(addToPlaylist(courseId));
    dispatch(loadUser());
  };

  const Categories = [
    "Web development",
    "Artificial Intelegence",
    "Data Structure",
    "Machine Learning",
    "App Development",
    "Game Development",
  ];

  const { courses, error, message, loading } = useSelector(
    (state) => state.course
  );

  useEffect(() => {
    dispatch(getAllCourses(Category, keyword));

    if (error) {
      toast.error(error);
      dispatch({ type: "clearError" });
    }

    if (message) {
      toast.success(message);
      dispatch({ type: "clearMessage" });
    }
  }, [dispatch, Category, keyword, error, message]);

  return (
    <div className="container min-h-[95vh] max-w-screen-lg py-8 mx-auto">
      <h1 className="mb-4 text-3xl font-bold text-center">All Courses</h1>

      <input
        className="block w-1/2 p-2 mx-auto border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
        value={keyword}
        onChange={(e) => setkeyword(e.target.value)}
        placeholder="Search a course..."
        type="text"
      />

      <div className="flex py-8 overflow-x-auto">
        {Categories.map((item, index) => {
          return (
            <button
              key={index}
              onClick={() => setcategory(item)}
              className="min-w-[180px] mx-4 px-4 py-2 bg-slate-200 text-black rounded-md"
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center m-5 md:flex md:justify-evenly md:items-center">
        {courses.length > 0 ? (
          courses.map((item) => (
            <Course
              key={item._id}
              views={item.views}
              title={item.title}
              imagesrc={item.poster.url}
              id={item._id}
              handler={handler}
              creator={item.createdBy}
              description={item.description}
              lecture={item.numOfVideos}
              loading={loading}
            />
          ))
        ) : (
          <h1 className="opacity-50 mt-4">Courses Not Found</h1>
        )}
      </div>
    </div>
  );
};

export default Courses;
