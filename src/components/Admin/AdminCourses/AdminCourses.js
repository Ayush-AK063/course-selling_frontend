import React, { useEffect, useState } from "react";
import Sidebar from "../Sidebar";
import { RiDeleteBin7Fill } from "react-icons/ri";
import CourseModal from "./CourseModal";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllCourses,
  getCourseLectures,
} from "../../../redux/actions/course";
import { addLecture, deleteCourse, deleteLecture } from "../../../redux/actions/admin";
import toast from "react-hot-toast";

const AdminCourses = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const { courses, lectures } = useSelector((state) => state.course);
  const { error, message } = useSelector((state) => state.admin);

  const dispatch = useDispatch();

  const openModal = (course) => {
    setSelectedCourse(course);
    dispatch(getCourseLectures(course._id));
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCourse(null);
  };

  const courseDetailHandler = (courseId) => {
    dispatch(getCourseLectures(courseId));
    openModal();
  };

  const updateButtonHandler = (courseId) => {
    dispatch(deleteCourse(courseId));
    
  };

  const deleteLectureButtonHandler = async (courseId, lectureId) => {
    await dispatch(deleteLecture(courseId, lectureId));
    dispatch(getCourseLectures(courseId));
  };

  const addLectureHandler = async (e, courseId, title, description, video) => {
    e.preventDefault();
    if (!video) {
      alert("Please select an Lecture video");
      return;
    }
    const myForm = new FormData();

    myForm.append("title", title);
    myForm.append("description", description);
    myForm.append("courseId", courseId);
    myForm.append("file", video);

    await dispatch(addLecture(courseId, myForm));
    dispatch(getCourseLectures(courseId));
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
    dispatch(getAllCourses());
  }, [dispatch, error, message]);

  return (
    <div className="h-full">
      <div className="flex flex-col md:flex-row">
        {/* Main Content */}
        <div className="w-full h-full md:w-[80%] rounded-sm shadow-sm md:p-8 overflow-x-auto">
          <h1 className="mb-16 text-2xl font-bold text-center uppercase md:pr-64 md:text-left">
            All Courses
          </h1>

          <div className="overflow-auto">
            <table className="w-full border border-collapse border-gray-300 table-auto">
              <caption className="my-4 text-lg font-semibold text-gray-700 caption-bottom">
                All available Courses in the Database
              </caption>
              <thead>
                <tr>
                  <th className="py-2 pl-4 pr-16 text-left border-b">ID</th>
                  <th className="py-2 pl-4 pr-16 text-left border-b">Poster</th>
                  <th className="py-2 pl-4 pr-24 text-left border-b">Title</th>
                  <th className="py-2 pl-4 pr-32 text-left border-b">
                    Category
                  </th>
                  <th className="py-2 pl-4 pr-16 text-left border-b">
                    Creator
                  </th>
                  <th className="py-2 pl-4 pr-4 text-left border-b">Views</th>
                  <th className="py-2 pl-4 pr-4 text-left border-b">
                    Lectures
                  </th>
                  <th className="py-2 pl-16 pr-4 text-right border-b md:pl-40">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {courses.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="py-4 text-center">
                      No courses available.
                    </td>
                  </tr>
                ) : (
                  courses.map((item) => (
                    <Row
                      key={item._id}
                      item={item}
                      courseDetailHandler={courseDetailHandler}
                      updateButtonHandler={updateButtonHandler}
                      openModal={openModal}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col w-full h-auto md:w-[20%]">
          <Sidebar />
        </div>
      </div>

      {/* Course Modal */}
      {isModalOpen && selectedCourse && (
        <CourseModal
          closeModal={closeModal}
          id={selectedCourse._id}
          courseTitle={selectedCourse.title}
          deleteButtonHandler={deleteLectureButtonHandler}
          addLectureHandler={addLectureHandler}
          lectures={lectures}
        />
      )}
    </div>
  );
};

export default AdminCourses;

function Row({ item, updateButtonHandler, openModal }) {
  return (
    <tr>
      <td className="px-4 py-2 border-b">#{item._id}</td>
      <td className="px-4 py-2 border-b">
        <img
          alt={`${item.title} poster`}
          src={item.poster.url}
          className="object-cover w-16 h-16"
        />
      </td>
      <td className="px-4 py-2 border-b">{item.title}</td>
      <td className="px-4 py-2 uppercase border-b">{item.category}</td>
      <td className="px-4 py-2 border-b">{item.createdBy}</td>
      <td className="px-4 py-2 border-b">{item.views}</td>
      <td className="px-4 py-2 border-b">{item.numOfVideos}</td>
      <td className="px-4 py-2 text-right border-b">
        <div className="flex items-center justify-end space-x-2">
          <button
            onClick={() => openModal(item)}
            className="px-4 py-2 text-purple-500 rounded-md outline outline-gray-100 hover:bg-purple-100"
            aria-label="View Lectures"
          >
            View Lectures
          </button>
          <button
            onClick={() => updateButtonHandler(item._id)}
            className="px-4 py-3 text-purple-600 bg-gray-100 rounded-md outline-none hover:bg-purple-100"
            aria-label="Delete Course"
          >
            <RiDeleteBin7Fill />
          </button>
        </div>
      </td>
    </tr>
  );
}
