import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex items-center justify-center my-[80px]">
      <div className="w-[530px] h-[400px] shadow-[0_0_56px_0_rgba(0,38,3,0.08)] rounded-[8px] ">
      <div className="w-full max-w-md px-8">
        {/* Title */}
       <div className="flex items-center justify-center w-[500px]">
        
       <h2 className="text-[32px] font-semibold text-gray-900  my-[24px]">
          Sign In
        </h2>
        
        </div>

        {/* Email Input */}
        <div className="mb-4 w-[472px] ">
          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-200 rounded-md px-4 py-3 text-[16px] font-normal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Password Input */}
        <div className="mb-4 relative w-[472px]">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full border border-gray-200 rounded-md px-4 py-3 text-[16px] font-normal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-3 flex items-center"
          >
            {!showPassword ? (
              // چشم باز
              <svg
                width="20"
                height="21"
                viewBox="0 0 20 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.66663 10.5003C1.66663 10.5003 4.69663 4.66699 9.99996 4.66699C15.3033 4.66699 18.3333 10.5003 18.3333 10.5003C18.3333 10.5003 15.3033 16.3337 9.99996 16.3337C4.69663 16.3337 1.66663 10.5003 1.66663 10.5003Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 13C10.663 13 11.2989 12.7366 11.7678 12.2678C12.2366 11.7989 12.5 11.163 12.5 10.5C12.5 9.83696 12.2366 9.20107 11.7678 8.73223C11.2989 8.26339 10.663 8 10 8C9.33696 8 8.70107 8.26339 8.23223 8.73223C7.76339 9.20107 7.5 9.83696 7.5 10.5C7.5 11.163 7.76339 11.7989 8.23223 12.2678C8.70107 12.7366 9.33696 13 10 13V13Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              // چشم بسته (با خط خمیده روی چشم)
              <svg
                width="20"
                height="21"
                viewBox="0 0 20 21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* شکل چشم */}
                <path
                  d="M1.66663 10.5003C1.66663 10.5003 4.69663 4.66699 9.99996 4.66699C15.3033 4.66699 18.3333 10.5003 18.3333 10.5003C18.3333 10.5003 15.3033 16.3337 9.99996 16.3337C4.69663 16.3337 1.66663 10.5003 1.66663 10.5003Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* مردمک */}
                <path
                  d="M10 13C10.663 13 11.2989 12.7366 11.7678 12.2678C12.2366 11.7989 12.5 11.163 12.5 10.5C12.5 9.83696 12.2366 9.20107 11.7678 8.73223C11.2989 8.26339 10.663 8 10 8C9.33696 8 8.70107 8.26339 8.23223 8.73223C7.76339 9.20107 7.5 9.83696 7.5 10.5C7.5 11.163 7.76339 11.7989 8.23223 12.2678C8.70107 12.7366 9.33696 13 10 13V13Z"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* خط خمیده روی چشم */}
                <path
                  d="M3 16C6 13 14 8 17 5"
                  stroke="#1A1A1A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Remember Me & Forget Password */}
        <div className="flex items-center justify-between mb-6 text-sm w-[472px]">
          <label className="flex items-center text-gray-600 text-[14px]">
            <input type="checkbox" className="mr-2 w-[20px] h-[20px] " />
            Remember me
          </label>
          <Link to="/forget-password" className="text-gray-600 text-[14px] hover:underline">
            Forget Password
          </Link>
        </div>

        {/* Login Button */}
        <button className="w-[472px] h-[45px] bg-[#00B207] rounded-full text-white py-3 text-[14px] font-semibold hover:bg-green-600 transition">
          Login
        </button>

        {/* Register */}
        <p className="text-center font-normal mt-6 mb-[80px] text-gray-600 text-[14px] w-[472px] flex items-center justify-center">
          Don’t have account?{"  "}
          <Link to="/create-account" className="font-medium text-[14px] ms-1 text-gray-900 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
    </div>
  );
}
