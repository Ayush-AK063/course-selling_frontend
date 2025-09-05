import { server } from "../store";
import axios from "axios";

export const contactUs = (Name, Email, Message) => async (dispatch) => {
  try {
    dispatch({ type: "contactRequest" });

    const { data } = await axios.post(
      `${server}/contact`,
      {name: Name, email: Email, message: Message},
      {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );

    dispatch({ type: "contactSuccess", payload: data?.message });
  } catch (error) {
    dispatch({
      type: "contactFail",
      payload: error?.response?.data?.message,
    });
  }
};

export const courseRequest = (Name, Email, Course) => async (dispatch) => {
    try {
      dispatch({ type: "courseRequestRequest" });
  
      const { data } = await axios.post(
        `${server}/courserequest`,
        {name:Name, email:Email, course:Course},
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
  
      dispatch({ type: "courseRequestSuccess", payload: data?.course });
    } catch (error) {
      dispatch({
        type: "courseRequestFail",
        payload: error?.response?.data?.message,
      });
    }
  };
