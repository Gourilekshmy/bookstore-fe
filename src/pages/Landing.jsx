import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import "./Landing.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { getHomeBooks } from "../services/allApi";
import { baseUrl } from "../services/baseUrl";

const Landing = () => {
  const [bookData, setBookData] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    let apiResponse = await getHomeBooks();
    
    let data = apiResponse.data;
    setBookData(data)
  };
  return (
    <>
      <Header />
      <div>
        <div id="welcome" className="text-center grid grid-cols-[3fr_2fr_3fr] ">
          <div></div>
          <div className="align text-center">
            <h1 className="text-4xl text-white pt-60">Wonderful Gifts</h1>
            <h2 className="mt-3 text-2xl text-white">
              Give Your Family and Friends a Book
            </h2>
            <input
              className="form-control flex justify-center border-amber-50 h-10  rounded-xl bg-white mt-10 "
              style={{
                display: "flex",
                justifyContent: "center",
                width: "420px",
              }}
              type="text"
              placeholder="  Search Books.. "
            />
            {/* <FontAwesomeIcon icon={faMagnifyingGlass} /> */}
          </div>
          <div></div>
        </div>
        <div className="text-center mt-5">
          <h3 className="text-2xl">New Collections</h3>
          <h1 className="text-3xl">Explore Our Latest Collections</h1>

          {bookData?.length > 0 ? (
            <div className="grid gap-2 grid-cols-4">
              {bookData?.map((eachBook) => (
                <div>
                  <div className="mt-5 w-70 p-3 shadow-xl/30 rounded">
                    <div className="p-3">
                      <img
                      className="h-80 w-70"
                        src={`${baseUrl}/uploads/${eachBook.uploadedImages[0]}`}
                        alt="book"
                      />
                      <div>
                        <p className="text-xl font-bold text-center truncate">
                          {eachBook.title}
                        </p>
                        <p>{eachBook.price}</p>
                      </div>
                      
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <h1>No Books Found</h1>
          )}

          <button className="text-white bg-blue-800 p-2 mt-5 rounded  hover:bg-violet-700">
            Explore More
          </button>
        </div>
        <div className="grid grid-cols-2 gap-5 mt-25">
          <div className="ms-40 ">
            <h3 className="text-center text-2xl">FEATURED AUTHORS</h3>
            <h1 className="text-center text-3xl mb-5">
              Captivates with every word
            </h1>
            <p className="justify-text">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ratione
              perferendis laborum aliquam nostrum, in, consequuntur assumenda
              sapiente accusantium voluptas nam voluptatibus culpa molestiae
              quis itaque. Harum quod molestiae similique rem?
            </p>
            <p className="justify-text">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Porro,
              facere. Praesentium labore asperiores excepturi, nulla deleniti
              cum alias quibusdam qui molestias minus dignissimos dolorum, eaque
              quo inventore quia, iure earum!
            </p>
          </div>
          <div>
            <img
              className="h-90 ms-40"
              src="https://headshots-inc.com/wp-content/uploads/2021/04/author-headshots.jpg"
              alt="author"
            />
          </div>
        </div>
        <div className="testimonies flex justify-center items-center flex-col mt-20">
          <h2 className="mb-3 text-xl">TESTIMONIALS</h2>
          <h1 className="mb-3 text-3xl ">See What Others Are Saying</h1>
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.oWksGAZ5UpGCPAELBax2OQHaEc?pid=Api&P=0&h=180"
            alt="user"
          />
          <h3 className="text-2xl">Treesa Joseph</h3>
          <p className="text-justify ms-40 me-40 mt-2 mb-5">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas, in?
            Quia itaque pariatur vitae enim? Delectus eius dicta quibusdam
            nostrum voluptate! Incidunt assumenda error iusto nihil animi quos
            quibusdam modi. Lorem ipsum dolor sit amet consectetur adipisicing
            elit. Eligendi quo vitae quaerat obcaecati quisquam aliquid tempora
            doloremque dolor assumenda architecto, dolores consectetur esse
            omnis animi, id debitis ipsam fuga autem!
          </p>
        </div>
      </div>
    </>
  );
};

export default Landing;
