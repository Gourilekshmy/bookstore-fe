import { faFacebook, faInstagram, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
faLinkedin

const Footer = () => {
  return (
    <>
      <div className="bg-blue-950 p-5 text-white grid grid-cols-3 gap-5">
        <div className="ms-15  mt-3 mb-5">
          <h2 className="text-3xl">About US</h2>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsam
            consectetur vero illo debitis. Sint quo omnis laborum natus modi
            fugiat blanditiis quos, fuga qui nihil id magnam eius. Quisquam, in.
          </p>
        </div>
        <div className="ms-25 mt-3 mb-5">
          <h2 className="text-2xl">NEWSLETTER</h2>
          <h3 className="text-xl mb-3">Stay Updated</h3>
          <div>          <input className="bg-white text-black h-8" type="text" placeholder=" Email ID " />
</div>
        </div>
        <div className=" mt-3 mb-5">
          <h1 className="text-2xl">Follow Us</h1>
          <h3>Let us be Social</h3>
          <div>
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faXTwitter} />
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faLinkedin} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
