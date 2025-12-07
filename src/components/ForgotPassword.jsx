import React, { useState } from "react";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const token = "dummy-token";
  const email = "user@example.com";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) return;
    if (password !== confirmPassword) return;

    setIsLoading(true);

    await new Promise((res) => setTimeout(res, 1500));

    setIsLoading(false);
    setIsSuccess(true);

    setTimeout(() => {
      window.location.href = "/signin";
    }, 3000);
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-md max-w-md w-full text-center">
          <h2 className="text-2xl font-bold mb-2">Invalid Link</h2>
          <p className="text-gray-500 mb-6">
            This password reset link is invalid or expired
          </p>
          <a
            href="/forgot-password"
            className="inline-block w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Request New Link
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
        >
          ← Back
        </button>

        {!isSuccess ? (
          <>
            <h2 className="text-2xl font-bold text-center mb-2">
              Create New Password
            </h2>
            <p className="text-sm text-gray-500 text-center mb-6">
              Set a new password for <b>{email}</b>
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  New Password
                </label>
                <div className="relative mt-1">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="w-full h-12 border border-gray-200 rounded-lg px-4 pr-10 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? "🙈" : "👁"}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Confirm Password
                </label>
                <div className="relative mt-1">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className="w-full h-12 border border-gray-200 rounded-lg px-4 pr-10 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showConfirmPassword ? "🙈" : "👁"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={
                  isLoading || !password || password !== confirmPassword
                }
                className="w-full h-12 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Resetting..." : "Reset Password"}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-green-600">
              Password Reset Successful
            </h2>
            <p className="text-gray-500">Redirecting you to sign in page...</p>
            <a
              href="/signin"
              className="inline-block w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Go to Login
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
