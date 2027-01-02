import axios from "axios";
import { register, login, updatePassword, forgotPassword, resendVerification } from "../../../services/auth.service.jsx";
import { user, shortUserPassword, userWithInvalidEmail, newPassword } from "../../data/testUserData.js";

jest.mock("axios");

describe("AuthServiceTests", () => {

    describe("register service tests", () => {
       
            it('1 - should actually make the POST request to the /register endpoint with the right data', async () => {
                // Arrange
                axios.post.mockResolvedValueOnce({ data: { token: 'fakeToken' }, status: 201 });
                
                // Act
                const response = await register(user.email, user.password);
                
                // Assert
                expect(axios.post).toHaveBeenCalledWith(`http://localhost:3000/user/register`, {
                email: user.email,
                password: user.password,
                });
                expect(response).toEqual({ token: 'fakeToken' });
            });

            it('2 - should throw an error if the request fails', async () => {
                // Arrange
                axios.post.mockRejectedValueOnce({ response: { data: 'fakeError', status: 400 } });
                
                // Act
                const response = register(user.email, user.password);
                
                // Assert
                await expect(response).rejects.toThrow('fakeError');
            });

            it("3 - should have an unsuccesful request to the /register endpoint when there is no token provided", async () => {
                //Arrange
                const expectedMessage = "An error occurred during registration";
                axios.post.mockRejectedValueOnce(new Error());

                //Assert
                await expect(register(user.username, user.password)).rejects.toThrow(expectedMessage);
            }
            );

            it("4 - should return an error when registering with an existing email", async () => {
                // Arrange
                const expectedErrorMessage = "Unable to create an account with these details"; // Assuming this is the error message your backend sends
                axios.post.mockRejectedValueOnce({
                    response: {
                        status: 400,
                        data: expectedErrorMessage, // This simulates the error message returned by the server
                    },
                });
            
                // Act & Assert
                await expect(register(user.email, user.password)).rejects.toThrow(expectedErrorMessage);
            });

            it("5 - should return an error when registering with a short password", async () => {
                // Arrange
                const expectedErrorMessage = "Password must be at least 6 characters long and must contain at least one letter and one number"; // Assuming this is the error message your backend sends
                axios.post.mockRejectedValueOnce({
                    response: {
                        status: 400,
                        data: expectedErrorMessage, // This simulates the error message returned by the server
                    },
                });
            
                // Act & Assert
                await expect(register(shortUserPassword.email, shortUserPassword.password)).rejects.toThrow(expectedErrorMessage);
            });

            it("6 - should return an error when registering with an invalid email", async () => {
                // Arrange
                const expectedErrorMessage = "Please provide a valid email address"; // Assuming this is the error message your backend sends
                axios.post.mockRejectedValueOnce({
                    response: {
                        status: 400,
                        data: expectedErrorMessage, // This simulates the error message returned by the server
                    },
                });
            
                // Act & Assert
                await expect(register(userWithInvalidEmail.email, userWithInvalidEmail.password)).rejects.toThrow(expectedErrorMessage);
            });
    })

    it("should pass on the message when there are too many attempts", async () => {
        for (const request of [register, login, forgotPassword, resendVerification]) {
            axios.post.mockRejectedValueOnce({
                response: { status: 429, data: { error: "Too many attempts", code: "RATE_LIMITED" } },
            });
            await expect(request(user.email, user.password)).rejects.toMatchObject({
                message: "Too many attempts", code: "RATE_LIMITED",
            });
        }
    });

    describe("login service tests", () => {
            it('should pass on the code when the email is not verified', async () => {
                axios.post.mockRejectedValueOnce({
                    response: { status: 403, data: { error: 'Please verify', code: 'EMAIL_NOT_VERIFIED' } },
                });
                await expect(login(user.email, user.password)).rejects.toMatchObject({
                    message: 'Please verify', code: 'EMAIL_NOT_VERIFIED',
                });
            });

        it('7 - should actually make the POST request to the /login endpoint with the right data', async () => {
            // Arrange
            axios.post.mockResolvedValueOnce({ data: { token: 'fakeToken' }, status: 201 });
            
            // Act
            const response = await login(user.email, user.password);
            
            // Assert
            expect(axios.post).toHaveBeenCalledWith(`http://localhost:3000/user/login`, {
              email: user.email,
              password: user.password,
            });
            expect(response).toEqual({ token: 'fakeToken' });
          });

            it('8 - should throw an error if the request fails', async () => {
                // Arrange
                axios.post.mockRejectedValueOnce({ response: { data: 'fakeError', status: 400 } });
                
                // Act
                const response = login(user.email, user.password);
                
                // Assert
                await expect(response).rejects.toThrow('fakeError');
            });

            it("9 - should have an unsuccesful request to the /login endpoint when there is no token provided", async () => {
                //Arrange
                const expectedMessage = "An error occurred during login";
                axios.post.mockRejectedValueOnce(new Error());

                //Assert
                await expect(login(user.username, user.password)).rejects.toThrow(expectedMessage);
            }
            );

            it("10 - should return an error when logging in with an invalid email", async () => {
                // Arrange
                const expectedErrorMessage = "Invalid email or password"; // Assuming this is the error message your backend sends
                axios.post.mockRejectedValueOnce({
                    response: {
                        status: 400,
                        data: expectedErrorMessage, // This simulates the error message returned by the server
                    },
                });
            
                // Act & Assert
                await expect(login(userWithInvalidEmail.email, userWithInvalidEmail.password)).rejects.toThrow(expectedErrorMessage);
            });

            it("11 - should return an error when logging in with an invalid password", async () => {
                // Arrange
                const expectedErrorMessage = "Invalid email or password"; // Assuming this is the error message your backend sends
                axios.post.mockRejectedValueOnce({
                    response: {
                        status: 400,
                        data: expectedErrorMessage, // This simulates the error message returned by the server
                    },
                });
            
                // Act & Assert
                await expect(login(user.email, user.password)).rejects.toThrow(expectedErrorMessage);
            });
    });

    describe("updatePassword service tests", () => {

        it('12 - should actually make the PUT request to the /update-password endpoint with the right data', async () => {
            // Arrange
            axios.put.mockResolvedValueOnce({ data: { token: 'fakeToken' }, status: 200 });
            
            // Act
            const response = await updatePassword(newPassword);
            
            // Assert
            expect(axios.put).toHaveBeenCalledWith(`http://localhost:3000/user/update-password`, {
              newPassword: newPassword, 
            }, {
              headers: {
                Authorization: expect.stringContaining('Bearer'), // Ensure the Authorization header is passed
              },
            });
            expect(response).toEqual({ token: 'fakeToken' }); // Make sure the function returns the expected data
          });
    
        it('13 - should throw an error if the request fails', async () => {
            // Arrange
            axios.put.mockRejectedValueOnce({ response: { data: 'fakeError', status: 400 } });
            
            // Act
            const response = updatePassword(user.password);
            
            // Assert
            await expect(response).rejects.toThrow('fakeError');
        });
    
        it("14 - should have an unsuccessful request to the /update-password endpoint when there is no token provided", async () => {
            // Arrange
            const expectedMessage = "An error occurred during password update";
            axios.put.mockRejectedValueOnce(new Error(expectedMessage));
    
            // Assert
            await expect(updatePassword(user.password)).rejects.toThrow(expectedMessage);
        });
    
        it("15 - should return an error when updating password with a short password", async () => {
            // Arrange
            const expectedErrorMessage = "Password must be at least 6 characters long and must contain at least one letter and one number"; 
            axios.put.mockRejectedValueOnce({
                response: {
                    status: 400,
                    data: expectedErrorMessage, // Simulate the error message returned by the server
                },
            });
        
            // Act & Assert
            await expect(updatePassword(shortUserPassword.password)).rejects.toThrow(expectedErrorMessage);
        });
    });
});
