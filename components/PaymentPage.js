"use client";
import React, { useState } from "react";
import Script from "next/script";
import { initiate } from "@/actions/useractions";
import { useSession } from "next-auth/react";
const PaymentPage = ({ username }) => {
  const { data: session } = useSession();
  const [paymentform, setpaymentform] = useState({
  name: "",
  message: "",
  amount: "",
});

  const handleChange = (e) => {
  setpaymentform({ ...paymentform, [e.target.name]: e.target.value });
};


  // const pay = async (amount) => {
  //   if (typeof window === "undefined" || !window.Razorpay) {
  //     alert("Razorpay SDK not loaded yet. Please wait a moment.");
  //     return;
  //   }

  //   let a = await initiate(amount, username, paymentform);
  //   let orderId = a.id;
  //   const options = {
  //     key: process.env.NEXT_PUBLIC_KEY_ID, // Must start with NEXT_PUBLIC_ for client access
  //     amount: amount, // in subunits (e.g., 50000 = ₹500)
  //     currency: "INR",
  //     name: "Get Me A Chai",
  //     description: "Test Transaction",
  //     image: "https://example.com/your_logo",
  //     order_id: orderId,
  //     callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
  //     prefill: {
  //       name: "Gaurav Kumar",
  //       email: "gaurav.kumar@example.com",
  //       contact: "+919876543210",
  //     },
  //     notes: {
  //       address: "Razorpay Corporate Office",
  //     },
  //     theme: {
  //       color: "#3399cc",
  //     },
  //   };

  //   const rzp1 = new window.Razorpay(options);
  //   rzp1.open();
  // };

  const pay = async (amount) => {
  if (!paymentform.name) {
    alert("Please enter your name");
    return;
  }

  if (typeof window === "undefined" || !window.Razorpay) {
    alert("Razorpay SDK not loaded yet. Please wait a moment.");
    return;
  }

  const numericAmount = Number(amount);
  if (!numericAmount || numericAmount <= 0) {
    alert("Please enter a valid amount.");
    return;
  }

  const a = await initiate(numericAmount, username, paymentform);
  const orderId = a.id;

  const options = {
    key: process.env.NEXT_PUBLIC_KEY_ID,
    amount: numericAmount,
    currency: "INR",
    name: "Get Me A Chai",
    description: "Test Transaction",
    order_id: orderId,
    prefill: {
      name: paymentform.name,
      email: paymentform.email || "",
      contact: paymentform.contact || "",
    },
    notes: {
      message: paymentform.message || "",
    },
    theme: { color: "#3399cc" },
  };

  const rzp1 = new window.Razorpay(options);
  rzp1.open();
};


  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />

      <div className="cover w-full bg-red-50 relative">
        <img
          className="object-cover w-full h-[350px]"
          src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxMjAwLCJ3ZSI6MX0%3D/18.gif?token-hash=ZGOlMG53CVCBqLF5QaZJjwOV0hmmC4Z7sGu4foWJJQE%3D&token-time=1762214400"
          alt=""
        />
        <div className="flex absolute -bottom-12 justify-center w-full rounded-full">
          <img
            className="border-2 rounded-full w-[120px] h-[120px]"
            src="images/dog.jpg"
            alt=""
          />
        </div>
      </div>

      <div className="info flex flex-col justify-center items-center my-14 gap-2">
        <div className="font-bold text-lg">@{username}</div>
        <div className="text-slate-400">Creating Animated Arts for VTT'</div>
        <div className="text-slate-400">
          9779 members. 82 posts. $15,450 release
        </div>

        <div className="payment flex gap-3 w-[80%] mt-9">
          {/* Left supporters section */}
          <div className="supporters w-1/2 bg-slate-900 text-white p-10 rounded-lg">
            <h2 className="text-2xl font-bold text-white flex mb-5">
              Supporters
            </h2>
            <ul className="flex flex-col gap-5 text-sm mx-4">
              <li className="flex gap-2 items-center">
                <img width={40} src="images/avatar.gif" alt="avatar gif" />
                <span>
                  Shubham donated <span className="font-bold">₹30</span> with a
                  message "I support you bro. Lot's of ❤️"
                </span>
              </li>
            </ul>
          </div>

          {/* Right payment section */}
          <div className="makepayment w-1/2 bg-slate-900 rounded-lg p-10 text-white">
            <h2 className="text-2xl font-bold mb-5">Make a Payment</h2>
            <div className="flex gap-2 flex-col items-center">
              <input
                value={paymentform.name}
                onChange={handleChange}
                type="text"
                name="name"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Name"
              />
              <input
                value={paymentform.message}
                onChange={handleChange}
                type="text"
                name="message"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Message"
              />
              <input
                value={paymentform.amount}
                onChange={handleChange}
                type="number"
                name="amount"
                className="w-full p-3 rounded-lg bg-slate-800"
                placeholder="Enter Amount"
              />
              <button
                onClick={() => pay(paymentform.amount)} //  test click
                className="w-full text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
              >
                Pay
              </button>
            </div>

            <div className="flex gap-2 mt-5">
              <button
                onClick={() => pay(10)}
                className="bg-slate-800 p-3 text-white rounded-lg"
              >
                Pay ₹10
              </button>
              <button
                onClick={() => pay(20)}
                className="bg-slate-800 p-3 text-white rounded-lg"
              >
                Pay ₹20
              </button>
              <button
                onClick={() => pay(30)}
                className="bg-slate-800 p-3 text-white rounded-lg"
              >
                Pay ₹30
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
