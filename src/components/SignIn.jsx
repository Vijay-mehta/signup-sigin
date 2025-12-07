import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { TiSocialFacebook } from "react-icons/ti";

export default function SignUp() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "email") {
      if (!value.trim()) {
        setErrors((prev) => ({ ...prev, email: "Email is required" }));
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setErrors((prev) => ({
          ...prev,
          email: "Enter a valid email (e.g., abc@xyz.com)",
        }));
      } else {
        setErrors((prev) => ({ ...prev, email: "" }));
      }
    }

    if (name === "password") {
      const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;
      if (!value.trim()) {
        setErrors((prev) => ({ ...prev, password: "Password is required" }));
      } else if (!passwordRegex.test(value)) {
        setErrors((prev) => ({
          ...prev,
          password:
            "Password must be 8+ chars, include 1 uppercase, 1 number & 1 special char",
        }));
      } else {
        setErrors((prev) => ({ ...prev, password: "" }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email (e.g., abc@xyz.com)";

    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

    if (!form.password.trim()) newErrors.password = "Password is required";
    else if (!passwordRegex.test(form.password))
      newErrors.password =
        "Password must be 8+ chars, include 1 uppercase, 1 number & 1 special char";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Sign in successful ✅");
    }
  };

  const handleSocialLogin = (provider) => {
    alert(`Signing in with ${provider}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col md:flex-row min-h-screen">
        <div className="w-full md:w-1/2 flex flex-col justify-center px-4 sm:px-6 md:px-10 lg:pl-[60px] xl:pl-[120px] lg:pr-[60px] xl:pr-[80px] py-6 md:py-10 lg:py-0">
          <div className="flex items-center gap-2 mb-8 md:mb-12 lg:mb-16 justify-center md:justify-start">
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-[#f55263] rounded-full flex items-center justify-center flex-shrink-0">
              <svg
                width="16"
                height="16"
                className="lg:w-5 lg:h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
            <h1 className="text-lg lg:text-xl font-bold">Cartzilla</h1>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold mb-2 text-center md:text-left">
            Welcome back
          </h2>

          <p className="text-sm text-center md:text-left sm:text-[14px] text-gray-500 mb-6 md:mb-8">
            Don&apos;t have an account?{" "}
            <a href="/signup" className="text-black font-medium underline">
              Create an account
            </a>
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 sm:space-y-6 w-full max-w-full sm:max-w-[420px] mx-auto md:mx-0"
          >
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className={`w-full h-[44px] sm:h-[48px] border rounded-md px-4 text-sm sm:text-[15px] focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "border-red-400 focus:ring-red-300"
                    : "border-gray-200 focus:ring-red-300"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className={`w-full h-[44px] sm:h-[48px] border rounded-md px-4 pr-10 text-sm sm:text-[15px] focus:outline-none focus:ring-2 ${
                    errors.password
                      ? "border-red-400 focus:ring-red-300"
                      : "border-gray-200 focus:ring-red-300"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 select-none bg-transparent border-none p-0"
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-2 text-sm sm:text-[14px]">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="accent-[#f55263] w-4 h-4" />
                <span>Remember for 30 days</span>
              </label>
              <a
                href="/forgotpassword"
                className="text-black hover:underline text-sm"
              >
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full h-[44px] sm:h-[48px] bg-[#f55263] text-white rounded-md font-medium hover:bg-[#e04656] transition"
            >
              Sign in
            </button>

            <div className="relative flex items-center justify-center my-4 sm:my-6">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="mx-4 text-xs sm:text-sm text-gray-500 bg-white px-2">
                or continue with
              </span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => handleSocialLogin("Google")}
                className="h-[44px] sm:h-[48px] border border-gray-200 rounded-md flex items-center justify-center gap-2 hover:bg-gray-50 transition px-4"
              >
                <FaGoogle />
                <span className="text-xs sm:text-sm font-medium">Google</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin("Facebook")}
                className="h-[44px] sm:h-[48px] border border-gray-200 rounded-md flex items-center justify-center gap-2 hover:bg-gray-50 transition px-4"
              >
                <TiSocialFacebook />
                <span className="text-xs sm:text-sm font-medium">Facebook</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin("Apple")}
                className="h-[44px] sm:h-[48px] border border-gray-200 rounded-md flex items-center justify-center gap-2 hover:bg-gray-50 transition px-4"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="#000000"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.94 5.19A4.38 4.38 0 0 0 16 2a4.44 4.44 0 0 0-3 1.52 4.17 4.17 0 0 0-1 3.09 3.69 3.69 0 0 0 2.94-1.42zm2.52 7.44a4.51 4.51 0 0 1 2.16-3.81 4.66 4.66 0 0 0-3.66-2c-1.56-.16-3 .91-3.83.91s-2-.89-3.3-.87a4.92 4.92 0 0 0-4.14 2.53C2.93 12.45 4.24 17 6 19.47c.8 1.21 1.8 2.58 3.12 2.53s1.75-.76 3.28-.76 2 .76 3.3.73 2.22-1.24 3.06-2.45a11 11 0 0 0 1.38-2.85 4.41 4.41 0 0 1-2.68-4.04z" />
                </svg>
                <span className="text-xs sm:text-sm font-medium">Apple</span>
              </button>
            </div>
          </form>
        </div>

        <div className="hidden md:flex w-full md:w-1/2 bg-[#eaf2ff] items-center justify-center rounded-l-3xl p-6 md:p-8 xl:p-10">
          <div className="w-full max-w-[380px] h-[420px] md:h-[480px] xl:h-[520px] bg-white rounded-3xl shadow-lg flex flex-col items-center justify-center relative">
            <div className="w-28 h-28 md:w-32 md:h-32 xl:w-40 xl:h-40 bg-gradient-to-br from-blue-100 to-blue-300 rounded-full mb-6" />

            <div className="w-40 h-3 md:w-48 md:h-4 bg-gray-200 rounded-full mb-3" />
            <div className="w-32 h-3 md:w-36 md:h-4 bg-gray-200 rounded-full mb-3" />
            <div className="w-24 h-3 md:w-28 md:h-4 bg-gray-200 rounded-full" />

            <div className="absolute top-4 right-4 w-8 h-8 md:w-10 md:h-10 bg-red-200 rounded-full opacity-50" />
            <div className="absolute bottom-4 left-4 w-10 h-10 md:w-12 md:h-12 bg-blue-200 rounded-full opacity-50" />
          </div>
        </div>
      </div>
    </div>
  );
}
