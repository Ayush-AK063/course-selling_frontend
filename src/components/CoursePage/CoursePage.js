import React, { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCourseLectures } from "../../redux/actions/course";
import Loader from "../Layout/Loader/Loader";

const CoursePage = ({ user }) => {
  const [LectureNumber, setLectureNumber] = useState(0);

  const { lectures, loading } = useSelector((state) => state.course);

  const dispatch = useDispatch();
  const params = useParams();

  useEffect(() => {
    dispatch(getCourseLectures(params.id));
  }, [dispatch, params.id]);

  if (
    user.role !== "admin" &&
    (user.subscription === undefined || user.subscription.status !== "active")
  ) {
    return <Navigate to={"/subscribe"} />;
  }

  return loading ? (
    <Loader />
  ) : (
    <div className="h-[90vh] md:h-full">
      {
        lectures && lectures.length > 0 ? (
            <>
            <div className="flex flex-col md:flex-row">
        <video
          className="w-full h-auto p-8 rounded-sm shadow-sm md:w-3/4"
          controls
          autoPlay
        >
          <source src={lectures[LectureNumber]?.video?.url} type="video/mp4" />
        </video>

        <div className="flex flex-col">
          {lectures.map((element, index) => (
            <button
              onClick={() => {
                setLectureNumber(index);
              }}
              key={element._id}
              className="w-full m-0 py-[1rem] px-[7rem]"
              style={{ borderBottom: "1px solid rgba(0,0,0,0.2)" }}
            >
              <p noOfLines={1}>
                #{index + 1} {element.title}
              </p>
            </button>
          ))}
        </div>
      </div>

      <h1
        className="m-4 text-3xl font-bold"
        children={`#${LectureNumber + 1} ${lectures[LectureNumber].title}`}
      />

      <h1 className="mx-4 my-2 text-2xl font-bold">Description</h1>
      <p className="mx-4 my-2" children={lectures[LectureNumber].discription} />
            </>
        ) : (
            <h1 className="text-3xl font-bold">No Lectures</h1>
        )
      }
    </div>
  );
};

export default CoursePage;
