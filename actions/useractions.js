"use server";

import Razorpay from "razorpay";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectDb";
import User from "@/models/User";

export const initiate = async (amount, to_username, paymentForm) => {
  try {
    await connectDB();

    const instance = new Razorpay({
      key_id: process.env.NEXT_PUBLIC_KEY_ID,
      key_secret: process.env.KEY_SECRET,
    });

    // Razorpay requires amount in paise (₹1 = 100 paise)
    const options = {
      amount: Number.parseInt(amount) * 100,
      currency: "INR",
    };

    const order = await instance.orders.create(options);

    // Create payment record in DB
    await Payment.create({
      oid: order.id,
      amount: amount,
      to_user: to_username,
      name: paymentForm?.name || "unknown",
      message: paymentForm?.message || "",
    });

    return order;
  } catch (error) {
    console.error("Payment initiation failed:", error);
    throw new Error("Payment initiation failed");
  }
};
