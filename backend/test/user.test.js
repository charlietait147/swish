import { expect } from "chai";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import sinon from "sinon";

import userData from "./data/testUser.js";
import { testCafeData } from "./data/testData.js";
import { setupDatabase, initialiseSetup } from "./testSetup.js";
import { avatarsDir } from "../src/middleware/avatar.upload.js";
import User from "../src/models/user.model.js";
import { resetRateLimits } from "../src/middleware/rate.limit.js";


const { userDataToImport, wellFormedUser, userNoEmail, userWrongTypeEmail, userShortPassword } = userData;

const expectNoSecrets = (user) => {
    expect(user).to.not.have.any.keys('password', 'resetPasswordToken', 'resetPasswordExpires', 'emailVerificationToken', 'emailVerificationExpires');
};


describe("Testing Requests on User Collection", () => {

    let token;
    let userId;

    const testServer = initialiseSetup();

    before(async () => {
        ({ userId, token } = await setupDatabase(userDataToImport, testCafeData, []));
    });

    let sendMailStub;

    // Never send real emails from the tests
    beforeEach(() => {
        resetRateLimits();
        sendMailStub = sinon.stub().resolves();
        sinon.stub(nodemailer, "createTransport").returns({ sendMail: sendMailStub });
    });

    afterEach(() => {
        sinon.restore();
    });

    describe(`POST request to /user/register`, () => {
        it('should return a 201 status code and the user when a well formed user is sent', async () => {
            //Act
            const res = await testServer
                .post('/user/register')
                .send(wellFormedUser);

            //Assert
            expect(res).to.have.status(201);
            expect(res.body).to.have.property('message').that.equals('User registered successfully');
            expect(res.body).to.be.an('object');
            expect(res.body).to.have.property('user');
            expect(res.body.user).to.have.property('email').that.equals(wellFormedUser.email);
            expectNoSecrets(res.body.user);
            expect(res.body).to.not.have.property('token');
        });

        it(`should return a 400 status code when a user with no email is sent`, async () => {
            //Act
            const res = await testServer
                .post('/user/register')
                .send(userNoEmail);

            //Assert
            expect(res).to.have.status(400);
            expect(res.text).to.equal('["Please provide a valid email address"]');
        });

        it('should return a 400 status code when a user with an email of the wrong type is sent', async () => {
            //Act
            const res = await testServer
                .post('/user/register')
                .send(userWrongTypeEmail);

            //Assert
            expect(res).to.have.status(400);
            expect(res.text).to.equal('["Please provide a valid email address"]');
        });

        it('should return a 400 status code when a user with a password that is too short is sent', async () => {
            //Act
            const res = await testServer
                .post('/user/register')
                .send(userShortPassword);

            //Assert
            expect(res).to.have.status(400);
            expect(res.text).to.equal('["Password must be at least 8 characters long and must contain at least one letter and one number"]');
        });
    });

    describe(`POST request to /user/login`, () => {
        it('should return a 200 status code and the user when a well formed user is sent', async () => {
            //Arrange
            const { email } = userDataToImport[0];

            //Act
            const res = await testServer
                .post('/user/login')
                .send({ email, password: "testPassword123" });

            //Assert
            expect(res).to.have.status(201);
            expect(res.body).to.have.property('message').that.equals('User logged in successfully');
            expect(res.body).to.be.an('object');
            expect(res.body).to.have.property('user');
            expect(res.body.user).to.have.property('email').that.equals(email);
            expectNoSecrets(res.body.user);
            expect(res.body).to.have.property('token');
        });

        it('should return a 400 status code when a user with no email is sent', async () => {
            //Act
            const res = await testServer
                .post('/user/login')
                .send({ password: "testPassword123" });

            //Assert
            expect(res).to.have.status(400);
            expect(res.text).to.equal('Invalid email or password');
        });

        it('should return a 400 status code when a user with a wrong password is sent', async () => {
            //Arrange
            const { email } = userDataToImport[0];

            //Act
            const res = await testServer
                .post('/user/login')
                .send({ email, password: "testPassword1234" });

            //Assert
            expect(res).to.have.status(400);
            expect(res.text).to.equal('Invalid email or password');
        });
    });

    describe('Query operators and non-string values sent as credentials', () => {
        const badEmails = [{ $gt: "" }, { $ne: null }, { $regex: ".*" }, [userDataToImport[0].email]];

        badEmails.forEach((email) => {
            it(`should reject a login with the email ${JSON.stringify(email)}`, async () => {
                const res = await testServer
                    .post('/user/login')
                    .send({ email, password: "testPassword123" });

                expect(res).to.have.status(400);
                expect(res.text).to.equal('Invalid email or password');
            });

            it(`should reject registering with the email ${JSON.stringify(email)}`, async () => {
                const res = await testServer
                    .post('/user/register')
                    .send({ email, password: "testPassword123" });

                expect(res).to.have.status(400);
            });
        });

        it('should not create a reset token when the forgot password email is an operator', async () => {
            const res = await testServer
                .post('/user/forgot-password')
                .send({ email: { $gt: "" } });

            expect(res).to.have.status(200);
            expect(await User.countDocuments({ resetPasswordToken: { $exists: true } }).setOptions({ sanitizeFilter: false })).to.equal(0);
        });

        it('should block operators in queries that have no check of their own', async () => {
            let error;
            try {
                await User.findOne({ email: { $gt: "" } });
            } catch (err) {
                error = err;
            }
            expect(error).to.have.property('name').that.equals('CastError');
        });
    });

    describe('POST request to /user/reset-password/:token', () => {
        const { _id, email } = userDataToImport[1];
        const resetToken = 'test-reset-token';
        const newPassword = 'resetPassword123';
        const setResetToken = (expires) => User.updateOne({ _id }, {
            resetPasswordToken: crypto.createHash('sha256').update(resetToken).digest('hex'),
            resetPasswordExpires: expires,
        });

        it('should reject an expired token', async () => {
            await setResetToken(Date.now() - 1000);
            const res = await testServer.post(`/user/reset-password/${resetToken}`).send({ newPassword });
            expect(res).to.have.status(400);
        });

        it('should change the password once, then reject the same token', async () => {
            await setResetToken(Date.now() + 60000);

            const res = await testServer.post(`/user/reset-password/${resetToken}`).send({ newPassword });
            expect(res).to.have.status(200);

            const loginRes = await testServer.post('/user/login').send({ email, password: newPassword });
            expect(loginRes).to.have.status(201);

            const reusedRes = await testServer.post(`/user/reset-password/${resetToken}`).send({ newPassword });
            expect(reusedRes).to.have.status(400);
        });
    });

    describe('Rate limiting', () => {
        const { email } = userDataToImport[0];
        const post = (route, body) => testServer.post(`/user/${route}`).send(body);
        const repeat = async (times, request) => {
            for (let i = 0; i < times; i++) {
                expect(await request(i)).to.not.have.status(429);
            }
        };
        const expectLimited = (res) => {
            expect(res).to.have.status(429);
            expect(res.body.code).to.equal('RATE_LIMITED');
            expect(res).to.have.header('retry-after');
        };

        it('should block an account after 10 wrong passwords, without blocking other accounts', async () => {
            await repeat(10, () => post('login', { email, password: 'wrongPassword1' }));
            expectLimited(await post('login', { email, password: 'wrongPassword1' }));
            expectLimited(await post('login', { email: ` ${email.toUpperCase()}`, password: 'wrongPassword1' }));
            expect(await post('login', { email: userDataToImport[1].email, password: 'wrongPassword1' })).to.have.status(400);
        });

        it('should not count successful logins', async () => {
            await User.updateOne({ email }, { password: userDataToImport[0].password });
            await repeat(12, () => post('login', { email, password: 'testPassword123' }));
        });

        it('should block an IP after 50 failed logins across different accounts', async () => {
            await repeat(50, (i) => post('login', { email: `nobody${i}@gmail.com`, password: 'wrongPassword1' }));
            expectLimited(await post('login', { email: 'nobody50@gmail.com', password: 'wrongPassword1' }));
        });

        it('should limit registrations from one IP', async () => {
            await repeat(20, () => post('register', { email: 'not-an-email', password: 'x' }));
            expectLimited(await post('register', { email: 'not-an-email', password: 'x' }));
        });

        ['forgot-password', 'resend-verification'].forEach((route) => {
            it(`should limit ${route} requests for one email, whether or not it has an account`, async () => {
                for (const address of [email, 'nobody@gmail.com']) {
                    await repeat(5, () => post(route, { email: address }));
                    expectLimited(await post(route, { email: address }));
                }
            });
        });
    });

    describe('Email verification', () => {
        const password = 'verifyPassword123';
        const register = (email) => testServer.post('/user/register').send({ email, password });
        const login = (email) => testServer.post('/user/login').send({ email, password });
        const resend = (email) => testServer.post('/user/resend-verification').send({ email });
        const verify = (token) => testServer.post(`/user/verify-email/${token}`);
        const lastEmailedToken = () => sendMailStub.lastCall.args[0].html.match(/verify-email\/([a-f0-9]{64})"/)[1];

        it('should only allow login once the emailed link is used, and only accept it once', async () => {
            const email = 'verify1@gmail.com';
            await register(email);
            expect(sendMailStub.calledOnce).to.be.true;
            expect(sendMailStub.lastCall.args[0].to).to.equal(email);
            const token = lastEmailedToken();

            const blocked = await login(email);
            expect(blocked).to.have.status(403);
            expect(blocked.body.code).to.equal('EMAIL_NOT_VERIFIED');
            expect(blocked.body).to.not.have.property('token');

            expect(await verify(token)).to.have.status(200);
            expect(await login(email)).to.have.status(201);
            expect(await verify(token)).to.have.status(400);
        });

        it('should treat an email as the same account however it is capitalised', async () => {
            const res = await register('Mixed.Case@Gmail.com');
            expect(res).to.have.status(201);
            expect(res.body.user.email).to.equal('mixed.case@gmail.com');
            await verify(lastEmailedToken());

            expect(await register('mixed.case@gmail.com')).to.have.status(400);
            expect(await register('MIXED.CASE@GMAIL.COM')).to.have.status(400);

            const loginRes = await login('MIXED.case@gmail.com');
            expect(loginRes).to.have.status(201);

            // The token has to work on protected routes too
            const profile = await testServer.get('/user').set('Authorization', `Bearer ${loginRes.body.token}`);
            expect(profile).to.have.status(200);
            expect(profile.body.email).to.equal('mixed.case@gmail.com');

            sendMailStub.resetHistory();
            await testServer.post('/user/forgot-password').send({ email: 'Mixed.CASE@gmail.com' });
            expect(sendMailStub.calledOnce).to.be.true;
        });

        it('should not reveal that an account is unverified when the password is wrong', async () => {
            await register('verify2@gmail.com');
            const res = await testServer.post('/user/login').send({ email: 'verify2@gmail.com', password: 'wrongPassword1' });
            expect(res).to.have.status(400);
            expect(res.text).to.equal('Invalid email or password');
        });

        it('should reject unknown and expired links', async () => {
            await register('verify3@gmail.com');
            const token = lastEmailedToken();
            await User.updateOne({ email: 'verify3@gmail.com' }, { emailVerificationExpires: Date.now() - 1000 });
            expect(await verify(token)).to.have.status(400);
            expect(await verify('unknown')).to.have.status(400);
        });

        it('should wait before resending, then replace the old link', async () => {
            const email = 'verify4@gmail.com';
            await register(email);
            const oldToken = lastEmailedToken();

            await resend(email);
            expect(sendMailStub.callCount).to.equal(1);

            // Pretend the first email was sent two minutes ago
            await User.updateOne({ email }, { emailVerificationExpires: Date.now() + (24 * 60 - 2) * 60 * 1000 });
            expect(await resend(email)).to.have.status(200);
            expect(sendMailStub.callCount).to.equal(2);

            const newToken = lastEmailedToken();
            expect(await verify(oldToken)).to.have.status(400);
            expect(await verify(newToken)).to.have.status(200);
        });

        it('should respond the same way, without emailing, for unknown and verified accounts', async () => {
            const unknown = await resend('nobody@gmail.com');
            const verified = await resend(userDataToImport[0].email);
            expect(unknown).to.have.status(200);
            expect(unknown.body).to.deep.equal(verified.body);
            expect(sendMailStub.called).to.be.false;
        });

        it('should not keep the account when the verification email fails to send', async () => {
            sendMailStub.rejects(new Error('SMTP down'));
            expect(await register('verify5@gmail.com')).to.have.status(400);
            expect(await User.findOne({ email: 'verify5@gmail.com' })).to.be.null;
        });

        it('should verify the account when a password reset is completed', async () => {
            const email = 'verify6@gmail.com';
            await register(email);
            await testServer.post('/user/forgot-password').send({ email });
            const token = sendMailStub.lastCall.args[0].html.match(/reset-password\/([a-f0-9]{64})"/)[1];
            expect(await testServer.post(`/user/reset-password/${token}`).send({ newPassword: password })).to.have.status(200);
            expect(await login(email)).to.have.status(201);
        });

        describe('when signing in with Google', () => {
            // Signs a Google-style ID token with a test key and serves the matching public key
            const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
            const googleLogin = (email, sub) => {
                sinon.stub(process.env, 'GOOGLE_CLIENT_ID').value('test-client');
                const id_token = jwt.sign({ email, email_verified: true, sub }, privateKey, {
                    algorithm: 'RS256', keyid: 'test-key', audience: 'test-client', issuer: 'https://accounts.google.com',
                });
                sinon.stub(globalThis, 'fetch').callsFake(async (url) => ({
                    ok: true,
                    headers: new Headers({ 'cache-control': 'max-age=1' }),
                    json: async () => String(url).includes('certs')
                        ? { keys: [{ ...publicKey.export({ format: 'jwk' }), kid: 'test-key' }] }
                        : { id_token },
                }));
                return testServer.post('/user/google').send({ code: 'code' });
            };

            before(() => { process.env.GOOGLE_CLIENT_ID ??= ''; });

            it('should remove the password of an unverified account', async () => {
                const email = 'verify7@gmail.com';
                await register(email);
                expect(await googleLogin(email, 'google-7')).to.have.status(201);

                const user = await User.findOne({ email }).select('+password');
                expect(user.emailVerified).to.be.true;
                expect(user.password).to.be.undefined;
                expect(await login(email)).to.have.status(400);
            });

            it('should keep the password of a verified account', async () => {
                const email = 'verify8@gmail.com';
                await register(email);
                await verify(lastEmailedToken());
                expect(await googleLogin(email, 'google-8')).to.have.status(201);
                expect(await login(email)).to.have.status(201);
            });
        });
    });

    describe(`POST request to /user/google`, () => {
        it('should return a 400 status code when no Google credential is sent', async () => {
            //Act
            const res = await testServer
                .post('/user/google')
                .send({});

            //Assert
            expect(res).to.have.status(400);
            expect(res.text).to.equal('Google credential is required');
        });

        it('should return a 400 status code when an invalid Google credential is sent', async () => {
            //Act
            const res = await testServer
                .post('/user/google')
                .send({ code: 'not-a-google-code' });

            //Assert
            expect(res).to.have.status(400);
            expect(res.text).to.equal('Invalid Google credential');
        });
    });

    describe(`PUT request to /user/update-password`, () => {
        it('should return a 200 status code and the user when a well formed user is sent', async () => {
            //Arrange
            const { email } = userDataToImport[0];

            //Act
            const res = await testServer
                .put('/user/update-password')
                .set('Authorization', `Bearer ${token}`)
                .send({ newPassword: "newPassword123"});

            //Assert
            expect(res).to.have.status(200);
            expect(res.body).to.have.property('email').that.equals(email);
            expectNoSecrets(res.body);
        });

        it('should return a 401 status code when a user with no token updates password', async () => {
            //Act
            const res = await testServer
                .put('/user/update-password')
                .send({ newPassword: "newPassword123" });

            //Assert
            expect(res).to.have.status(401);
            expect(res.body.error).to.equal('Authentication failed: No token provided');
           
        });

        it('should return a 400 status code when a user updates password with a password that is too short', async () => {
            //Act
            const res = await testServer
                .put('/user/update-password')
                .set('Authorization', `Bearer ${token}`)
                .send({ newPassword: "newPass" });

            //Assert
            expect(res).to.have.status(400);
            expect(res.text).to.equal('["New password must be at least 8 characters and must contain at least one letter and one number"]');
        });
    });

    describe(`POST request to /user/add-cafe/:cafeId`, () => {
        it('should return a 200 status code and a message when the user adds a cafe', async () => {
            //Act
            const res = await testServer
                .post(`/user/add-cafe/${testCafeData[0]._id}`)
                .set('Authorization', `Bearer ${token}`);

            //Assert
            expect(res).to.have.status(200);
            expect(res.body).to.have.property('message').that.equals('Cafe added to user successfully');
            expect(res.body.user).to.have.property('cafes').that.is.an('array').that.has.lengthOf(1);
        });

        it('should return a 401 status code when a user with no token adds a cafe', async () => {
            //Act
            const res = await testServer
                .post(`/user/add-cafe/${testCafeData[0]._id}`);

            //Assert
            expect(res).to.have.status(401);
            expect(res.body.error).to.equal('Authentication failed: No token provided');
        });

        it('should return a 400 status code when a user tries to add a cafe that is already added', async () => {
            //Act
            const res = await testServer
                .post(`/user/add-cafe/${testCafeData[0]._id}`)
                .set('Authorization', `Bearer ${token}`);

            //Assert
            expect(res).to.have.status(400);
            expect(res.body.error).to.equal('Cafe already added');
        });
    });

    describe(`GET request to /user/cafes`, () => {
        it('should return a 200 status code and the cafes when the user fetches the cafes', async () => {
            //Act
            const res = await testServer
                .get('/user/cafes')
                .set('Authorization', `Bearer ${token}`);

            //Assert
            expect(res).to.have.status(200);
            expect(res.body.cafes).to.be.an('array').that.has.lengthOf(1);
            expect(res.body.cafes[0]).to.have.property('name').that.equals(testCafeData[0].name);
            expect(res.body.cafes[0]).to.have.property('locations').that.deep.equals(testCafeData[0].locations);
            expect(res.body.cafes[0]).to.have.property('description').that.equals(testCafeData[0].description);
        });

        it('should return a 401 status code when a user with no token tries to get cafes', async () => {
            //Act
            const res = await testServer
                .get('/user/cafes');

            //Assert
            expect(res).to.have.status(401);
            expect(res.body.error).to.equal('Authentication failed: No token provided');
        });
    });

    describe(`DELETE request to /user/:cafeId`, () => {
        it('should return a 200 status code and a message when the user deletes a cafe', async () => {
            //Act
            const res = await testServer
                .delete(`/user/${testCafeData[0]._id}`)
                .set('Authorization', `Bearer ${token}`);

            //Assert
            expect(res).to.have.status(200);
            expect(res.body).to.have.property('message').that.equals('Cafe deleted successfully');
            // expect(res.body.user).to.have.property('cafes').that.is.an('array').that.has.lengthOf(0);
            ;
        });

        it('should return a 401 status code when a user with no token deletes a cafe', async () => {
            //Act
            const res = await testServer
                .delete(`/user/${testCafeData[0]._id}`);

            //Assert
            expect(res).to.have.status(401);
            expect(res.body.error).to.equal('Authentication failed: No token provided');
        });

        it('should return a 400 status code when a user tries to delete a cafe that is not added', async () => {
            //Act
            const res = await testServer
                .delete(`/user/${testCafeData[0]._id}`)
                .set('Authorization', `Bearer ${token}`);

            //Assert
            expect(res).to.have.status(400);
            console.log(res.body.error);
            expect(res.body.error).to.equal('Cafe not found');
        });
    });

    describe(`GET request to /user/`,() => {
        it('should return a 200 status code and the user when the user fetches their profile', async () => {
            //Act
            const res = await testServer
                .get('/user')
                .set('Authorization', `Bearer ${token}`);

            //Assert
            expect(res).to.have.status(200);
            expect(res.body).to.have.property('email').that.equals(userDataToImport[0].email);
            expectNoSecrets(res.body);
            expect(res.body).to.have.property('cafes').that.is.an('array').that.has.lengthOf(0);
            expect(res.body).to.have.property('reviews').that.is.an('array').that.has.lengthOf(0);
        });

        it('should return a 401 status code when a user with no token tries to get their profile', async () => {
            //Act
            const res = await testServer
                .get('/user');

            //Assert
            expect(res).to.have.status(401);
            expect(res.body.error).to.equal('Authentication failed: No token provided');
        });
    });

    describe(`GET request to /user/isCafeSaved/:cafeId`, () => {
        it('should return a 200 status code and a message that the cafe is saved when the user checks if a cafe is saved', async () => {

            //Arrange
            await testServer
                .post(`/user/add-cafe/${testCafeData[0]._id}`)
                .set('Authorization', `Bearer ${token}`);
                
            //Act
            const res = await testServer
                .get(`/user/isCafeSaved/${testCafeData[0]._id}`)
                .set('Authorization', `Bearer ${token}`);

            //Assert
            expect(res).to.have.status(200);
            const parsedResponse = JSON.parse(res.text);
            expect(parsedResponse).to.deep.equal({ isSaved: true });
        });

        it('should return a 401 status code when a user with no token checks if a cafe is saved', async () => {
            //Act
            const res = await testServer
                .get(`/user/isCafeSaved/${testCafeData[0]._id}`);

            //Assert
            expect(res).to.have.status(401);
            expect(res.body.error).to.equal('Authentication failed: No token provided');
        });

        it('should return a 200 status code and a message that the cafe is not saved when a user checks if a cafe is saved that is not added', async () => {
            //Act
            const res = await testServer
                .get(`/user/isCafeSaved/${testCafeData[1]._id}`)
                .set('Authorization', `Bearer ${token}`);

            //Assert
            expect(res).to.have.status(200);
            const parsedResponse = JSON.parse(res.text);
            expect(parsedResponse).to.deep.equal({ isSaved: false });
        });
    });
    describe(`PUT request to /user/avatar`, () => {
        // 1x1 transparent PNG
        const pngBuffer = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=", "base64");
        const uploadedAvatars = [];

        after(() => {
            uploadedAvatars.forEach((avatar) => {
                fs.rmSync(path.join(avatarsDir, path.basename(avatar)), { force: true });
            });
        });

        it('should return a 200 status code and the new avatar path when a valid image is uploaded', async () => {
            //Act
            const res = await testServer
                .put('/user/avatar')
                .set('Authorization', `Bearer ${token}`)
                .attach('avatar', pngBuffer, { filename: 'avatar.png', contentType: 'image/png' });

            //Assert
            expect(res).to.have.status(200);
            expect(res.body).to.have.property('message').that.equals('Avatar updated');
            expect(res.body.avatar).to.match(/^\/uploads\/avatars\/.+\.png$/);
            uploadedAvatars.push(res.body.avatar);
            expect(fs.existsSync(path.join(avatarsDir, path.basename(res.body.avatar)))).to.be.true;
        });

        it('should serve the uploaded avatar and delete the previous one when the avatar is replaced', async () => {
            //Arrange
            const previousAvatar = uploadedAvatars[uploadedAvatars.length - 1];

            //Act
            const res = await testServer
                .put('/user/avatar')
                .set('Authorization', `Bearer ${token}`)
                .attach('avatar', pngBuffer, { filename: 'avatar.png', contentType: 'image/png' });
            uploadedAvatars.push(res.body.avatar);

            const imageRes = await testServer.get(res.body.avatar);

            //Assert
            expect(res).to.have.status(200);
            expect(res.body.avatar).to.not.equal(previousAvatar);
            expect(imageRes).to.have.status(200);
            expect(fs.existsSync(path.join(avatarsDir, path.basename(previousAvatar)))).to.be.false;
        });

        it('should return a 400 status code when no file is uploaded', async () => {
            //Act
            const res = await testServer
                .put('/user/avatar')
                .set('Authorization', `Bearer ${token}`);

            //Assert
            expect(res).to.have.status(400);
            expect(res.body.message).to.equal('No file uploaded');
        });

        it('should return a 400 status code when a non-image file is uploaded', async () => {
            //Act
            const res = await testServer
                .put('/user/avatar')
                .set('Authorization', `Bearer ${token}`)
                .attach('avatar', Buffer.from('not an image'), { filename: 'avatar.txt', contentType: 'text/plain' });

            //Assert
            expect(res).to.have.status(400);
            expect(res.body.message).to.equal('Only JPEG, PNG or WEBP images are allowed');
        });

        it('should return a 400 status code when the image is larger than 2MB', async () => {
            //Act
            const res = await testServer
                .put('/user/avatar')
                .set('Authorization', `Bearer ${token}`)
                .attach('avatar', Buffer.alloc(2 * 1024 * 1024 + 1), { filename: 'big.png', contentType: 'image/png' });

            //Assert
            expect(res).to.have.status(400);
            expect(res.body.message).to.equal('Avatar must be 2MB or smaller');
        });

        it('should return a 401 status code when a user with no token uploads an avatar', async () => {
            //Act
            const res = await testServer
                .put('/user/avatar')
                .attach('avatar', pngBuffer, { filename: 'avatar.png', contentType: 'image/png' });

            //Assert
            expect(res).to.have.status(401);
            expect(res.body.error).to.equal('Authentication failed: No token provided');
        });
    });
});
