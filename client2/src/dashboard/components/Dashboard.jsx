import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCurrentProfileAction } from "../../profile/redux/profileAction";
import { Link } from "react-router-dom";

const Dashboard = () => {
  // useDispatch
  const dispatch = useDispatch();
  // useSelector
  const { user } = useSelector((state) => state.authReducer);
  const { currentProfile } = useSelector((state) => state.profileReducer);
  useEffect(() => {
    dispatch(getCurrentProfileAction());
  }, [dispatch]);

  return (
    <>
      Welcome {user?.name} Dashboard
      <>
        {currentProfile ? (
          <>
            {/* <DashboardActions />
            <Experience experience={currentProfile?.experience ?? []} />
            <Education education={currentProfile?.education ?? []} /> */}
            <>user profile</>
            <Link to="/profile/edit" className="btn btn-primary my-1">
              Edit Profile
            </Link>
            <div className="my-2">
              <button className="btn btn-danger" onClick={() => dispatch()}>
                <i className="fas fa-user-minus" /> Delete My Account
              </button>
            </div>
            <Link to="/profile/edit" className="btn btn-primary my-1">
              Edit Profile
            </Link>
          </>
        ) : (
          <>
            <p>You have not yet set up a profile, please add some info</p>
            <Link to="/profile/create" className="btn btn-primary my-1">
              Create Profile
            </Link>
          </>
        )}{" "}
      </>
    </>
  );
  //{user?.name} will help us from fallback to null
  // orcrashing the app.
};

export default Dashboard;
/**
 * | Form          | Signature              | When it runs                       | Typical use                          |
| ------------- | ---------------------- | ---------------------------------- | ------------------------------------ |
| Every render  | `useEffect(fn)`        | After **every** commit             | Sync something with the DOM/logging  |
| Mount/unmount | `useEffect(fn, [])`    | Once on mount → cleanup on unmount | Subscriptions, timers, one-time init |
| On changes    | `useEffect(fn, [a,b])` | On mount and when **a/b** change   | Fetching, recomputing derived data   |

 */
