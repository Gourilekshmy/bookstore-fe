import { faUser } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { createUser, googleLogin, loginUser } from "../services/allApi";
import { ToastContainer, toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "../context/authContext";

const { saveToken } = useContext(AuthContext);

const Auth = ({ insideRegister }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const registerUser = async () => {
    try {
      let apiResponse = await createUser(formData);
      if (apiResponse.status == 201) {
        toast("Successfully Registered!");
      } else {
        toast(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
    setFormData({
      userName: "",
      email: "",
      password: "",
    });
  };

  const loginBtnClick = async () => {
    try {
      let apiResponse = await loginUser(formData);
      if (apiResponse.status == 200) {
        toast("Successfully LoggedIn!");
        console.log(apiResponse);
        localStorage.setItem("token", apiResponse.data.token);
        localStorage.setItem("user", JSON.stringify(apiResponse.data.user));

        if (apiResponse.data.user.email == "admin@gmail.com") {
          //navigate to admin home
          navigate("/admin-home");
        } else {
          //navigate to user home
          navigate("/");
        }
      }
    } catch (error) {
      toast(apiResponse.response.data.message);
    }
  };

  const handleGAuthDecode = async (googleToken) => {
    const decoded = jwtDecode(googleToken);
    console.log(decoded);

    let reqBody = {
      userName: decoded.name,
      email: decoded.email,
      profile: decoded.picture,
    };

    let apiResponse = await googleLogin(reqBody);
    if (apiResponse.status == 200 || apiResponse.status == 201) {
      // localStorage.setItem("token", apiResponse.data.token);
      saveToken(apiResponse.data.token)
      localStorage.setItem("user", JSON.stringify(apiResponse.data.user));

      navigate("/");
    } else {
      toast(apiResponse.response.data.message);
    }
  };

  return (
    <>
      <div id="auth-bg">
        <div className="text-center pt-30">
          <h1 className="font-bold" style={{ fontSize: "50px" }}>
            Book Store
          </h1>
          <div className="grid grid-cols-3 mt-13">
            <div></div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                className="bg-black p-3 rounded-2xl"
                style={{ height: "400px", width: "400px" }}
              >
                <div className="text-white text-4xl mt-2">
                  <FontAwesomeIcon icon={faUser} />
                </div>
                {insideRegister ? (
                  <h3 className="text-white text-3xl mt-3">Register</h3>
                ) : (
                  <h3 className="text-white text-2xl mt-3">Login</h3>
                )}
                <div>
                  {insideRegister ? (
                    <input
                      value={formData.userName}
                      onChange={(e) =>
                        setFormData({ ...formData, userName: e.target.value })
                      }
                      className="w-sm rounded mt-3 bg-white"
                      type="text"
                      placeholder=" UserName"
                    />
                  ) : (
                    ""
                  )}
                  <div>
                    <input
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-sm rounded mt-4 bg-white"
                      type="text"
                      placeholder=" Email"
                    />
                  </div>
                  <input
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    className="w-sm rounded mt-5 bg-white"
                    type="text"
                    placeholder=" Password"
                  />
                </div>
                <div>
                  {insideRegister ? (
                    <button
                      onClick={registerUser}
                      className="bg-green-800 text-white p-2 rounded-xl mt-5"
                    >
                      Register
                    </button>
                  ) : (
                    <button
                      onClick={loginBtnClick}
                      className="bg-green-800 text-white p-2 rounded-xl mt-5"
                    >
                      Login
                    </button>
                  )}
                </div>
                <h5 className="text-white text-xl mt-3">
                  - - - - - - - -or- - - - - - - -
                </h5>
                {/* google auth */}
                <GoogleLogin
                  className="mx-5"
                  onSuccess={(credentialResponse) => {
                    console.log(credentialResponse);
                    handleGAuthDecode(credentialResponse.credential);
                  }}
                  onError={() => {
                    console.log("Login Failed");
                  }}
                />
                ;
                {insideRegister ? (
                  <p className="text-xl text-white mt-3">
                    {" "}
                    Already User?{" "}
                    <Link
                      className="no-underline text-blue-900 "
                      to={"/login "}
                    >
                      Click here to Login
                    </Link>
                  </p>
                ) : (
                  <p className="text-xl text-white ">
                    {" "}
                    Are you a user?{" "}
                    <Link
                      className="no-underline text-blue-900 "
                      to={"/register"}
                    >
                      Click here to Register
                    </Link>
                  </p>
                )}
              </div>
            </div>
            <div></div>
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default Auth;
