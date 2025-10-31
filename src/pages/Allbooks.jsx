import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import { Link } from "react-router";
import { getAllbooks } from "../services/allApi";
import { Card } from "flowbite-react";
import { baseUrl } from "../services/baseUrl";
import { AuthContext } from "../context/authContext";

const Allbooks = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [category, setCategory] = useState([]);
  const [books, setBooks] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [duplicateBooks, setDuplicatedBooks] = useState([]);

  const { token } = useContext(AuthContext);

  useEffect(() => {
    if (token) {
      setIsLoggedIn(true);
      getBooks();
    }
  }, []);

  const getBooks = async (search) => {
    try {
      
      let reqHeader = { Authorization: `Bearer ${token}` };

      let apiResponse;
      if (search) {
        apiResponse = await getAllbooks(reqHeader, searchKey);
      } else {
        apiResponse = await getAllbooks(reqHeader, "");
      }
      let data = apiResponse.data;
      setBooks(data);
      setDuplicatedBooks(data);

      let categories = [];

      data.forEach((eachBook) => {
        if (!categories.includes(eachBook.category)) {
          categories.push(eachBook.category);
        }
      });

      setCategory(categories);

      console.log(categories);
    } catch (error) {
      console.log(error);
    }
  };

  const filterBooks = (cat) => {
    let filteredBooks = duplicateBooks.filter(
      (eachBook) => eachBook.category == cat
    );
    console.log(filteredBooks);

    setBooks(filteredBooks);
  };

  return (
    <>
      <Header />
      {/*  */}
      {isLoggedIn ? (
        <div>
          <div>
            <h1 className="text-center text-3xl mt-3">Collections</h1>
          </div>
          <div className="flex justify-center my-4">
            <input
              onChange={(e) => setSearchKey(e.target.value)}
              className="border border-gray-700 bg-white ml-15"
              style={{ width: "350px" }}
              type="text"
              placeholder=" Search By Title"
            />
            <button onClick={getBooks} className="bg-blue-900 text-white p-2">
              Search
            </button>
          </div>
          <div className="mx-15 grid grid-cols-[1fr_5fr] gap-10">
            <div>
              <h1 className="text-2xl my-3">Filters</h1>
              {/* <div>
                <input type="radio" id="fiction" className="mx-2 my-3" />
                <label className="text-xl" htmlFor="fiction">
                  Literary Fiction
                </label>
                <br />

                <input type="radio" id="philosophy" className="mx-2 my-3" />
                <label className="text-xl" htmlFor="philosophy">
                  Philosophy
                </label>
                <br />

                <input type="radio" id="thriller" className="mx-2 my-3" />
                <label className="text-xl" htmlFor="thriller">
                  Thriller
                </label>
                <br />

                <input type="radio" id="romance" className="mx-2 my-3" />
                <label className="text-xl" htmlFor="romance">
                  Romance
                </label>
                <br />

                <input type="radio" id="horror" className="mx-2 my-3" />
                <label className="text-xl" htmlFor="horror">
                  Horror
                </label>
                <br />

                <input type="radio" id="auto" className="mx-2 my-3" />
                <label className="text-xl" htmlFor="auto">
                  Auto/Biography
                </label>
                <br />

                <input type="radio" id="help" className="mx-2 my-3" />
                <label className="text-xl" htmlFor="help">
                  Self-Help
                </label>
                <br />

                <input type="radio" id="politics" className="mx-2 my-3" />
                <label className="text-xl" htmlFor="politics">
                  Politics
                </label>
                <br />

                <input type="radio" id="no-filter" className="mx-2 my-3" />
                <label className="text-xl" htmlFor="no-filter">
                  No-filter
                </label>
                <br />
              </div> */}
              {category?.map((eachCategory, index) => (
                <div>
                  <input
                    onChange={() => filterBooks(eachCategory)}
                    type="radio"
                    id={index}
                    name="category"
                    className="mx-2 my-3"
                  />
                  <label className="text-xl" htmlFor={index}>
                    {eachCategory}
                  </label>
                </div>
              ))}
            </div>

            <div>
              {books.length > 0 ? (
                <div className="grid grid-cols-3 gap-4">
                  {/* <div className="w-70 p-3 shadow-xl/30 rounded mb-5">
                <img
                  className="h-80 w-70"
                  src="https://cdn.britannica.com/21/182021-050-666DB6B1/book-cover-To-Kill-a-Mockingbird-many-1961.jpg?w=300"
                  alt="book"
                />
                <div>
                  <p className="text-xl text-center my-2 font-bold text truncate">
                    To Kill a Mockingbird
                  </p>
                  <button className="bg-blue-900 text-white text-center p-2 w-60 ms-2">
                    View Book
                  </button>
                </div>
              </div> */}
                  {books?.map((eachBook, index) => (
                    <Card
                      key={index}
                      className="max-w-sm p-5"
                      imgAlt="Meaningful alt text for an image that is not purely decorative"
                      imgSrc={`${baseUrl}/uploads/${eachBook.uploadedImages[0]}`}
                    >
                      <h5 className="text-2xl text-center font-bold text-gray-900">
                        {eachBook.title}
                      </h5>
                      <p className="font-normal truncate text-gray-700">
                        {eachBook.abstract}
                      </p>

                      <Link
                        to={`/view-books/${eachBook._id}`}
                        className="bg-blue-600 w-25 p-2 rounded-xl text-black"
                      >
                        View More
                      </Link>
                    </Card>
                  ))}
                </div>
              ) : (
                <h1 className="text-center text-red-700 text-xl">
                  No Books Found
                </h1>
              )}
            </div>
          </div>
          <div></div>
        </div>
      ) : (
        <div className="flex justify-center">
          <div>
            {" "}
            <img
              src="https://cdn.dribbble.com/users/2288370/screenshots/7199414/login.gif"
              alt=""
            />
            <h2 className="text-2xl text-center mb-3">
              Please{" "}
              <Link to={"/login"} className="text-blue-700 underline">
                Login
              </Link>{" "}
              To Explore More
            </h2>
          </div>{" "}
        </div>
      )}
    </>
  );
};

export default Allbooks;
