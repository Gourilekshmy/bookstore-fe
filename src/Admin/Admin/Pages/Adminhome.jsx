import React from "react";
import Adminheader from "../Components/Adminheader";
import Adminside from "../Components/Adminside";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBook, faUsers, faUserTie } from "@fortawesome/free-solid-svg-icons";

const Adminhome = () => {
  return (
    <>
      <Adminheader />
      <div className="grid grid-cols-[1fr_5fr]">
        <div>
          <Adminside />
        </div>
        <div>
          <div className="flex justify-evenly mt-10">
            <div className="box bg-blue-900 rounded flex items-center justify-center text-xl text-white">
              <FontAwesomeIcon className="text-4xl mx-2" icon={faBook} />
              <div className="text-center">
                <h2> Total Number of Books</h2>
                <h2>100+</h2>
              </div>
            </div>
            <div className="box bg-green-900 rounded flex items-center justify-center text-xl text-white">
              <FontAwesomeIcon className="text-4xl mx-2"  icon={faUsers} />
              <div className="text-center">
                <h2> Total Number of Users</h2>
                <h2>100+</h2>
              </div>
            </div>
            <div className="box bg-yellow-600 rounded flex items-center justify-center text-xl text-white">
              <FontAwesomeIcon className="text-4xl mx-2"  icon={faUserTie} />
              <div className="text-center">
                <h2>Total Number of Employees</h2>
                <h2>100+</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Adminhome;
