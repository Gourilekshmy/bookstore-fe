import React, { useEffect, useState } from "react";
import Adminheader from "../Components/Adminheader";
import Adminside from "../Components/Adminside";
import { getAllbooks, getAllUsers } from "../../../services/allApi";
import { baseUrl } from "../../../services/baseUrl";

const Adminbook = () => {
  const [showBook, setShowBooks] = useState(true);
  const [searchKey, setSearchKey] = useState("");
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadBooks();
  }, [searchKey]);


  useEffect(() => {
    loadUsers();
  }, []);

  const loadBooks = async () => {
    let token = localStorage.getItem("token");
    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    let apiResponse = await getAllbooks(reqHeader, searchKey);
    setBooks(apiResponse.data);
  };

  const loadUsers = async () => {
    let token = localStorage.getItem("token");
    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    let apiResponse = await getAllUsers(reqHeader);
    setUsers(apiResponse.data);
  };

  return (
    <>
      <Adminheader />
      <div className="grid grid-cols-[1fr_5fr]">
        <div>
          <Adminside />
        </div>
        <div>
          <h1 className="text-center text-2xl mt-4">All Books</h1>
          <div className="flex justify-center my-5 gap-5 text-xl">
            <button
              onClick={() => setShowBooks(true)}
              className="border p-2 cursor-pointer"
            >
              All Books
            </button>
            <button
              onClick={() => setShowBooks(false)}
              className="border p-2 cursor-pointer"
            >
              All users
            </button>
          </div>
          {showBook ? (
            <>
              <div className="text-center">
                <input
                  onChange={(e) => setSearchKey(e.target.value)}
                  type="text"
                  placeholder="Search Books...."
                  className="p-2 w-85 rounded bg-gray-700 text-white"
                />
              </div>
              <div>
                {books?.length > 0 ? (
                  <div className="mx-6 grid gap-2 grid-cols-4 mt-3">
                    {books?.map((eachBook) => (
                      <div className="w-70 p-3 shadow-xl/30 rounded">
                        <img
                          className="h-80 w-70"
                          src={`${baseUrl}/uploads/${eachBook.uploadedImages[0]}`}
                          alt=""
                        />
                        <h2 className="text-center  text-blue-400">
                          {eachBook.author}
                        </h2>
                        <h2 className="text-center text-xl truncate">
                          {eachBook.title}
                        </h2>
                        <h2 className="text-center text-blue-700">
                          {eachBook.price}
                        </h2>
                      </div>
                    ))}
                  </div>
                ) : (
                  <h1>No Books Added</h1>
                )}
              </div>
            </>
          ) : (
            <div>
              {users?.length > 0 ? (
                <div className="mx-6 grid gap-2 grid-cols-3">
                  {users?.map((eachUser,index) => (
                    <div key={index} className="p-2 bg-gray-300 rounded-xl">
                      <h2 className="text-amber-900 text-xl">
                        Id : {eachUser._id}
                      </h2>
                      <div className="flex">
                        <img
                          className="w-20"
                          src="https://cdn0.iconfinder.com/data/icons/communication-line-10/24/account_profile_user_contact_person_avatar_placeholder-1024.png"
                          alt=""
                        />
                        <div className="mt-3 ms-4 text-xl ">
                          <h2>{eachUser.userName}</h2>
                          <h2>{eachUser.email}</h2>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <h1>No Users Found</h1>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Adminbook;
