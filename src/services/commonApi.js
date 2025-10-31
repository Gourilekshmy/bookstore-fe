import axios from "axios";

const commonApi = async(reqmethod, url, reqbody,reqHeader)=>{

let configObj = {
  method: reqmethod,
  url: url,
  data: reqbody,
  headers:reqHeader
};

return await axios(configObj)
  .then((res) => {
    return res;
  })
  .catch((err) => {
    return err;
  });
}

export default commonApi
