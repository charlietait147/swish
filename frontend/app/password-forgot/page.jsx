"use client";

import { useState } from "react";
import { forgotPassword } from "../../services/auth.service.jsx";

import Image from "next/image";
import Link from "next/link";
import Logo from "../../public/logo/swish-orange-logo.jpeg";
import AuthLayout from "@/components/authentication/AuthLayout";
import PasswordForgotForm from "@/components/authentication/PasswordForgotForm.jsx"

export default function PasswordForgot() {
  const [success, setSuccess] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (email) => {
    setError(null);
    try { 
      const response = await forgotPassword(email);
      setSuccess(true);
    } catch (error) {
      if (error.code === "RATE_LIMITED") {
        setError(error.message);
        return;
      }
      setSuccess(true);
    }
  
  }

  return (
    <AuthLayout>
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        {!success ? (
         <Link href="/" aria-label="Swish home" className="mx-auto block w-fit">
           <Image
            src={Logo}
            alt="Swish Logo"
            priority={true}
            className="mx-auto h-24 w-24"
          />
         </Link>
        ) : (
         
          <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-16 h-16 text-orange-500 mx-auto"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
          />
        </svg>
        )}
         {!success ? (
          <>
         <h2 className="mt-6 text-center text-[27px] font-bold leading-9 tracking-tight text-gray-900">
          Reset your password
        </h2>
        </>
         ) : (
          <h2 className="mt-6 text-center text-[27px] font-bold leading-9 tracking-tight text-gray-900">
          Check your email
        </h2>
         )}
       </div>
       {!success ? (
        <>
       <p className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm text-[15px] leading-6 text-gray-700 ">Enter your email and we'll send you a link to reset your password</p>
       <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm">
        <PasswordForgotForm
         handleSubmit={handleSubmit}
         email={email}
         setEmail={setEmail} />
        {error && (
          <div role="alert" className="mt-6 border-t-4 border-red-300 bg-red-50 p-4 text-[15px] font-medium text-red-800">
            {error}
          </div>
        )}
        <div className="flex justify-center mt-10">
          <a className="inline-flex items-center space-x-2 mr-1 cursor-pointer" href="/login" >
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 text-orange-600 hover-orange-500 cursor-pointer">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
           </svg>
           <p className="text-center font-semibold text-[15px] text-orange-600 cursor-pointer hover-orange-500">Back to Login</p>
         </a>
       </div>
      </div>
      </>
       ): (
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm text-center">
          <p className="text-[15px] text-gray-500">
          If your email is registered, you'll receive instructions to reset your password shortly.
          </p>
          <p className="text-[15px] text-gray-500 font-bold mt-6 mb-2">
          Can't find the email in your inbox? Try checking your spam or junk folders.
          </p>
          <a className="inline-flex items-center space-x-2 mr-1 cursor-pointer mt-4" href="/login" >
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 text-orange-600 hover-orange-500 cursor-pointer">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
           </svg>
           <p className="text-center font-semibold text-[15px] text-orange-600 cursor-pointer hover-orange-500">Back to Login</p>
         </a>
        </div>

       )}
    </AuthLayout>
    
  )
}