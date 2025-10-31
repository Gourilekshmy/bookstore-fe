import {
  faFacebook,
  faInstagram,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button, Dropdown, DropdownItem } from "flowbite-react";
import { AuthContext } from "../context/authContext";


const{logoutUser}=useContext(AuthContext)

const Header = () => {
  const [isLoggined, setLoggined] = useState(false);
  const [userDetails, setUserDetails] = useState({});
  const navigate = useNavigate();
  const [logout, setLogout] = useState(false);

  useEffect(() => {
    let token = localStorage.getItem("token");
    if (token) {
      setLoggined(true);
    } else {
      setLoggined(false);
    }
    let user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserDetails(user);
    } else {
      setUserDetails({});
    }
  }, [logout]);

  const onLogoutClick = () => {
    logoutUser()
    setLogout(true);
    navigate("/");
  };

  return (
    <>
      <div>
        <div className="flex justify-between items-center">
          <img
            className="w-20 ms-2"
            src="https://tse3.mm.bing.net/th/id/OIP.nBwIfauMfjWd0qbnifW7YgHaHa?pid=Api&P=0&h=180"
            alt="logo"
          />
          <h1 className="text-4xl font-bold">BOOK STORE</h1>
          <div>
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faXTwitter} />
            <FontAwesomeIcon icon={faFacebook} />
            {isLoggined ? (
              <div className="relative">
                <img
                  className="rounded-full w-10 absolute"
                  src={userDetails?.profile}
                  alt="Profile"
                />
                <Dropdown
                  label="Options"
                  dismissOnClick={false}
                  className="text-transparent"
                >
                  <DropdownItem>
                    <Link to={"/profile"}>Profile</Link>
                  </DropdownItem>
                  <Button onClick={onLogoutClick} className="text-gray-600">
                    LogOut
                  </Button>
                </Dropdown>
              </div>
            ) : (
              <Link
                to={"/login"}
                className="text-black mx-5 border border-black rounded-2xl p-3 cursor-pointer"
              >
                Login
              </Link>
            )}
          </div>
        </div>
        <div className="bg-black">
          <ul className="text-white flex p-4 justify-center gap-5">
            <li>
              <Link to={"/"}>Home</Link>{" "}
            </li>
            <li>
              <Link to={"/my-books"}>Book</Link>
            </li>
            <li>
              <Link to={"/career"}>Careers</Link>
            </li>
            <li>
              <Link to={"/contacts"}>Contacts</Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header;
