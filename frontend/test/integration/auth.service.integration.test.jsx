/**
 * @jest-environment node
 */
// Requires the backend running at NEXT_API_URL (default http://localhost:3000). Run with `npm run test:integration`.
import { register, login, updatePassword } from "../../services/auth.service.jsx";


describe("Integration Tests: Auth Service", () => {

    it('1 - should make the POST request to the /register endpoint with the correct data', async () => {
        // Arrange
        const user = { email: "test@example.com", password: "Test1234" };

        // Act
        const response = await register(user.email, user.password);

        // Assert
        expect(response).not.toHaveProperty("token");
        expect(response).toHaveProperty("user");
       
    });

    it('2 - should handle registration errors', async () => {
        // Arrange
        const user = { email: "test@example.com", password: "short" };
        
        try {
            // Act
            await register(user.email, user.password);
        } catch (error) {
            // Assert
            expect(error.message).toBe("Password must be at least 8 characters long and must contain at least one letter and one number");
        }
    });

    it('3 - should refuse to log in before the email is verified', async () => {
        // Arrange
        const user = { email: "test@example.com", password: "Test1234" };

        // Act & Assert
        await expect(login(user.email, user.password)).rejects.toMatchObject({ code: "EMAIL_NOT_VERIFIED" });
    });

    it('4 - should handle email login error', async () => {
        // Arrange
        const user = { email: "wrongemail@example.com", password: "Test1234" };

        try {
            // Act
            await login(user.email, user.password);
        }
        catch (error) {
            // Assert
            expect(error.message).toBe("Invalid email or password");
        }
    });

    it('5 - should handle password login error', async () => {
        // Arrange
        const user = { email: "test@example.com", password: "wrongpassword" };

        try {
            // Act
            await login(user.email, user.password);
        } catch (error) {
            // Assert
            expect(error.message).toBe("Invalid email or password");
        }
    });

});