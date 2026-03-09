import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectDb";

export const POST = async (req) => {
    await connectDB();

    let form = await req.formData();
    let body = Object.fromEntries(form);

    console.log("VERIFY BODY =", body);

    let p = await Payment.findOne({ oid: body.razorpay_order_id });

    if (!p) {
        return NextResponse.json({ success: false, message: "Order not found" });
    }

    let verified = validatePaymentVerification(
        {
            order_id: body.razorpay_order_id,
            payment_id: body.razorpay_payment_id
        },
        body.razorpay_signature,
        process.env.KEY_SECRET
    );

    if (!verified) {
        return NextResponse.json({ success: false, message: "Signature mismatch" });
    }

    // If verified → update done to true
    const updated = await Payment.findOneAndUpdate(
        { oid: body.razorpay_order_id },
        { done: true, updatedAt: Date.now() },
        { new: true }
    );

    return NextResponse.redirect(
        `${process.env.NEXTAUTH_URL}/${updated.to_user}?done=true`
    );
};
