import { setAlert } from "../../core/redux/coreActions";
import {
  createOrUpdateProfile,
  getCurrentUserProfile,
} from "../services/profile.service";
import { GET_PROFILE, PROFILE_ERROR } from "./types";

export const getCurrentProfileAction = () => async (dispatch) => {
  try {
    const response = await getCurrentUserProfile();
    console.log("inside the profile action");
    dispatch({
      type: GET_PROFILE,
      payload: response,
    });
    console.log("after dispatch");
  } catch (error) {
    console.log("action profile ", JSON.stringify(error.response));
    dispatch({
      type: PROFILE_ERROR,
      payload: error,
    });
  }
};
export const createProfile =
  (formData, edit = false) =>
  async (dispatch) => {
    try {
      // Call service layer (axios call handled in profile.service.js)
      const data = await createOrUpdateProfile(formData);

      dispatch({
        type: GET_PROFILE,
        payload: data,
      });

      dispatch(
        setAlert(edit ? "Profile Updated" : "Profile Created", "success")
      );
    } catch (err) {
      // Handle validation errors array if present
      if (err.errors) {
        err.errors.forEach((error) => dispatch(setAlert(error.msg, "danger")));
      }

      dispatch({
        type: PROFILE_ERROR,
        payload: { msg: err.statusText, status: err.status },
      });
    }
  };
