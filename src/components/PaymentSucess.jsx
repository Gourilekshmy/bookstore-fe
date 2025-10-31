import React from 'react'

const PaymentSucess = () => {
  return (
    <div>
        <h1 className='text-center text-green-400 text-3xl font-bold my-10'>Payment Success</h1>
        <div className='grid grid-cols-3 my-10'>
            <div></div>
            <div>< img className='ms-20' src="https://bitspanindia.com/WL-CNT/main/assest/img/success.gif" alt="" /></div>
            <div></div>
        </div>
        {/* <img className='w-full' src="https://i.pinimg.com/originals/e8/06/52/e80652af2c77e3a73858e16b2ffe5f9a.gif" alt="" /> */}
    </div>
  )
}

export default PaymentSucess