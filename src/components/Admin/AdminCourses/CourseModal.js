import React, { useState } from "react";
import { RiDeleteBin7Fill } from "react-icons/ri";

const CourseModal = ({
  closeModal,
  id,
  courseTitle,
  addLectureHandler,
  lectures = [],
  deleteButtonHandler,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [video, setVideo] = useState(null);
  const [videoPrev, setVideoPrev] = useState(null);

  const changeVideoHandler = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== "video/mp4") {
      alert("Only MP4 videos are supported.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setVideoPrev(reader.result);
      setVideo(file);
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !video) {
      alert("All fields are required.");
      return;
    }
    addLectureHandler(e, id, title, description, video);
    setTitle("");
    setDescription("");
    setVideo(null);
    setVideoPrev(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full h-full bg-white rounded-lg shadow-lg">
        {/* Modal Header */}
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">{courseTitle}</h2>
        </div>

        {/* Modal Content with Flex Layout */}
        <div className="flex h-[calc(100%-8rem)]">
          {/* Lectures Section (75% Width) */}
          <div className="w-3/4 p-4 overflow-y-auto">
            <div className="mb-5">
              <h1 className="text-2xl font-bold">{courseTitle}</h1>
              <h2 className="text-sm font-bold opacity-40">{`#${id}`}</h2>
            </div>

            <h3 className="mb-4 text-lg font-bold">Lectures</h3>

            {/* Render Lectures */}
            {lectures.length > 0 ? (
              lectures.map((lecture, index) => (
                <VideoCard
                  key={lecture._id || index}
                  title={lecture.title}
                  description={lecture.description}
                  num={index + 1}
                  lectureId={lecture._id}
                  courseId={id}
                  deleteButtonHandler={deleteButtonHandler}
                />
              ))
            ) : (
              <p className="text-gray-500">No lectures available.</p>
            )}
          </div>

          {/* Add Lecture Form (25% Width) */}
          <div className="w-1/4 p-4 overflow-y-auto border-l">
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <h3 className="text-lg font-bold">Add Lecture</h3>

              <input
                className="block w-full p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="Lecture Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <input
                className="block w-full p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="Lecture Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <input
                required
                accept="video/mp4"
                type="file"
                className="block w-full p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                onChange={changeVideoHandler}
              />

              {videoPrev && (
                <video
                  controlsList="nodownload"
                  controls
                  src={videoPrev}
                  className="w-full h-auto"
                ></video>
              )}

              <button
                type="submit"
                className="w-full px-4 py-2 text-white bg-purple-500 rounded hover:bg-purple-600"
              >
                Add Lecture
              </button>
            </form>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end p-4 border-t">
          <button
            onClick={closeModal}
            className="px-4 py-2 text-white bg-red-500 rounded hover:bg-red-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseModal;

// VideoCard Component
function VideoCard({ title, description, num, lectureId, courseId, deleteButtonHandler }) {
  return (
    <div className="flex flex-col items-center justify-between mb-4 md:flex-row">
      {/* Lecture Info */}
      <div className="flex-1">
        <h1 className="text-sm font-bold">{`#${num} ${title}`}</h1>
        <p className="text-gray-700">{description}</p>
      </div>

      {/* Delete Button */}
      <button
        onClick={() => deleteButtonHandler(courseId, lectureId)}
        className="px-4 py-2 text-purple-600 bg-gray-100 rounded-md outline-none hover:bg-purple-100"
        aria-label="Delete Lecture"
      >
        <RiDeleteBin7Fill />
      </button>
    </div>
  );
}
