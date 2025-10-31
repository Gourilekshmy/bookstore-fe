import React, { useEffect } from "react";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { updateProfile } from "../services/allApi";

const EditProfile = () => {
  const [openModal, setOpenModal] = useState(false);
  const [userDetails, setUserDetails] = useState({});
  const [pswd, setPswd] = useState("");
  const [reapedPswd, setRepeatedPswd] = useState("");
  const [preview, setPreview] = useState("");
  const [token, setToken] = useState("");
  const [id, setId] = useState("");

  const handleFileChange = (file) => {
    console.log(file);
    setUserDetails({ ...userDetails, profile: file });
    let url = URL.createObjectURL(file);
    setPreview(url);
  };

  useEffect(() => {
    let user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserDetails(user);
      setId(user._id)
    }
    let token1 = localStorage.getItem("token");
    setToken(token1);
  }, []);

  const handleSave = async () => {
    if (pswd == reapedPswd) {
      let reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      setUserDetails({ ...userDetails, password: pswd });
      
      if (preview) {
        //proceed as formdata

        let reqbody = new FormData();

        for (let key in userDetails) {
          reqbody.append(key, userDetails[key]);
        }

        let apiResponse = await updateProfile(reqbody, reqHeader, id);
        console.log(apiResponse);
      } else {
        //proceed as jsondata

        let { bio, email, password, profile, userName } = userDetails;

        let apiResponse = await updateProfile(
          { bio, email, password, profile, userName },
          reqHeader,
          id
        );
        console.log(apiResponse);
      }
      alert("Successfully Saved");
    } else {
      alert("Password Mismatched");
    }
  };

  return (
    <>
      <div>
        <button
          onClick={() => setOpenModal(true)}
          className="border border-blue-500 text-blue-500 text-xl rounded p-2 "
        >
          <FontAwesomeIcon icon={faPenToSquare} /> Edit
        </button>
        {/* <Button onClick={() => setOpenModal(true)}>Toggle modal</Button> */}
        <Modal
          className="w-150 "
          show={openModal}
          onClose={() => setOpenModal(false)}
        >
          <div className="mx-20 my-10">
            <ModalHeader>
              <h1 className="text-3xl decoration-solid">Edit Profile</h1>
            </ModalHeader>
            <ModalBody>
              <div className="space-y-6">
                <div>
                  <label htmlFor="img">
                    <input
                      onChange={(e) => handleFileChange(e.target.files[0])}
                      accept="image/png,image/jpeg,image/jpg"
                      style={{ display: "none" }}
                      type="file"
                      id="img"
                    />
                    {preview ? (
                      <img src={preview} alt="" />
                    ) : (
                      <img
                        className="w-35"
                        src="https://static.vecteezy.com/system/resources/previews/016/916/479/non_2x/placeholder-icon-design-free-vector.jpg"
                        alt=""
                      />
                    )}
                  </label>
                </div>
                <div>
                  <input
                    onChange={(e) =>
                      setUserDetails({
                        ...userDetails,
                        userName: e.target.value,
                      })
                    }
                    type="text"
                    placeholder="UserName"
                    className="block border w-80 bg-gray-400 rounded p-2 mt-2"
                    value={userDetails?.userName}
                  />
                </div>
                <div>
                  <input
                    onChange={(e) =>
                      setUserDetails({ ...userDetails, email: e.target.value })
                    }
                    type="text"
                    placeholder="Email"
                    className="block border w-80 bg-gray-400 rounded p-2 mt-2"
                    value={userDetails?.email}
                  />
                </div>
                <div>
                  <input
                    onChange={(e) => setPswd(e.target.value)}
                    value={userDetails?.password}
                    type="password"
                    placeholder="New Password"
                    className="block border w-80 rounded bg-gray-400 p-2 mt-2"
                  />
                </div>
                <div>
                  <input
                    value={userDetails?.password}
                    onChange={(e) => setRepeatedPswd(e.target.value)}
                    type="password"
                    placeholder="Repeat New Password"
                    className="block border w-80 rounded bg-gray-400 p-2 mt-2"
                  />
                </div>
                <textarea
                  onChange={(e) =>
                    setUserDetails({ ...userDetails, bio: e.target.value })
                  }
                  name=""
                  id=""
                  placeholder="Bio"
                  className="block border w-80 bg-gray-400 rounded p-2 mt-2"
                  value={userDetails?.bio}
                ></textarea>
              </div>
            </ModalBody>
            <ModalFooter>
              <Button className="bg-black p-3 mt-5" onClick={handleSave}>
                Submit
              </Button>
              <Button
                className="bg-black p-3 mt-5 ms-5"
                onClick={() => setOpenModal(false)}
              >
                Decline
              </Button>
            </ModalFooter>
          </div>
        </Modal>
      </div>
    </>
  );
};

export default EditProfile;
