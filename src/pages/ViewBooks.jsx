import React, { useEffect, useState } from "react";
import { getSingleBook, makePayment } from "../services/allApi";
import { Link, useParams } from "react-router";
import { baseUrl } from "../services/baseUrl";
import { loadStripe } from "@stripe/stripe-js";

const ViewBooks = () => {
  const [bookDetails, setBookDetails] = useState({});
  let { id } = useParams();
  useEffect(() => {
    getBookDetails();
  }, []);
  const getBookDetails = async () => {
    let token = localStorage.getItem("token");
    let reqHeader = { Authorization: `Bearer ${token}` };
    let apiResponse = await getSingleBook(id, reqHeader);
    console.log(apiResponse);
    setBookDetails(apiResponse.data);
  };

  const buyBook = async () => {
    const stripe = await loadStripe(
      "pk_test_51SNUjxF54I8A8fUSzQV62Gf85rPPPk9oaK5OgFfpNQhS2XfBA8y3h3A1RjGVcBipBgqHbOZyfHIAINV729206Z0h00l2qTywPv"
    );

    let token = localStorage.getItem("token");
    let reqHeader = {
      Authorization: `Bearer ${token}`,
    };
    let reqbody = {
      bookDetails: bookDetails,
    };
    let apiResponse = await makePayment(reqbody, reqHeader);
    if (apiResponse.status == 200) {
      let session = apiResponse.data.session;

      window.location.href = session.url;
    } else { 
      console.log("error Occured");
    }
  };

  return (
    <>
      <div className="mx-30 my-30 border p-5">
        <h1 className="text-center text-4xl ">{bookDetails?.title}</h1>
        <h2 className="text-center text-2xl text-blue-500 italic">
          {bookDetails?.author}
        </h2>
        <div className="grid grid-cols-[1fr_5fr]">
          <div className="image">
            <img
              src={`${baseUrl}/uploads/${bookDetails?.uploadedImages?.[0]}`}
              alt="Image of Book"
            />
          </div>
          <div className="mt-10 mx-10">
            <div className="flex justify-between ">
              <h2>Publisher : {bookDetails?.publisher}</h2>
              <h2>Language : {bookDetails?.language}</h2>
              <h2>NoOfPage : {bookDetails?.noOfPages}</h2>
            </div>
            <div className="flex justify-between mt-10 ">
              <h2>Seller Mail : {bookDetails?.userMail}</h2>
              <h2>Real Price : {bookDetails?.price}</h2>
              <h2>ISBN : {bookDetails?.isbn}</h2>
            </div>
            <p className="mt-10 font-bold ">{bookDetails.abstract}</p>
            <div className="flex justify-end gap-5">
              <Link
                to={"/my-books"}
                className="bg-blue-600 rounded-xl text-white p-2 "
              >
                {" "}
                Go Back{" "}
              </Link>
              <Link
                onClick={buyBook}
                className="bg-green-600 rounded-xl text-white p-2"
              >
                {" "}
                Buy Book
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewBooks;
