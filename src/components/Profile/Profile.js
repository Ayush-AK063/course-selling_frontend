import React, { useEffect, useState } from "react";
import { RiDeleteBin7Fill } from "react-icons/ri";
import { Link } from "react-router-dom";
// import courseimage from "../../assets/images/IMG-20230606-WA0025.jpg";
import defaultimage from "../../assets/images/default_avatar.jpg";
import { useDispatch, useSelector } from "react-redux";
import { updateProfilePicture } from "../../redux/actions/profile";
import { cancelSubscription, loadUser } from "../../redux/actions/user";
import toast from "react-hot-toast";
import { removeFromPlaylist } from "../../redux/actions/user";

const Profile = ({ user }) => {
  const [profileImage, setProfileImage] = useState(""); // Default profile image
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (user?.avatar?.url) {
      setProfileImage(user.avatar.url);
    }
  }, [user]);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const dispatch = useDispatch();

  const { loading, message, error } = useSelector((state) => state.profile);
  const {
    loading: subscriptionLoading,
    message: subscriptionMessage,
    error: subscriptionError,
  } = useSelector((state) => state.subscription);

  const changeImageSubmitHandler = async (e, newImage) => {
    e.preventDefault();
    if (!newImage) {
      alert("Please select an avatar image");
      return;
    }
    const myForm = new FormData();

    myForm.append("file", newImage);

    await dispatch(updateProfilePicture(myForm));
    dispatch(loadUser());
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

    if (subscriptionError) {
      toast.error(subscriptionError);
      dispatch({ type: "clearError" });
    }
    if (subscriptionMessage) {
      toast.success(subscriptionMessage);
      dispatch({ type: "clearMessage" });
      dispatch(loadUser());
    }
  }, [dispatch, error, message, subscriptionError, subscriptionMessage]);

  const removeFromPlaylistHandler = async (id) => {
    await dispatch(removeFromPlaylist(id));
    dispatch(loadUser());
  };

  const cancelSubscriptionHandler = async () => {
    await dispatch(cancelSubscription());
    dispatch(loadUser());
  };

  return (
    <div className="flex min-h-[90vh] justify-center">
      <div className="container px-16 py-8">
        <h1 className="m-4 text-2xl font-bold uppercase">Profile</h1>

        <div className="flex flex-col items-center justify-start md:flex-row md:space-x-16">
          <div className="flex flex-col items-center">
            <img
              src={profileImage || defaultimage}
              className="rounded-full w-36 h-36 md:w-48 md:h-48"
              alt="Avatar"
            />
            <button
              isLoading={loading}
              onClick={openModal}
              className="my-2 text-yellow-400"
            >
              Change Photo
            </button>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <div className="flex">
              <p className="mr-2 font-bold">Name</p>
              <p>{user?.name || ""}</p>
            </div>
            <div className="flex">
              <p className="mr-2 font-bold">Email</p>
              <p>{user?.email || ""}</p>
            </div>
            <div className="flex">
              <p className="mr-2 font-bold">Created At</p>
              <p>{user?.createdAt?.split("T")[0] || ""}</p>
            </div>

            {user?.role !== "admin" && (
              <div className="flex items-center">
                <p className="mr-2 font-bold">Subscription</p>
                {user?.subscription?.status === "active" ? (
                  <button
                    onClick={cancelSubscriptionHandler}
                    disabled={subscriptionLoading}
                    className={`py-1 my-2 ${subscriptionLoading ? 'opacity-50 cursor-not-allowed' : ''} text-yellow-500 rounded-md`}
                  >
                    {subscriptionLoading ? 'Cancelling...' : 'Cancel Subscription'}
                  </button>
                ) : (
                  <Link to="/subscribe">
                    <button className="px-2 py-1 my-2 bg-yellow-400 rounded-md">
                      Subscribe
                    </button>
                  </Link>
                )}
              </div>
            )}

            <div className="flex flex-col items-center md:flex-row">
              <Link to="/updateprofile" className="p-2 md:p-0">
                <button className="px-2 py-1 mr-2 bg-gray-200 rounded-md">
                  Update Profile
                </button>
              </Link>

              <Link to="/changepassword" className="p-2 md:p-0">
                <button className="px-2 py-1 bg-gray-200 rounded-md">
                  Change Password
                </button>
              </Link>
            </div>
          </div>
        </div>

        <h1 className="my-8 text-lg font-bold">Playlist</h1>
        {user?.playlist?.length > 0 && (
          <div className="flex flex-col items-center md:flex-row">
            {user?.playlist?.map((element) => (
              <div
                className="flex flex-col items-center w-48 m-2"
                key={element.course}
              >
                <img
                  className="object-contain w-full"
                  src={element.poster}
                  alt="course-img"
                />
                <div className="flex">
                  <Link to={`/course/${element.course}`}>
                    <button className="px-1 py-2 text-yellow-500">
                      Watch Now
                    </button>
                  </Link>

                  <button
                    onClick={() => removeFromPlaylistHandler(element.course)}
                    className="p-1 m-2 bg-gray-200 rounded-md"
                  >
                    <RiDeleteBin7Fill />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {isOpen && (
          <ChangePhotoBox
            changeImageSubmitHandler={changeImageSubmitHandler}
            closeModal={closeModal}
            openModal={openModal}
            isLoading={loading}
          />
        )}
      </div>
    </div>
  );
};

export default Profile;

function ChangePhotoBox({ closeModal, changeImageSubmitHandler, loading }) {
  const [imageFile, setImageFile] = useState(null);
  const [imagePrev, setImagePrev] = useState(null);

  const changeImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend = () => {
      setImagePrev(reader.result);
      setImageFile(file);
    };
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-[90%] bg-white rounded-lg shadow-lg md:w-1/3">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">Change Photo</h2>
        </div>
        <div className="p-4">
          <form onSubmit={(e) => changeImageSubmitHandler(e, imageFile)}>
            <div className="flex flex-col">
              {imagePrev && (
                <div className="flex justify-center my-4">
                  <img
                    src={imagePrev}
                    alt="Preview"
                    className="object-cover w-24 h-24 border-2 border-gray-300 rounded-full"
                  />
                </div>
              )}
              <input
                id="chooseAvatar"
                required
                accept="image/*"
                type="file"
                className="block w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                onChange={changeImage}
              />
              <button
                type="submit"
                className="px-4 py-2 mt-4 text-white bg-yellow-500 rounded hover:bg-yellow-600"
                isLoading={loading}
              >
                Submit
              </button>
            </div>
          </form>
        </div>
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
}
