import React from "react";

const Adminheader = () => {
  return (
    <>
      <div>
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img
              className="w-15 ms-2"
              src="https://tse3.mm.bing.net/th/id/OIP.nBwIfauMfjWd0qbnifW7YgHaHa?pid=Api&P=0&h=180"
              alt="logo"
            />
            <h1 className="text-3xl mx-3 font-bold">BOOK STORE</h1>
          </div>
          <div>
            <button className="text-black mx-5 border border-black rounded-2xl p-3 cursor-pointer">
              LogOut
            </button>
          </div>
        </div>
        <div className="bg-gray-800 text-white p-2 text-xl">
          <marquee behavior="" direction="">
            Welcome,Admin!You're all set to manage and monitor the system. Let's
            get to work!
          </marquee>
        </div>
      </div>
    </>
  );
};

export default Adminheader;
