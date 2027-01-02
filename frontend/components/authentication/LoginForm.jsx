"use client";
import Cookies from "js-cookie";

import { useState, useEffect } from "react";
import { login } from "../../services/auth.service.jsx";
import GoogleSignInButton from "./GoogleSignInButton.jsx";
import ResendVerification from "./ResendVerification.jsx";
import { useRouter } from "next/navigation";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState(null);

  const router = useRouter();

  useEffect(() => {
    const user = Cookies.get("token");
    if (user) {
      router.push("/"); // Redirect to the homepage if the user is already logged in
    }
  }, []);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setUnverifiedEmail(null);

    try {
        const response = await login(email, password);
        setSuccess(true);
        setTimeout(() => {
          router.push("/"); // Redirect to the homepage after a delay
        }, 2000); // 2 seconds delay
    } catch (error) {
        setError(error.message);
        if (error.code === "EMAIL_NOT_VERIFIED") setUnverifiedEmail(email);
        setSuccess(false);
      }
  }

  const handleGoogleSuccess = () => {
    setError(null);
    setSuccess(true);
    setTimeout(() => {
      router.push("/");
    }, 2000);
  };

  const handleGoogleError = (message) => {
    setError(message);
    setSuccess(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-[15px] font-medium leading-6 text-gray-900"
        >
          Email address
        </label>
        <div className="mt-2">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="text-base block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-[15px] sm:leading-6"
            value={email}
            onChange={handleEmailChange}
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-[15px] font-medium leading-6 text-gray-900"
            >
              Password
            </label>
            <div className="text-[15px]">
              <a
                href="/password-forgot"
                className="font-semibold text-orange-500 hover:text-orange-600"
              >
                Forgot password?
              </a>
            </div>
          </div>
          <div className="mt-2">
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-[15px] sm:leading-6"
              value={password}
              onChange={handlePasswordChange}
            />
          </div>
        </div>
      </div>
      <div className="mt-4">
        <button
          type="submit"
          className="flex w-full justify-center rounded-md bg-orange-500 px-3 py-2.5 text-[15px] font-semibold leading-6 text-white shadow-sm hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
        >
          Sign in
        </button>
      </div>
      <GoogleSignInButton
        text="signin_with"
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
      />
      {success && (
        <div
          id="alert-border-3"
          className="mt-6 flex items-center p-4 mb-4 text-green-800 border-t-4 border-green-300 bg-green-50 dark:text-green-400 dark:bg-gray-800 dark:border-green-800"
          role="alert"
        >
          <svg
            className="flex-shrink-0 w-4 h-4"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
          </svg>
          <div className="ms-3 text-[15px] font-medium">
            Logging in ...
          </div>
        </div>
      )}
      {error && (
        <div
          id="alert-border-2"
          className="mt-6 flex items-center p-4 mb-4 text-red-800 border-t-4 border-red-300 bg-red-50 dark:text-red-400 dark:bg-gray-800 dark:border-red-800"
          role="alert"
        >
          <svg
            className="flex-shrink-0 w-4 h-4"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
          </svg>
          <div className="ms-3 text-[15px] font-medium">
            {error}
          </div>
          
        </div>
      )}
      {unverifiedEmail && <ResendVerification email={unverifiedEmail} />}
    </form>
  );
}

export default LoginForm;
