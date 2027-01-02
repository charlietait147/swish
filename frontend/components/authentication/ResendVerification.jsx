"use client";
import { useState } from "react";
import PropTypes from "prop-types";
import { resendVerification } from "../../services/auth.service.jsx";

function ResendVerification({ email }) {
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleResend = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const data = await resendVerification(email);
      setMessage(data.message);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-center text-[15px] text-gray-500">
      <p>
        No email? Check your spam folder, or wait a minute and{" "}
        <button
          type="button"
          onClick={handleResend}
          disabled={loading}
          className="font-semibold text-orange-600 hover:text-orange-500 disabled:opacity-60"
        >
          send a new link
        </button>
      </p>
      {message && <p role="status" className="mt-2">{message}</p>}
    </div>
  );
}

ResendVerification.propTypes = {
  email: PropTypes.string.isRequired,
};

export default ResendVerification;
