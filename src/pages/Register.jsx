import AuthLayout from "../components/AuthLayout";
import loginBg from "../assets/login_bg.jpg";
import { Link } from "react-router-dom";

export default function Register() {
  return (
    <>
      <img src={loginBg} className={`absolute z-[-1] w-screen h-screen`}></img>
      {/* <AuthLayout> */}
      <div className="flex flex-col justify-center min-h-screen bg-black/20 backdrop-blur-xs">
        <div className="w-[450px] mx-auto pt- bg-black/70 backdrop-blur-xl p-8 rounded-2xl shadow-[0_0_40px_rgba(255,199,0,0.3)] border border-yellow-400/20">
          <h2 className="text-3xl font-semibold text-yellow-400 text-center mb-6">
            Register
          </h2>

          <form className="space-y-4">
            <div>
              <label className="text-white text-sm">Email</label>
              <input
                type="email"
                className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-white text-sm">Name</label>
              <input
                type="text"
                className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="text-white text-sm">Telefon</label>
              <input
                type="tel"
                className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Your tel number"
              />
            </div>

            <div>
              <label className="text-white text-sm">Password</label>
              <input
                type="password"
                className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-white font-bold rounded-lg transition cursor-pointer"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-white/70 text-sm mt-4">
            Don't have an account?{" "}
            <Link to="/login" className="text-yellow-400 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
      {/* </AuthLayout> */}
    </>
  );
}
