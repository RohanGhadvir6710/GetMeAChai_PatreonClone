"use client";
import { useRouter } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [form, setform] = useState({});

  useEffect(() => {
    console.log(session);

    if (!session) {
      router.push("/login");
    }
  }, [router, session]);

  const handleChange = async (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };
  return (
    <>
      <div className="container mx-auto py-5 px-6 min-h-screen">
        <h1 className="text-center my-3 text-3xl font-bold">
          Welcome to your Dashboard
        </h1>

        <form className="max-w-2xl mx-auto text-white">
          <div className="my-2">
            <label
              htmlFor="name"
              className="block mb-2 text-sm font-medium  dark:text-white"
            >
              Name
            </label>
            <input
              onChange={handleChange}
              value={form.name ? form.name : ""}
              type="text"
              name="name"
              id="name"
              className="block w-full p-1 font-bold border border-gray-300 rounded-lg bg-slate-800 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>
          {/* input for email */}
          <div className="my-2">
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-white dark:text-white"
            >
              Email
            </label>
            <input
              onChange={handleChange}
              value={form.email ? form.email : ""}
              type="email"
              name="email"
              id="email"
              className="block w-full p-1 font-bold border border-gray-300 rounded-lg bg-slate-800 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>
          {/* input forusername */}
          <div className="my-2">
            <label
              htmlFor="username"
              className="block mb-2 text-sm font-medium text-white dark:text-white"
            >
              Username
            </label>
            <input
              onChange={handleChange}
              value={form.username ? form.username : ""}
              type="text"
              name="username"
              id="username"
              className="block w-full p-1 font-bold border border-gray-300 rounded-lg bg-slate-800 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>
          {/* input for profile picture of input type text */}
          <div className="my-2">
            <label
              htmlFor="profilepic"
              className="block mb-2 text-sm font-medium text-white dark:text-white"
            >
              Profile Picture
            </label>
            <input
              onChange={handleChange}
              value={form.profilepic ? form.profilepic : ""}
              type="text"
              name="profilepic"
              id="profilepic"
              className="block w-full p-1 font-bold border border-gray-300 rounded-lg bg-slate-800 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>

          {/* input for cover pic  */}
          <div className="my-2">
            <label
              htmlFor="coverpic"
              className="block mb-2 text-sm font-medium text-white dark:text-white"
            >
              Cover Picture
            </label>
            <input
              onChange={handleChange}
              value={form.coverpic ? form.coverpic : ""}
              type="text"
              name="coverpic"
              id="coverpic"
              className="block w-full p-1 font-bold border border-gray-300 rounded-lg bg-slate-800 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>
          {/* input razorpay id */}
          <div className="my-2">
            <label
              htmlFor="razorpayid"
              className="block mb-2 text-sm font-medium text-white dark:text-white"
            >
              Razorpay Id
            </label>
            <input
              onChange={handleChange}
              value={form.razorpayid ? form.razorpayid : ""}
              type="text"
              name="razorpayid"
              id="razorpayid"
              className="block w-full p-1 font-bold border border-gray-300 rounded-lg bg-slate-800 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>
          {/* input razorpay secret */}
          <div className="my-2">
            <label
              htmlFor="razorpaysecret"
              className="block mb-2 text-sm font-medium text-white dark:text-white"
            >
              Razorpay Secret
            </label>
            <input
              onChange={handleChange}
              value={form.razorpaysecret ? form.razorpaysecret : ""}
              type="text"
              name="razorpaysecret"
              id="razorpaysecret"
              className="block w-full p-1 font-bold border border-gray-300 rounded-lg bg-slate-800 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>

          {/* Submit Button  */}
          <div className="my-6">
            <button
              type="submit"
              className="block bg-blue-700 w-full font-bold-blue-500 rounded-lg hover:bg-blue-600 focus:ring-blue-500 focus:ring-4 focus:outline-none p-1  dark:focus:ring-blue-800 font-medium text-sm"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Dashboard;
