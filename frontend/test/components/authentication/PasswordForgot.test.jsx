import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PasswordForgot from "../../../app/password-forgot/page.jsx";
import { forgotPassword } from "../../../services/auth.service.jsx";

jest.mock("../../../services/auth.service", () => ({ forgotPassword: jest.fn() }));

const submit = async () => {
  render(<PasswordForgot />);
  await userEvent.type(screen.getByLabelText(/Email/i), "test@example.com");
  await userEvent.click(screen.getByRole("button", { name: /Reset password/i }));
};

describe("PasswordForgot page", () => {
  it("should ask the user to check their email", async () => {
    forgotPassword.mockResolvedValueOnce({});
    await submit();
    expect(await screen.findByText("Check your email")).toBeInTheDocument();
  });

  it("should show an error instead when there are too many attempts", async () => {
    forgotPassword.mockRejectedValueOnce(Object.assign(new Error("Too many attempts"), { code: "RATE_LIMITED" }));
    await submit();
    expect(await screen.findByRole("alert")).toHaveTextContent("Too many attempts");
    expect(screen.queryByText("Check your email")).not.toBeInTheDocument();
  });
});
