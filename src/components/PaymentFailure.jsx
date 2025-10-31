import React from "react";

const PaymentFailure = () => {
  return (
    <div>
      <h1 className="text-center text-red-600 text-3xl mt-20 text-bold">
        Payment Failed
      </h1>
      <div className="grid grid-cols-3 mb-30">
        <div></div>
        <div>
          {" "}
          <img
            src="https://i0.wp.com/nrifuture.com/wp-content/uploads/2022/05/comp_3.gif?fit=800%2C600&ssl=1"
            alt=""
          />
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default PaymentFailure;
