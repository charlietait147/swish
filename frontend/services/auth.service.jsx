import axios from "axios";
import Cookies from "js-cookie";

const API_URL = process.env.NEXT_API_URL || "http://localhost:3000";

// Passes on the backend's "too many attempts" message
const throwIfRateLimited = (error) => {
  if (error.response?.status === 429) {
    const rateLimited = new Error(error.response.data?.error || "Too many attempts. Please try again later.");
    rateLimited.code = "RATE_LIMITED";
    throw rateLimited;
  }
};

export const register = async (email, password) => {
  try {
    const res = await axios.post(`${API_URL}/user/register`, {
      email,
      password,
    });

    const data = await res.data;

    if (res.status === 201) {
      return data;
    } else {
      throw new Error(data.message || ("Registration failed"));
    }
  } catch (error) {
    throwIfRateLimited(error);
    if (error.response && error.response.status === 400) {
     throw new Error(error.response.data)// Throw the specific error message
    }
    else {
      throw new Error(error.message || "An error occurred during registration");
    }
  }
};

export const login = async (email, password) => {
  try {
    const res = await axios.post(`${API_URL}/user/login`, {
      email,
      password,
    });

    const data = await res.data;

    if (res.status === 201) {
      Cookies.set("token", data.token, { expires: 1, sameSite: "Strict" });
      return data;
    } else {
      throw new Error(data.message || "Login failed");
    }
  } catch (error) {
    throwIfRateLimited(error);
    if (error.response && error.response.status === 400) {
      throw new Error(error.response.data)// Throw the specific error message
    } else if (error.response?.data?.code === "EMAIL_NOT_VERIFIED") {
      const notVerified = new Error(error.response.data.error);
      notVerified.code = error.response.data.code;
      throw notVerified;
    } else {
      throw new Error(error.message || "An error occurred during login");
    }
  }
};

export const verifyEmail = async (token) => {
  try {
    const { data } = await axios.post(`${API_URL}/user/verify-email/${token}`);
    return data;
  } catch (error) {
    throw new Error(error.response?.data?.error || "Email verification failed");
  }
};

export const resendVerification = async (email) => {
  try {
    const { data } = await axios.post(`${API_URL}/user/resend-verification`, { email });
    return data;
  } catch (error) {
    throwIfRateLimited(error);
    throw new Error("We couldn't send a new link. Please try again.");
  }
};

export const googleLogin = async (code) => {
  try {
    const { data } = await axios.post(`${API_URL}/user/google`, { code });
    Cookies.set("token", data.token, { expires: 1, sameSite: "Strict" });
    return data;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      throw new Error(error.response.data);
    } else {
      throw new Error(error.message || "An error occurred during Google sign in");
    }
  }
};

export const updatePassword = async (newPassword) => {
  try {
    const token = Cookies.get("token");

    const res = await axios.put(
      `${API_URL}/user/update-password`,
      { newPassword },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.data;

    if (res.status === 200) {
      return data;
    } else {
      throw new Error(data.message || "Password update failed");
    }
  } catch (error) {
    throw new Error(error.response?.data || "An error occurred during password update");
  }
};

export const forgotPassword = async (email) => {

  const res = await axios.post(`${API_URL}/user/forgot-password`, {
    email
  }).catch((error) => {
    throwIfRateLimited(error);
    throw error;
  });

  const data = await res.data;

  if (res.status === 200) {
    return data;
  } else {
    if (error.response && error.response.status === 400) {
      throw new Error(error.response.data)// Throw the specific error message
    } else {
      throw new Error(error.message || "Password reset failed");
    }
  }
  
}


// export const resetPassword = async (token, newPassword) => {

//   const res = await axios.post(`${API_URL}/user/reset-password/${token}`, {
//     newPassword,
//   });

//   console.log("Password changed successfully", res.data);

//   const data = await res.data;
  
//   if (res.status === 200) {
//     console.log("Password changed successfully", data);
//     return data;
//   } else {
//     throw new Error(data.message || "Password reset failed");
//   }
// }

export const resetPassword = async (token, newPassword) => {
  try {
    const { data } = await axios.post(
      `${API_URL}/user/reset-password/${token}`,
      { newPassword }
    );

    // Log the user straight in with their new password
    Cookies.set("token", data.token, { expires: 1, sameSite: "Strict" });

    return data;
  } catch (err) {
    const message =
      err?.response?.data?.error ||
      err?.response?.data?.errors?.[0] ||
      err?.message ||
      "Password reset failed";

    throw new Error(message);
  }
};
