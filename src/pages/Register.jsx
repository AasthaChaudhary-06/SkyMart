import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { MyContext } from "../context/MyContext";

export default function Register() {
  const navigate = useNavigate();
  const { registeredUsers, setRegisteredUsers } = useContext(MyContext);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const registerSubmit = (data) => {
    const arr = [...registeredUsers, data];

    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match!");
      reset();
      return;
    }

    if (!registeredUsers.some((user) => user.email === data.email)) {
      localStorage.setItem("users", JSON.stringify(arr));
      setRegisteredUsers(arr);
      reset();
      navigate("/login");
      return;
    } else {
      alert("User with this email already exists!");
      reset();
      return;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white transition-colors duration-300">
      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-16 flex-col justify-between">
        <div>
          <h1 className="text-6xl font-extrabold tracking-[2px]">SkyMart</h1>

          <h2 className="text-4xl font-bold mt-16 tracking-[2px]">WELCOME BACK</h2>

          <p className="text-2xl mt-6 font-semibold tracking-[1px]">
            Shop smarter.
            <br />
            Live better.
          </p>

          <p className="text-indigo-100 mt-6 text-lg leading-8 max-w-md">
            Discover a smarter way to shop with thousands of quality products, fast
            delivery, and prices designed to bring you more value.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur rounded-xl p-6">
            <h3 className="text-3xl font-bold">20K+</h3>
            <p className="text-indigo-200 mt-2">Products</p>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-xl p-6">
            <h3 className="text-3xl font-bold">50K+</h3>
            <p className="text-indigo-200 mt-2">Users</p>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-xl p-6">
            <h3 className="text-3xl font-bold">4.9★</h3>
            <p className="text-indigo-200 mt-2">Rating</p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex justify-center items-center px-6">
        <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-gray-200/60 dark:border-slate-700/60 shadow-[0_20px_60px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)] rounded-3xl p-10 w-full max-w-md transition-all duration-300">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white transition-colors duration-300">Create Account</h2>

          <p className="text-gray-500 dark:text-gray-300 mt-2">Register and start shopping</p>

          <form
            onSubmit={handleSubmit(registerSubmit)}
            className="mt-8 space-y-5"
          >
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-xl px-4 py-3 text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <input
              {...register("email", { required: "Email is required" })}
              type="email"
              placeholder="Email"
              className="w-full bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-xl px-4 py-3 text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <input
              {...register("password", { required: "Password is required" })}
              type="password"
              placeholder="Password"
              className="w-full bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-xl px-4 py-3 text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <input
              {...register("confirmPassword", {
                required: "Please confirm your password",
              })}
              type="password"
              placeholder="Confirm Password"
              className="w-full bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-xl px-4 py-3 text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <button className="w-full bg-indigo-600 dark:bg-indigo-500 text-white py-3 rounded-xl hover:bg-indigo-700 dark:hover:bg-indigo-600 transition">
              Create Account
            </button>
          </form>

          <p className="text-center mt-6 text-gray-700 dark:text-gray-300">
            Already have an account?
            <Link to="/login" className="text-indigo-600 dark:text-indigo-400 ml-2 font-semibold">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
