import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function ForgetPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [timer, setTimer] = useState(0);
  const [showResend, setShowResend] = useState(false); // کنترل نمایش دکمه Resend

  // Timer for enabling Resend button again
  useEffect(() => {
    let countdown;
    if (timer > 0) {
      countdown = setTimeout(() => setTimer(timer - 1), 1000);
    }
    return () => clearTimeout(countdown);
  }, [timer]);

  const handleSubmit = () => {
    if (!email) return;
    setSubmitted(true);
    console.log("📧 Request to send reset link for:", email);
  };

  const handleResend = () => {
    setShowResend(true); // بعد از اولین کلیک Resend دکمه تایمر فعال میشه
    if (timer === 0) {
      setTimer(30);
      console.log("🔁 Resend link for:", email);
    }
  };

  const handleEditEmail = () => {
    setSubmitted(false);
    setTimer(0);
    setShowResend(false); // وقتی برگشت برای اصلاح ایمیل، دوباره از نو شروع بشه
  };

  return (
    <div className="flex items-center justify-center my-[80px]">
      <div className="w-[530px] shadow-[0_0_56px_0_rgba(0,38,3,0.08)] rounded-[8px] ">
        <div className="w-full max-w-md px-8">
          {/* Title */}
          <div className="flex items-center justify-center w-[500px]">
            <h2 className="text-[32px] -ms-6 font-semibold text-gray-900  my-[24px]">
              Forget Password
            </h2>
          </div>

          {/* Email Input */}
          {!submitted && (
            <div className="mb-6 w-[472px] ">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-md px-4 py-3 text-[16px] font-normal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          )}

          {/* Reset Password Button */}
          {!submitted ? (
            <button
              onClick={handleSubmit}
              className="w-[472px] h-[45px] bg-[#00B207] rounded-full text-white py-3 text-[14px] font-semibold hover:bg-green-600 transition"
            >
              Reset Password
            </button>
          ) : (
            <div className="text-gray-600 text-[14px] w-[472px] flex items-center justify-center flex-col">
              <p className="text-gray-600 text-[14px] mb-4 text-center">
                If the email exists in our system, a reset link has been sent.  
                Please also check your spam folder.
              </p>

              <div className="flex gap-4">
                {/* Resend فقط وقتی نمایش داده میشه که کاربر حداقل یکبار کلیک کنه */}
                {showResend && (
                  <button
                    onClick={handleResend}
                    disabled={timer > 0}
                    className={`w-[200px] h-[40px] rounded-full text-white text-[14px] font-semibold transition ${
                      timer > 0
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-[#00B207] hover:bg-green-600"
                    }`}
                  >
                    {timer > 0
                      ? `Please wait ${timer} seconds`
                      : "Resend Link"}
                  </button>
                )}

                {/* Change Email */}
                <button
                  onClick={handleEditEmail}
                  className="w-[150px] h-[40px] bg-gray-200 rounded-full text-gray-700 text-[14px] font-semibold hover:bg-gray-300 transition"
                >
                  Change Email
                </button>
              </div>

              {/* دکمه ساده برای فعال کردن Resend بار اول */}
              {!showResend && (
                <button
                  onClick={handleResend}
                  className="mt-4 text-gray-900 text-[14px] font-medium hover:underline"
                >
                 <span className="text-gray-600"> Didn’t get the email?</span> Click here
                </button>
              )}
            </div>
          )}

          {/* Back to Login */}
          <p className="text-center font-normal mt-6 mb-[80px] text-gray-600 text-[14px] w-[472px] flex items-center justify-center">
            Remember your password?{" "}
            <Link
              to="/sign-in"
              className="font-medium text-[14px] ms-1 text-gray-900 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
