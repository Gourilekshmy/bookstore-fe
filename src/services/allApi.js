import { baseUrl } from "./baseUrl";
import commonApi from "./commonApi";

export const createUser = async (reqbody) => {
  return await commonApi("post", `${baseUrl}/register`, reqbody);
};

export const loginUser = async (reqbody) => {
  return await commonApi("post", `${baseUrl}/login`, reqbody);
};

export const googleLogin = async (reqbody) => {
  return await commonApi("post", `${baseUrl}/googleAuth`, reqbody);
};

export const createBook = async (reqbody, header) => {
  return await commonApi("post", `${baseUrl}/createBooks`, reqbody, header);
};

export const getAllbooks = async (reqHeader, searchKey) => {
  return await commonApi(
    "get",
    `${baseUrl}/getAllbooks/?search=${searchKey}`,
    "",
    reqHeader
  );
};

export const getHomeBooks = async () => {
  return await commonApi("get", `${baseUrl}/getHomeBooks`, "");
};

export const updateProfile = async (reqbody, reqHeader, id) => {
  return await commonApi(
    "put",
    `${baseUrl}/${id}/updateUser`,
    reqbody,
    reqHeader
  );
};

export const getUserBooks = async (reqHeader) => {
  return await commonApi("get", `${baseUrl}/getUserBooks`, "", reqHeader);
};

export const getSingleBook = async (id, reqHeader) => {
  return await commonApi(
    "get",
    `${baseUrl}/${id}/getSingleBook`,
    "",
    reqHeader
  );
};

export const getAllUsers = async (reqHeader) => {
  return await commonApi("get", `${baseUrl}/allUsers`, "", reqHeader);
};

export const getAllJobs = async (reqHeader,searchKey) => {
  return await commonApi("get", `${baseUrl}/getAllJobs?search=${searchKey}`, "", reqHeader);
};

export const addNewJob = async (reqbody, reqHeader) => {
  return await commonApi("post", `${baseUrl}/createJob`, reqbody, reqHeader);
};

export const deleteJob = async (id, reqHeader) => {
  return await commonApi("delete", `${baseUrl}/${id}/deleteJob`, {}, reqHeader);
};

export const applyJob = async (reqbody, reqHeader) => {
  return await commonApi(
    "post",
    `${baseUrl}/addApplication`,
    reqbody,
    reqHeader
  );
};

export const viewApplicants =async(reqHeader)=>{
  return await commonApi ('get',`${baseUrl}/viewApplication`,"",reqHeader)
}

export const makePayment=async(reqbody,reqHeader)=>{
  return await commonApi('put',`${baseUrl}/makePayment`,reqbody,reqHeader)
}

export const purchaseHistory=async(reqHeader)=>{
  return await commonApi('get',`${baseUrl}/purchase-history`,"",reqHeader)
}