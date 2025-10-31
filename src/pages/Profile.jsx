import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { Card } from "flowbite-react";

import { createBook, getUserBooks, purchaseHistory } from "../services/allApi";
import EditProfile from "../components/EditProfile";
import { baseUrl } from "../services/baseUrl";
import { Link } from "react-router";



const Profile = () => {
  const [userDetails, setUserDetails] = useState({});

  const [sellFlag, setSellFlag] = useState(true);
  const [bookFlag, setBookFlag] = useState(false);
  const [purchaseFlag, setPurchaseFlag] = useState(false);
  const[purchasedHistory,setPurchasedHistory]=useState({})

  const [preview, setPreview] = useState("");
  const [previewList, setPreviewList] = useState([]);
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    imageURL: "",
    noOfPages: 0,
    price: 0,
    abstract: "",
    publisher: "",
    category: "",
    language: "",
    isbn: "",
    bookImages: [],
  });
  // console.log(bookData);

  const [userBooks, setUserBooks] = useState([]);

  useEffect(() => {
    let user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setUserDetails(user);
    }
    loaduserBooks();
    loadBoughtHistory()
  }, []);

  const viewSellBook = () => {
    setSellFlag(true);
    setPurchaseFlag(false);
    setBookFlag(false);
  };

  const viewBookStatus = () => {
    setSellFlag(false);
    setPurchaseFlag(false);
    setBookFlag(true);
  };

  const viewPurchase = () => {
    setSellFlag(false);
    setPurchaseFlag(true);
    setBookFlag(false);
  };

  const handleFileChange = (e) => {
    let imgFile = e.target.files[0];
    console.log(imgFile);
    setPreview(URL.createObjectURL(imgFile));

    setPreviewList([...previewList, URL.createObjectURL(imgFile)]);

    let abookImages = bookData.bookImages;
    abookImages.push(imgFile);

    setBookData({ ...bookData, bookImages: abookImages });
  };

  const handleSubmit = async () => {
    const {
      title,
      author,
      imageURL,
      noOfPages,
      price,
      abstract,
      publisher,
      category,
      language,
      isbn,
      bookImages,
    } = bookData;
    if (
      title == "" ||
      author == "" ||
      imageURL == "" ||
      noOfPages == "" ||
      price == 0 ||
      abstract == "" ||
      publisher == "" ||
      category == "" ||
      language == "" ||
      isbn == "" ||
      bookImages == []
    ) {
      alert("Please Fill The Form");
    } else {
      let token = localStorage.getItem("token");
      let header = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      };

      let reqbody = new FormData();

      for (let key in bookData) {
        if (key !== "bookImages") {
          reqbody.append(key, bookData[key]);
        } else {
          bookData.bookImages.forEach((eachImageFile) => {
            reqbody.append("bookImages", eachImageFile);
          });
        }
      }

      let apiResponse = await createBook(reqbody, header);
      console.log(apiResponse);
      //proceed to api call
    }
  };

  const loaduserBooks = async () => {
    let token = localStorage.getItem("token");

    let reqHeader = { Authorization: `Bearer ${token}` };

    let apiResponse = await getUserBooks(reqHeader);
    setUserBooks(apiResponse.data);
  };

  const loadBoughtHistory=async()=>{
    let token = localStorage.getItem("token");

    let reqHeader = { Authorization: `Bearer ${token}` };

    let apiResponse =await purchaseHistory(reqHeader)
    
    setPurchasedHistory(apiResponse.data)

  }

  return (
    <>
      <Header />
      <div>
        <div className="bg-black h-40"></div>
        <div
          style={{ width: "250px", marginTop: "-140px", marginLeft: "80px" }}
        >
          <img
            className="profile w-50"
            src="https://static.vecteezy.com/system/resources/previews/008/149/271/large_2x/user-icon-for-graphic-design-logo-website-social-media-mobile-app-ui-illustration-free-vector.jpg"
            alt=""
          />
        </div>
        <div className="flex justify-between mx-10">
          <div className="flex m-2">
            <h2 className="text-3xl">
              {userDetails ? userDetails.userName : "User"}
            </h2>{" "}
            <img
              className="w-10"
              src="https://www.pngall.com/wp-content/uploads/8/Verification-Blue-Tick-PNG.png"
              alt=""
            />
          </div>

          <div>
            <EditProfile />{" "}
          </div>
        </div>

        <div className="mx-25 mt-8">
          <p className="text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore,
            exercitationem? Vel incidunt doloribus culpa dolor reprehenderit
            pariatur rerum, autem inventore deleniti obcaecati omnis quas! Modi
            vel distinctio natus nisi molestiae?Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Fugiat molestias autem voluptates
            omnis, sit pariatur laboriosam maiores. Maxime praesentium
            necessitatibus error, consectetur cumque vero, reiciendis aliquid
            ipsam blanditiis nam veritatis.
          </p>
        </div>
        <div className="flex justify-center gap-2 mt-10 ">
          <button onClick={viewSellBook} className="border p-2 cursor-pointer">
            Sell Books
          </button>
          <button
            onClick={viewBookStatus}
            className="border p-2 cursor-pointer"
          >
            Book Status
          </button>
          <button onClick={viewPurchase} className="border p-2 cursor-pointer">
            Purchase History
          </button>
        </div>

        {/* //truthy operator */}
        {sellFlag && (
          <div className="mx-60 bg-gray-500 text-center p-5 mt-10 text-white">
            <h1 className="text-2xl">Book Details</h1>
            <div className="flex justify-center gap-5 mt-10">
              <div>
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, title: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-5"
                  type="text"
                  placeholder="Title"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, author: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-5"
                  type="text"
                  placeholder="Author"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, noOfPages: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-5"
                  type="number"
                  placeholder="No Of Pages"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, imageURL: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-5"
                  type="text"
                  placeholder="Image URL"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, price: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-5"
                  type="number"
                  placeholder="Price"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, disountPrice: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-5"
                  type="number"
                  placeholder="Discount Price"
                />

                <textarea
                  onChange={(e) =>
                    setBookData({ ...bookData, abstract: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-5"
                  name=""
                  id=""
                  placeholder="Abstract"
                ></textarea>
              </div>
              <div>
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, publisher: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-5"
                  type="text"
                  placeholder="Publisher"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, language: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-5"
                  type="text"
                  placeholder="Language"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, isbn: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-5"
                  type="text"
                  placeholder="ISBN"
                />
                <input
                  onChange={(e) =>
                    setBookData({ ...bookData, category: e.target.value })
                  }
                  className="bg-white text-gray-600 p-2 w-100 block mb-3"
                  type="text"
                  placeholder="Category"
                />
                <label htmlFor="imageInput">
                  <input
                    onChange={(e) => handleFileChange(e)}
                    style={{ visibility: "hidden" }}
                    type="file"
                    accept="image/png,image/jpg,image/jpeg"
                    id="imageInput"
                  />
                  <img
                    style={{ width: "200px", marginLeft: "100px" }}
                    src={
                      preview
                        ? preview
                        : "https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png"
                    }
                    alt=""
                  />
                </label>

                <div className="flex mt-4 gap-2">
                  {preview
                    ? previewList?.map((eachPreview) => (
                        <img className="w-25" src={eachPreview} alt="Preview" />
                      ))
                    : ""}
                  {previewList?.length < 3 && previewList.length > 1 ? (
                    <label htmlFor="imageInput">
                      <input
                        onChange={(e) => handleFileChange(e)}
                        style={{ visibility: "hidden" }}
                        type="file"
                        accept="image/png,image/jpg,image/jpeg"
                        id="imageInput"
                      />
                      <img
                        className="w-25"
                        src="https://uxwing.com/wp-content/themes/uxwing/download/video-photography-multimedia/add-image-photo-icon.png"
                        alt=""
                      />
                    </label>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={handleSubmit}
              className="bg-green-600 p-3 text-white mt-4 rounded-xl"
            >
              Add Book
            </button>
          </div>
        )}
        {bookFlag && (
          <div className="mx-50 ">
            {userBooks?.length > 0 ? (
              <div className="grid grid-cols-3 gap-3">
                {userBooks?.map((eachBooks) => (
                  <Card
                    className="max-w-sm p-2"
                    imgAlt="Meaningful alt text for an image that is not purely decorative"
                    imgSrc={`${baseUrl}/uploads/${eachBooks.uploadedImages[0]}`}
                  >
                    <h5 className="text-2xl text-center font-bold  text-gray-900">
                      {eachBooks?.title}{" "}
                    </h5>
                    <h6 className="text-2xl text-center font-bold  text-gray-900">{eachBooks?.price}</h6>
                    <p className="font-normal truncate text-gray-700 ">
                      {eachBooks?.abstract}{" "}
                    </p>
                    <Link
                        to={`/view-books/${eachBooks._id}`}
                        className="bg-blue-600 w-25 p-2 rounded-xl text-white justify-center"
                      >
                        View More
                      </Link>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="mx-40 text-center">
                <div className="grid grid-cols-3 gap-35">
                  <div></div>
                  <div>
                    <img
                      style={{ width: "300px" }}
                      src="https://i.pinimg.com/originals/5b/f0/a3/5bf0a3e0601d35349c5451fa52138ea6.gif"
                      alt=""
                    />
                    <h1 className="text-2xl text-gray-600">
                      No Book Added Yet
                    </h1>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        {purchaseFlag && (
          <div className="mx-40 text-center">
            {purchasedHistory?.length > 0 ? (
                        <div className="grid gap-2 grid-cols-4">
                          {purchasedHistory?.map((eachPurchase) => (
                            <div>
                              <div className="mt-5 w-70 p-3 shadow-xl/30 rounded">
                                <div className="p-3">
                                  <img
                                  className="h-80 w-70"
                                    src={`${baseUrl}/uploads/${eachPurchase.uploadedImages[0]}`}
                                    alt="book"
                                  />
                                  <div>
                                    <p className="text-xl font-bold text-center truncate">
                                      {eachPurchase.title}
                                    </p>
                                    <p>{eachPurchase.price}</p>
                                  </div>
                                  
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ):<div className="grid grid-cols-3 gap-35">
              <div></div>
              <div>
                <img
                  style={{ width: "300px" }}
                  src="https://i.pinimg.com/originals/5b/f0/a3/5bf0a3e0601d35349c5451fa52138ea6.gif"
                  alt=""
                />
                <h1 className="text-2xl text-gray-600">
                  No Purchases Made Yet
                </h1>
              </div>
            </div>}
          </div>
        )}
      </div>
    </>
  );
};

export default Profile;
