import PaymentPage from "@/components/PaymentPage";
import React from "react";

const Username = ({ params }) => {
  const { username } = params;
  
  return <PaymentPage username={username} />;
};

export default Username;
