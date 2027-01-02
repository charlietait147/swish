"use client";
import Cookies from "js-cookie";

import { useState, useEffect } from "react";
import { register } from "../../services/auth.service";
import GoogleSignInButton from "./GoogleSignInButton.jsx";
import ResendVerification from "./ResendVerification.jsx";
import { useRouter } from "next/navigation";

function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState(null);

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

    try {
      await register(email, password);
      setRegisteredEmail(email); // They can sign in once they've used the emailed link
    } catch (error) {
      setError(error.message);
      setSuccess(false);
    }
  };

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

  if (registeredEmail) {
    return (
      <div className="space-y-4">
        <p role="status" className="text-center text-[15px] text-gray-900">
          Nearly there! We&apos;ve sent a link to <strong>{registeredEmail}</strong>.
          Use it to verify your email, then sign in.
        </p>
        <ResendVerification email={registeredEmail} />
      </div>
    );
  }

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
          <label
            htmlFor="password"
            className="block text-[15px] font-medium leading-6 text-gray-900"
          >
            Password
          </label>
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
          Register
        </button>
      </div>
      <GoogleSignInButton
        text="signup_with"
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
            Registered successfully.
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
    </form>
  );
}

export default RegisterForm;
