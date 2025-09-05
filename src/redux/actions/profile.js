import { server } from "../store";
import axios from "axios";

export const updateProfile = (name, email) => async (dispatch) => {
  try {
    dispatch({ type: "updateProfileRequest" });

    const { data } = await axios.put(
      `${server}/updateprofile`,
      { name, email },
      {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );

    dispatch({ type: "updateProfileSuccess", payload: data?.message });
  } catch (error) {
    dispatch({
      type: "updateProfileFail",
      payload: error?.response?.data?.message,
    });
  }
};

export const updateProfilePicture = (formdata) => async (dispatch) => {
  try {
    dispatch({ type: "updateProfileRequest" });

    const { data } = await axios.put(
      `${server}/updateprofilepicture`,
      formdata,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      }
    );

    dispatch({ type: "updateProfilePictureSuccess", payload: data?.message });
  } catch (error) {
    dispatch({
      type: "updateProfilePictureFail",
      payload: error?.response?.data?.message,
    });
  }
};

export const changePassword =(oldPassword, newPassword) => async (dispatch) => {
    try {
      dispatch({ type: "changePasswordRequest" });

      const { data } = await axios.put(
        `${server}/changepassword`,
        { oldPassword, newPassword },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      dispatch({ type: "changePasswordSuccess", payload: data?.message });
    } catch (error) {
      dispatch({
        type: "changePasswordFail",
        payload: error?.response?.data?.message,
      });
    }
  };


export const forgetPassword = email => async (dispatch) => {
    try {
      dispatch({ type: "ForgetPasswordRequest" });

      const { data } = await axios.post(
        `${server}/forgetpassword`,
        { email },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      dispatch({ type: "ForgetPasswordSuccess", payload: data?.message });
    } catch (error) {
      dispatch({
        type: "ForgetPasswordFail",
        payload: error?.response?.data?.message,
      });
    }
  };


export const resetPassword =(token, password) => async (dispatch) => {
    try {
      dispatch({ type: "ResetPasswordRequest" });

      const { data } = await axios.put(
        `${server}/resetpassword/${token}`,
        { password },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      dispatch({ type: "ResetPasswordSuccess", payload: data?.message });
    } catch (error) {
      dispatch({
        type: "ResetPasswordFail",
        payload: error?.response?.data?.message,
      });
    }
  };
