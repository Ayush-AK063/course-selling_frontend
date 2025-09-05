import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { buySubscription } from "../../redux/actions/user";
import { server } from "../../redux/store";
import { toast } from "react-hot-toast";
import logo from "../../assets/images/default_avatar.jpg";

const Subscribe = ({ user }) => {
  const dispatch = useDispatch();
  const [key, setKey] = useState("");

  const { loading, error, subscriptionId } = useSelector(
    (state) => state.subscription
  );

  const { error: courseError } = useSelector(
    (state) => state.course
  );

  const subscribeHandler = async () => {
    const {
      data: { key },
    } = await axios.get(`${server}/getrazorpaykey`);

    setKey(key);
    dispatch(buySubscription());
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch({ type: "clearError" });
    }
    if (courseError) {
      toast.error(courseError);
      dispatch({ type: "clearError" });
    }
    if (subscriptionId) {
      const openPopUp = () => {
        const options = {
          key,
          name: "Course Bundler",
          description: "Get access to all premium content",
          image: logo,
          subscription_id: subscriptionId,
          callback_url: `${server}/paymentverification`,
          prefill: {
            name: user.name,
            email: user.email,
            contact: "",
          },
          notes: {
            address: "AK Groupz pvt ltd",
          },
          theme: {
            color: "#FFC800",
          },
        };

        const razor = new window.Razorpay(options);
        razor.open();
      };
      openPopUp();
    }
  }, [dispatch, error, subscriptionId, key, user.name, user.email, courseError]);

  return (
    <div className="flex items-center justify-center w-full h-full p-8 bg-gray-100">
      <div className="container max-w-sm p-4 bg-white rounded-lg shadow-lg">
        <h1 className="my-4 text-3xl font-bold text-center">Welcome</h1>

        <div className="flex flex-col rounded-lg shadow-lg item-stretch">
          <div className="p-4 bg-yellow-400 rounded-t-lg">
            <p className="text-black">Pro Pack - ₹299.00</p>
          </div>
          <div className="p-4">
            <div className="flex flex-col items-center justify-center px-8 mt-4 space-y-8">
              <p className="text-center">
                Join Pro Pack and get access to all content.
              </p>
              <h1 className="font-bold">₹299 only/-</h1>
            </div>

            <button
              className="w-full p-2 my-8 bg-yellow-400 rounded-lg "
              onClick={subscribeHandler}
              isLoading={loading}
            >
              Buy Now
            </button>
          </div>

          <div className="p-4 rounded-b-lg bg-neutral-500 ">
            <div className="text-sm text-white uppercase">
              100% refund cancellation
            </div>
            <p className="text-xs text-white">*Terms & Condition Apply</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
