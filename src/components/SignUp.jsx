import { useState } from "react";
import { FaGoogle, FaShoppingCart } from "react-icons/fa";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import { MdEmail } from "react-icons/md";
import { CiGift } from "react-icons/ci";
import { MdPercent } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { GrInstallOption } from "react-icons/gr";
import { TiSocialFacebook } from "react-icons/ti";
import { IoSettingsOutline } from "react-icons/io5";

export default function SignUp() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [savePassword, setSavePassword] = useState(false);
  const [acceptPolicy, setAcceptPolicy] = useState(false);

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
      if (!value.trim()) {
        setErrors((prev) => ({ ...prev, password: "Password is required" }));
      } else if (value.length < 8) {
        setErrors((prev) => ({
          ...prev,
          password: "Password must be at least 8 characters",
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

    if (!form.password.trim()) newErrors.password = "Password is required";
    else if (form.password.length < 8)
      newErrors.password = "Password must be at least 8 characters";

    if (!acceptPolicy) newErrors.policy = "You must accept the Privacy Policy";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Account created successfully ");
    }
  };

  const handleSocialLogin = (provider) => {
    alert(`Signing up with ${provider}`);
  };

  const benefitsData = [
    {
      title: "Subscribe to your favorite products",
      icon: <MdEmail className="w-6 h-6 text-[#f55263]" />,
    },
    {
      title: "Earn rewards for future purchases",
      description: "Receive exclusive offers and discounts",
      icon: <IoSettingsOutline className="w-6 h-6 text-[#f55263]" />,
    },
    {
      title: "Create multiple wishlists",
      description: "Pay for purchases by installments",
      icon: <CiGift className="w-6 h-6 text-[#f55263]" />,
    },
    {
      title: "Fast & secure checkout",
      description: "Save your details for faster purchases",
      icon: <MdPercent className="w-6 h-6 text-[#f55263]" />,
    },
    {
      title: "Track orders easily",
      description: "Real-time updates on your shipments",
      icon: <CiHeart className="w-6 h-6 text-[#f55263]" />,
    },
    {
      title: "24/7 customer support",
      description: "Get help whenever you need it",
      icon: <GrInstallOption className="w-6 h-6 text-[#f55263]" />,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col lg:flex-row min-h-screen">
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-6 md:px-12 lg:pl-[60px] xl:pl-[120px] lg:pr-[60px] xl:pr-[80px] py-8 lg:py-0">
          <div className="flex items-center gap-2 mb-8 lg:mb-16">
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-[#f55263] rounded-full flex items-center justify-center flex-shrink-0">
              <FaShoppingCart className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
            </div>
            <h1 className="text-lg lg:text-xl font-bold">Cartzilla</h1>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold mb-5">
            Create an account
          </h2>

          <p className="text-sm sm:text-[14px] text-gray-500 mb-6 lg:mb-8">
            Already have an account?{" "}
            <a href="/" className="text-black font-medium underline">
              Sign in
            </a>
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 sm:space-y-6 w-full max-w-[400px] mx-auto lg:mx-0"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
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
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Minimum 8 characters"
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
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <MdVisibilityOff className="w-5 h-5" />
                  ) : (
                    <MdVisibility className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-gray-700 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={savePassword}
                  onChange={(e) => setSavePassword(e.target.checked)}
                  className="accent-[#f55263] w-4 h-4"
                />
                <span>Save the password</span>
              </label>

              <label className="flex items-start gap-2 text-gray-700 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptPolicy}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setAcceptPolicy(checked);

                    if (checked) {
                      setErrors((prev) => ({ ...prev, policy: "" }));
                    }
                  }}
                  className="accent-[#f55263] w-4 h-4 mt-1 flex-shrink-0"
                />

                <span>
                  I have read and accept the{" "}
                  <a href="#" className="text-[#130e0e] underline">
                    Privacy Policy
                  </a>
                </span>
              </label>
              {errors.policy && (
                <p className="text-red-500 text-xs">{errors.policy}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full h-[44px] sm:h-[48px] bg-[#f55263] text-white rounded-md font-medium hover:bg-[#e04656] transition text-sm sm:text-base flex items-center justify-center gap-2"
            >
              <MdEmail className="w-5 h-5" />
              Create an account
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

          <div className="mt-8 lg:mt-12 pt-6 lg:pt-8 border-t border-gray-300">
            <div className=" sm:flex-row sm:justify-between sm:items-center gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-5 underline">
                  Need help?
                </p>
              </div>
              <div className="text-sm text-gray-600">
                <p>
                  © All rights reserved. Made by{" "}
                  <span className="font-semibold">Coderthemesn</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 bg-[#eaf2ff] p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16  flex flex-col justify-center gap-8 lg:gap-10">
          <div>
            <h3 className=" text-xl sm:text-2xl lg:text-3xl font-bold mb-8 lg:mb-10 text-gray-800 text-center ">
              Cartzilla account benefits
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6">
              {benefitsData.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-200 text-center"
                >
                  <div className="w-12 h-12 bg-[#f55263]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    {benefit.icon}
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">
                    {benefit.title}
                  </h4>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
