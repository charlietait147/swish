import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { connectDb } from "./src/db/db.connection.js";
import authenticate from "./src/middleware/authenticate.js";
import path from "path";
import { fileURLToPath } from 'url';
import fs from 'fs';

import { registerUserRouter } from "./src/routes/userRoutes/registerUser.route.js";
import { verifyEmailRouter } from "./src/routes/userRoutes/verifyEmail.route.js";
import { resendVerificationRouter } from "./src/routes/userRoutes/resendVerification.route.js";
import { loginUserRouter } from "./src/routes/userRoutes/loginUser.route.js";
import { googleAuthRouter } from "./src/routes/userRoutes/googleAuth.route.js";
import { updatePasswordRouter } from "./src/routes/userRoutes/updatePassword.route.js";
import { addCafeRouter } from "./src/routes/userRoutes/addCafe.route.js";
import { getCafesRouter } from "./src/routes/userRoutes/getCafes.route.js";
import { isCafeSavedRouter } from "./src/routes/userRoutes/isCafeSaved.route.js";
import { getUserDataRouter } from "./src/routes/userRoutes/getUserData.route.js";
import { deleteSavedCafeRouter } from "./src/routes/userRoutes/deleteSavedCafe.route.js";
import { updateAvatarRouter } from "./src/routes/userRoutes/updateAvatar.route.js";

import { addReviewRouter } from "./src/routes/reviewRoutes/addReview.route.js";
import { editReviewRouter } from "./src/routes/reviewRoutes/editReview.route.js";
import { deleteReviewRouter } from "./src/routes/reviewRoutes/deleteReview.route.js";

import { getAllCafesRouter } from "./src/routes/cafeRoutes/getAllCafes.route.js";
import { getSingleCafeRouter } from "./src/routes/cafeRoutes/getSingleCafe.route.js";
import { forgotPasswordRouter } from "./src/routes/userRoutes/forgotPassword.route.js";
import { resetPasswordRouter } from "./src/routes/userRoutes/resetPassword.route.js";

import { sendContactMessageRouter } from "./src/routes/contactRoutes/sendContactMessage.route.js";



const app = express();

dotenv.config({
    path: `.env${process.env.NODE_ENV ? `.${process.env.NODE_ENV}` : ``}`,
});

// Rate limits go by IP address. Behind a host's proxy every request seems to come from the proxy,
// so set TRUST_PROXY_HOPS to the number of proxies in front of the app. Leave it unset without one,
// otherwise clients could fake their address
const trustProxyHops = Number(process.env.TRUST_PROXY_HOPS);
if (Number.isInteger(trustProxyHops) && trustProxyHops > 0) {
    app.set('trust proxy', trustProxyHops);
}

const __filename = fileURLToPath(import.meta.url); 
const __dirname = path.dirname(__filename); 

const uploadsDir = path.join(__dirname, 'uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use('/uploads', express.static(uploadsDir));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Cache cafe images/icons so browsers and the Next image optimiser don't refetch them on every visit
app.use('/public', express.static(path.join(__dirname, 'public'), { maxAge: '7d' }));

// app.use('/public', express.static('./images'));

connectDb();

app.use("/user", registerUserRouter);
app.use("/user", verifyEmailRouter);
app.use("/user", resendVerificationRouter);
app.use("/user", loginUserRouter);
app.use("/user", googleAuthRouter);
app.use('/user', forgotPasswordRouter);
app.use("/user", resetPasswordRouter);
app.use("/user", authenticate, updatePasswordRouter);
app.use("/user", authenticate, addCafeRouter);
app.use("/user", authenticate, getCafesRouter);
app.use("/user", authenticate, isCafeSavedRouter);
app.use("/user", authenticate, getUserDataRouter);
app.use("/user", authenticate, updateAvatarRouter);
app.use("/user", authenticate, deleteSavedCafeRouter )

app.use("/review", authenticate, addReviewRouter);
app.use("/review", authenticate, editReviewRouter);
app.use("/review", authenticate, deleteReviewRouter);

app.use("/cafes", getAllCafesRouter);
app.use("/cafes", getSingleCafeRouter);

app.use("/contact", sendContactMessageRouter);



const { PORT, HOST } = process.env;

// const server = app.listen(PORT,() => {
//     console.log(`Server is listening at http://${HOST}:${PORT}`);
// });

// export default server;

// Tests drive the app through chai-http, so they don't need a listening server
if (!process.env.SKIP_LISTEN) {
    if (process.env.NODE_ENV === 'development') {
        app.listen(PORT, HOST, () => {
            console.log(`Server is listening at http://${HOST}:${PORT}`);
        });
    } else {
        app.listen(PORT, () => {
            console.log(`Server is listening at http://${HOST}:${PORT}`);
        });
    }
}

export default app;
