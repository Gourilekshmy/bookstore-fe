import React from "react";
import { Link } from "react-router";
import Adminbook from "../Pages/Adminbook";
import Admincareers from "../Pages/Admincareers";
import Adminsettings from "../Pages/Adminsettings";
import Adminhome from "../Pages/Adminhome";

Link;

const Adminside = () => {
  return (
    <>
      <div className="bg-blue-300 h-200">
        <div className="mx-10 p-4">
          <img
            src="https://thumbs.dreamstime.com/b/profile-photo-placeholder-icon-design-blue-icon-avatar-placeholder-user-interface-design-profile-photo-placeholder-icon-design-251107517.jpg"
            alt=""
          />

          <h2 className="my-3 text-xl text-white text-center">User Name</h2>

          <ul className="mt-10 ">
            <li>
              <Link to={"/admin-home"} className="text-white cursor-pointer">
                Home
              </Link>
            </li>
            <li>
              <Link to={"/admin-books"} className="text-white cursor-pointer">
                All Books/Users
              </Link>
            </li>
            <li>
              <Link to={"/admin-careers"} className="text-white cursor-pointer">
                Careers
              </Link>
            </li>
            <li className="text-white cursor-pointer">
              <Link to={"/admin-settings"}>Settings</Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Adminside;
