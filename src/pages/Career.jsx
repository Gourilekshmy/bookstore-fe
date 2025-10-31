import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faSquareArrowUpRight,
} from "@fortawesome/free-solid-svg-icons";
import { addNewJob, applyJob, getAllJobs } from "../services/allApi";

const Career = () => {
  const [showModal, setShowModal] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [applicantData, setApplicantData] = useState({
    fullName: "",
    jobTitle: "",
    qualification: "",
    email: "",
    phone: "",
    coverLetter: "",
    resume: "",
  });

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    let token = localStorage.getItem("token");
    let reqHeader = { Authorization: `Bearer ${token}` };

    let apiResponse = await getAllJobs(reqHeader);
    setJobs(apiResponse.data);
  };

  const showModalFn = async (jobTitle) => {
    setApplicantData({ ...applicantData, jobTitle: jobTitle });
    setShowModal(true);
  };

  const onApplyClick = async () => {
    if (
      applicantData.jobTitle == "" ||
      applicantData.fullName == "" ||
      applicantData.qualification == "" ||
      applicantData.phone == "" ||
      applicantData.email == "" ||
      applicantData.coverLetter == "" ||
      applicantData.resume == ""
    ) {
      alert("Please Fill the Form");
    } 
    else {
      let reqHeader = {
        "Content-Type": "multipart/form-data",
      };
      let reqbody = new FormData();

      for (let key in applicantData) {
        reqbody.append(key, applicantData[key]);
      }
      let apiResponse = await applyJob(reqbody, reqHeader);

      if (apiResponse.status == 201) {
        alert("successfully Applied");
      } else {
        alert("something went wrong");
      }
      setShowModal(false);
    }
  };

  return (
    <>
      <Header />
      <div>
        <div className="text-center mt-10">
          <h2 className="text-3xl">Careers</h2>
          <p className="text-justify ms-40 me-40 mt-4 ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime at,
            sequi voluptatem eaque expedita incidunt illo repudiandae voluptas
            minima quam omnis voluptatibus porro quas minus odio molestias ea
            quia aliquam? Lorem ipsum dolor sit amet consectetur, adipisicing
            elit. Pariatur amet eveniet dolore repellat harum possimus corporis
            at quisquam corrupti deleniti quo, quidem repudiandae cumque enim,
            impedit ipsam. Dolores, nostrum quia.
          </p>
        </div>
        <h1 className="text-3xl ms-20 mt-15">Current Openings.....</h1>
        <div className="grid grid-cols-3 mt-5">
          <div></div>
          <div className="flex">
            <input
              className="border border-gray-700 bg-white ml-15"
              style={{ width: "400px" }}
              type="text"
              placeholder="Search By Title"
            />
            <button className="bg-green-900 text-white p-2">Search</button>
          </div>
        </div>
        <div className=" mt-10">
          {jobs?.length > 0 ? (
            <div className="border mx-70 p-4 mb-8">
              {jobs?.map((eachJob) => (
                <div>
                  <div className="flex">
                    <div>
                      <h1 className="text-2xl">{eachJob?.jobTitle} </h1>
                      <hr className="mt-4 w-3xl" />
                    </div>
                    <div className="ms-8">
                      <button
                        onClick={() => showModalFn(eachJob.jobTitle)}
                        className="p-3 rounded bg-blue-800 text-white text-xl"
                      >
                        Apply
                        <FontAwesomeIcon icon={faSquareArrowUpRight} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex mt-8 text-xl text-blue-700">
                      <FontAwesomeIcon icon={faLocationDot} />
                      <h1>{eachJob?.jobLocation}</h1>
                    </div>
                    <h1 className=" mt-2">Job Type :{eachJob?.jobType}</h1>
                    <h1 className=" mt-2">Salary : {eachJob?.salary}</h1>
                    <h1 className=" mt-2">
                      Qualification : {eachJob?.qualification}
                    </h1>
                    <h1 className=" mt-2">
                      Experience : {eachJob?.experience}
                    </h1>
                    <div>
                      <p className=" mt-2">{eachJob?.jobDescription}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <h1 className="text-center text-2xl">No Jobs Found</h1>
          )}
        </div>
      </div>
      {showModal ? (
        <div
          open={showModal}
          onClose={() => setShowModal(false)}
          className="relative z-10"
        >
          <div
            transition
            className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
          />

          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <div>
                <div className="flex justify-between w-2xl bg-gray-700 text-white p-3">
                  <h2>Application Form</h2>
                  <button
                    className="cursor-pointer"
                    onClick={() => setShowModal(false)}
                  >
                    Close
                  </button>
                </div>
                <div className=" w-2xl bg-white text-gray-600 p-3 ">
                  <div>
                    <input
                      className="border rounded p-2"
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          jobTitle: e.target.value,
                        })
                      }
                      value={applicantData.jobTitle}
                      type="text"
                      placeholder="Job Title"
                    />
                  </div>
                  <div className="flex justify-evenly mt-2">
                    {" "}
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          fullName: e.target.value,
                        })
                      }
                      value={applicantData.fullName}
                      className="border rounded p-2"
                      type="text"
                      placeholder=" Full Name"
                    />
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          qualification: e.target.value,
                        })
                      }
                      value={applicantData.qualification}
                      className="border rounded p-2"
                      type="text"
                      placeholder="Qualification"
                    />
                  </div>
                  <div className="flex justify-evenly mt-5">
                    {" "}
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          email: e.target.value,
                        })
                      }
                      value={applicantData.email}
                      className="border rounded p-2"
                      type="text"
                      placeholder="Email Id"
                    />
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          phone: e.target.value,
                        })
                      }
                      value={applicantData.phone}
                      className="border rounded p-2"
                      type="text"
                      placeholder="Phone Number"
                    />
                  </div>
                  <div>
                    <textarea
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          coverLetter: e.target.value,
                        })
                      }
                      value={applicantData.coverLetter}
                      className="border w-110 mt-5 rounded"
                      name=""
                      id=""
                      placeholder="Cover Letter"
                    ></textarea>
                  </div>
                  <div className="mb-10 mt-3">
                    <label htmlFor="">Resume :</label>
                    <br />
                    <input
                      onChange={(e) =>
                        setApplicantData({
                          ...applicantData,
                          resume: e.target.files[0],
                        })
                      }
                      className="border rounded"
                      type="file"
                    />
                  </div>
                </div>
                <div className="bg-gray-300 flex justify-end p-2 gap-5">
                  <button
                    onClick={onApplyClick}
                    className="bg-amber-400 rounded p-2"
                  >
                    Submit
                  </button>
                  <button className="bg-blue-400 rounded p-2">Reset</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default Career;
