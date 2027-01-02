import axios from "axios";
import { sendContactMessage } from "../../../services/contact.service.jsx";

jest.mock("axios");

const form = { firstName: "Jane", lastName: "Doe", email: "jane@example.com", message: "Hello" };

describe("ContactServiceTests", () => {
  it("should pass on the message when too many messages have been sent", async () => {
    axios.post.mockRejectedValueOnce({
      response: { status: 429, data: { error: "Too many messages", code: "RATE_LIMITED" } },
    });
    await expect(sendContactMessage(form)).rejects.toThrow("Too many messages");
  });

  it("should join validation errors into one message", async () => {
    axios.post.mockRejectedValueOnce({ response: { status: 400, data: ["No name.", "No email."] } });
    await expect(sendContactMessage(form)).rejects.toThrow("No name. No email.");
  });
});
