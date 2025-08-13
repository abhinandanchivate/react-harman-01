import {
  CREATE_PROFILE,
  GET_PROFILE,
  PROFILE_ERROR,
  UPDATE_PROFILE,
} from "./types";

const initialState = {
  currentProfile: null,
  loading: true,
  error: null,
  profiles: [],
};

export default (state = initialState, { type, payload }) => {
  switch (type) {
    case UPDATE_PROFILE:
    case CREATE_PROFILE:
    case GET_PROFILE:
      return { ...state, currentProfile: payload };
    case PROFILE_ERROR:
      console.log(payload);
      return {
        ...state,
        error: payload,
        currentProfile: null,
        loading: false,
      };

    default:
      return state;
  }
};
