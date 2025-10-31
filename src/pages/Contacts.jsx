import React from "react";
import Header from "../components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPaperPlane, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";


const Contacts = () => {
  return (
    <>
      <Header />
      <div className="text-center mt-8">
        <h2 className="text-3xl">Contacts</h2>
        <p className="ms-15 me-15 mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime at,
          sequi voluptatem eaque expedita incidunt illo repudiandae voluptas
          minima quam omnis voluptatibus porro quas minus odio molestias ea quia
          aliquam? Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          Pariatur amet eveniet dolore repellat harum possimus corporis at
          quisquam corrupti deleniti quo, quidem repudiandae cumque enim,
          impedit ipsam. Dolores, nostrum quia.
        </p>
        <div className="flex justify-around mt-8">
          <div className="flex text-xl">
            <FontAwesomeIcon icon={faLocationDot} />{" "}
            <h6 className="text-xl">
              123 Main Street,Apt 4B, <br /> Anytown,CA 91234
            </h6>
          </div>
          <div className="flex text-xl">
            <FontAwesomeIcon icon={faPhone} />
            <h6 className="text-xl">+91 987456232</h6>
          </div>
          <div className="flex text-xl">
            <FontAwesomeIcon icon={faEnvelope} />
            <h6 className="text-xl">Bookstore@gmail.com</h6>
          </div>
        </div>
        <div className="grid grid-cols-2">
          <div
            className=" p-5 ms-30 mb-5 rounded  mt-5"
            style={{ height: "400px", width: "450px", backgroundColor: "grey" }}
          >
            <h4 className="text-xl text-white mt-3">Send me Message</h4>
            <div>
              <input
                className="bg-white rounded w-full  mt-5"
                type="text"
                placeholder="Name"
              />
              <input
                className="bg-white rounded w-full mt-5"
                type="text "
                placeholder="Email Id"
              />
              <textarea
                className="bg-white rounded w-full mt-5"
                placeholder="Message"
              ></textarea>
            </div>
            <div>
              <button className="bg-black w-full mt-5 h-10 text-white" >SEND <FontAwesomeIcon icon={faPaperPlane} /></button>
            </div>
          </div>
          <div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.793203404306!2d76.93963047477428!3d8.519448591522979!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bb0009c76167%3A0x4f50abbcc52fbd2f!2sLuminar%20Technolab!5e0!3m2!1sen!2sin!4v1758189542196!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{border:"0"}}
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contacts;
