"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { verifyEmail } from "../../../services/auth.service.jsx";
import Logo from "../../../public/logo/swish-orange-logo.jpeg";
import AuthLayout from "@/components/authentication/AuthLayout";

export default function VerifyEmail() {
  const { token } = useParams();
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [error, setError] = useState(null);

  // Needs a click because some email scanners open links automatically, which would use up the token
  const handleVerify = async () => {
    setStatus("loading");
    setError(null);
    try {
      await verifyEmail(token);
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  };

  const actionClass =
    "mt-8 flex w-full justify-center rounded-md bg-orange-500 px-3 py-2.5 text-[15px] font-semibold leading-6 text-white shadow-sm hover:bg-orange-600 disabled:opacity-60";

  return (
    <AuthLayout>
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <Link href="/" aria-label="Swish home" className="mx-auto block w-fit">
          <Image src={Logo} alt="Swish Logo" priority={true} className="mx-auto h-24 w-24" />
        </Link>
        <h2 className="mt-6 text-center text-[27px] font-bold leading-9 tracking-tight text-gray-900">
          {status === "success" ? "Email verified" : "Verify your email"}
        </h2>
        {status === "success" ? (
          <>
            <p role="status" className="mt-4 text-center text-[15px] text-gray-500">
              Thanks! You can now sign in to your account.
            </p>
            <Link href="/login" className={actionClass}>
              Sign in
            </Link>
          </>
        ) : (
          <>
            <p className="mt-4 text-center text-[15px] text-gray-500">
              Only continue if you created this Swish account.
            </p>
            <button type="button" onClick={handleVerify} disabled={status === "loading"} className={actionClass}>
              {status === "loading" ? "Verifying..." : "Verify email"}
            </button>
          </>
        )}
        {error && (
          <div role="alert" className="mt-6 border-t-4 border-red-300 bg-red-50 p-4 text-[15px] font-medium text-red-800">
            {error}{" "}
            <Link href="/login" className="underline">
              Go to sign in
            </Link>
          </div>
        )}
      </div>
    </AuthLayout>
  );
}
