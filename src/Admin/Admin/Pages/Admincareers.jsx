import React, { use, useEffect, useState } from "react";
import Adminheader from "../Components/Adminheader";
import Adminside from "../Components/Adminside";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import {
  addNewJob,
  deleteJob,
  getAllJobs,
  viewApplicants,
} from "../../../services/allApi";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { baseUrl } from "../../../services/baseUrl";

const Admincareers = () => {
  const [showJob, setShowJob] = useState(true);
  const [jobs, setJobs] = useState([]);

  const [openModal, setOpenModal] = useState(false);

  const[applicants,setapplicants]=useState([])

  const [jobDetails, setJobDetails] = useState({
    jobTitle: "",
    jobLocation: "",
    jobType: "",
    salary: 0,
    qualification: "",
    experience: 0,
    jobDescription: "",
  });

  useEffect(() => {
    loadJobs();
    loadApplicants();
  }, []);

  const loadJobs = async () => {
    let token = localStorage.getItem("token");
    let reqHeader = { Authorization: `Bearer ${token}` };

    let apiResponse = await getAllJobs(reqHeader);
    setJobs(apiResponse.data);
  };

  const addJob = async () => {
    if (
      jobDetails.jobTitle == "" ||
      jobDetails.jobLocation == "" ||
      jobDetails.jobType == "" ||
      jobDetails.salary == "" ||
      jobDetails.qualification == "" ||
      jobDetails.experience == "" ||
      jobDetails.jobDescription == ""
    ) {
      alert("Please Fill The Form");
    } else {
      let token = localStorage.getItem("token");
      let reqHeader = { Authorization: `Bearer ${token}` };

      let apiResponse = await addNewJob(jobDetails, reqHeader);
      if (apiResponse.status == 201) {
        alert("Successfully Created");
        loadJobs();
      } else {
        alert("Error Occured");
      }

      setOpenModal(false);
    }
  };

  const loadApplicants = async () => {
    let token = localStorage.getItem("token");
    let reqHeader = { Authorization: `Bearer ${token}` };

    let apiResponse = await viewApplicants(reqHeader);
    setapplicants(apiResponse.data);
  };

  const onDeleteClick = async (id) => {
    let token = localStorage.getItem("token");
    let reqHeader = { Authorization: `Bearer ${token}` };

    let apiResponse = await deleteJob(id, reqHeader);
    if (apiResponse.status == 200) {
      alert("successfully deleted");
      loadJobs();
    } else {
      alert("Error Occured");
    }
  };

  return (
    <>
      <Adminheader />
      <div className="grid grid-cols-[1fr_5fr]">
        <div>
          <Adminside />
        </div>
        <div>
          <h2 className="text-center text-2xl mt-5">Careers</h2>
          <div className="flex justify-center gap-5 mt-10">
            <button
              onClick={() => setShowJob(true)}
              className="border p-2 cursor-pointer"
            >
              Job Posts
            </button>
            <button
              onClick={() => setShowJob(false)}
              className="border p-2 cursor-pointer"
            >
              View Applicants
            </button>
          </div>
          {showJob ? (
            <div className="mx-10 mt-10">
              <div className="flex justify-between">
                <div className="flex">
                  <input
                    className="border  border-gray-300 w-70"
                    type="text"
                    placeholder=" Search By Title"
                  />
                  <button className="p-2  bg-blue-800 text-white">
                    search
                  </button>
                </div>
                <div>
                  <button
                    onClick={() => setOpenModal(true)}
                    className="bg-green-800 text-white p-2 rounded"
                  >
                    Add Job+
                  </button>
                </div>
              </div>
              {jobs?.length > 0 ? (
                <div className=" mt-20">
                  <div className="border mx-40 p-4 mb-8">
                    {jobs?.map((eachJob) => (
                      <div>
                        <div className="flex">
                          <div>
                            <h1 className="text-2xl">{eachJob?.jobTitle}</h1>
                            <hr className="mt-4 w-3xl" />
                          </div>
                          <div className="ms-8">
                            <button
                              onClick={() => onDeleteClick(jobs._id)}
                              className="p-3 rounded bg-red-800 text-white text-xl"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        <div>
                          <div className="flex mt-8 text-xl text-blue-700">
                            <FontAwesomeIcon icon={faLocationDot} />
                            <h1>{eachJob?.jobLocation}</h1>
                          </div>
                          <h1 className=" mt-2">
                            Job Type :{eachJob?.jobType}
                          </h1>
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
                </div>
              ) : (
                <h1 className="text-center text-blue-400 text-3xl">
                  No Jobs Added
                </h1>
              )}
            </div>
          ) : (
            <div>
              <table style={{ width: "80vw" }} className="border mt-10 mx-10">
                <thead className="bg-blue-300">
                  <th>Sl</th>
                  <th>Job Title</th>
                  <th>Qualification</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Cover Letter</th>
                  <th>Resume</th>
                </thead>
                {applicants?.length>0?<tbody>
                  {applicants?.map((eachApplicants,index)=>(
                    <tr><td>{index+1}</td>
                    <td>{eachApplicants.jobTitle}</td>
                  <td>{eachApplicants.qualification}</td>
                  <td>{eachApplicants.email}</td>
                  <td>{eachApplicants.phone}</td>
                  <td> {eachApplicants.coverLetter}</td>
                  <td><a href={`${baseUrl}/uploads/${eachApplicants.resume}`}>Download</a></td></tr>))}</tbody>:<h1>No Applicants</h1>}
              </table>
            </div>
          )}
        </div>
      </div>
      <div>
        <div>
          <Modal
            className="w-120 py-5"
            show={openModal}
            onClose={() => setOpenModal(false)}
          >
            <ModalHeader>
              <h1 className="  text-blue-900 font-bold text-2xl">
                Application Form
              </h1>
            </ModalHeader>
            <ModalBody>
              <div className="mx-8">
                <input
                  onChange={(e) =>
                    setJobDetails({ ...jobDetails, jobTitle: e.target.value })
                  }
                  value={jobDetails?.jobTitle}
                  className="text-gray-600 p-2 rounded w-full mt-2 border"
                  type="text"
                  placeholder="Job Title"
                />
                <input
                  onChange={(e) =>
                    setJobDetails({
                      ...jobDetails,
                      jobLocation: e.target.value,
                    })
                  }
                  value={jobDetails?.jobLocation}
                  className="text-gray-600 p-2 rounded w-full mt-2  border"
                  type="text"
                  placeholder="Location"
                />
                <input
                  onChange={(e) =>
                    setJobDetails({ ...jobDetails, jobType: e.target.value })
                  }
                  value={jobDetails?.jobType}
                  className="text-gray-600 p-2 rounded w-full mt-2 border"
                  type="text"
                  placeholder="Job Type"
                />
                <input
                  onChange={(e) =>
                    setJobDetails({ ...jobDetails, salary: e.target.value })
                  }
                  value={jobDetails?.salary}
                  className="text-gray-600 p-2 rounded w-full mt-2 border"
                  type="text"
                  placeholder="Salary "
                />
                <input
                  onChange={(e) =>
                    setJobDetails({
                      ...jobDetails,
                      qualification: e.target.value,
                    })
                  }
                  value={jobDetails?.qualification}
                  className="text-gray-600 p-2 rounded w-full mt-2 border"
                  type="text"
                  placeholder="Qualification"
                />
                <input
                  onChange={(e) =>
                    setJobDetails({ ...jobDetails, experience: e.target.value })
                  }
                  value={jobDetails?.experience}
                  className="text-gray-600 p-2 rounded w-full mt-2 border"
                  type="text"
                  placeholder="Experience"
                />
                <textarea
                  onChange={(e) =>
                    setJobDetails({
                      ...jobDetails,
                      jobDescription: e.target.value,
                    })
                  }
                  value={jobDetails?.jobDescription}
                  className="text-gray-600 p-2 rounded w-full mt-2 border"
                  placeholder="Description"
                  name=""
                  id=""
                ></textarea>
              </div>
            </ModalBody>
            <ModalFooter className="flex justify-end gap-5">
              <Button className="bg-amber-700 text-white p-2 rounded-xl">
                Reset
              </Button>
              <Button
                onClick={addJob}
                className="bg-green-600 text-white p-2 rounded-xl"
              >
                Add
              </Button>
            </ModalFooter>
          </Modal>
        </div>
      </div>
    </>
  );
};

export default Admincareers;
