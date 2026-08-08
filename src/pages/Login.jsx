import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { MyContext } from "../context/MyContext";

export default function Login() {
  const { isUserRegistered } = useContext(MyContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const loginSubmit = (data) => {
    isUserRegistered(data);
    reset();
  };

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-16 flex-col justify-between">
        <div>
          <h1 className="text-5xl font-extrabold tracking-[2px]">SkyMart</h1>

          <h2 className="text-4xl font-bold mt-16 tracking-[2px]">WELCOME BACK</h2>

          <p className="text-xl mt-6 font-semibold [word-spacing:2px] tracking-[1px]">
            Discover smarter shopping.
            <br />
            Everything you need,
            <br />
            all in one place.
          </p>

          <p className="text-blue-100 dark:text-gray-300 mt-6 text-lg max-w-md leading-8">
            Shop with confidence, discover products you’ll love, and experience fast, effortless delivery at prices that fit your budget.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white/10 dark:bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10">
            <h3 className="text-3xl font-bold">20K+</h3>
            <p className="text-blue-200 mt-2">Products</p>
          </div>

          <div className="bg-white/10 dark:bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10">
            <h3 className="text-3xl font-bold">50K+</h3>
            <p className="text-blue-200 mt-2">Users</p>
          </div>

          <div className="bg-white/10 dark:bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10">
            <h3 className="text-3xl font-bold">4.9★</h3>
            <p className="text-blue-200 mt-2">Rating</p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex justify-center items-center px-6 bg-gray-100 dark:bg-slate-950">
        <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-gray-200/60 dark:border-slate-700/60 shadow-[0_20px_60px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)] rounded-3xl p-10 w-full max-w-md transition-all duration-300">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white transition-colors duration-300">Sign In</h2>

          <p className="text-gray-500 dark:text-gray-400 mt-2">Login to continue shopping</p>

          <form onSubmit={handleSubmit(loginSubmit)} className="mt-8 space-y-5">
            <input
              {...register("email", { required: "Email is required" })}
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              {...register("password", { required: "Password is required" })}
              type="password"
              placeholder="Password"
              className="w-full border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <div className="flex justify-between text-sm">
              <button className="text-indigo-600 dark:text-indigo-400 ml-2 font-semibold">Forgot Password?</button>
            </div>

            <button className="w-full bg-indigo-600 dark:bg-indigo-500 text-white py-3 rounded-xl hover:bg-indigo-700 dark:hover:bg-indigo-600 transition">
              Sign In
            </button>
          </form>

          <p className="text-center mt-6 text-gray-600 dark:text-gray-300">
            Don't have an account?
            <Link to="/" className="text-indigo-600 dark:text-indigo-400 ml-2 font-semibold">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
