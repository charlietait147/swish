import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import VerifyEmail from "../../../app/verify-email/[token]/page.jsx";
import { verifyEmail } from "../../../services/auth.service.jsx";

jest.mock("../../../services/auth.service", () => ({ verifyEmail: jest.fn() }));
jest.mock("next/navigation", () => ({ useParams: () => ({ token: "abc" }) }));

describe("VerifyEmail page", () => {
  beforeEach(() => jest.clearAllMocks());

  it("should only verify once the button is clicked", async () => {
    verifyEmail.mockResolvedValueOnce({});
    render(<VerifyEmail />);
    expect(verifyEmail).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole("button", { name: "Verify email" }));

    expect(verifyEmail).toHaveBeenCalledWith("abc");
    expect(await screen.findByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/login");
  });

  it("should show an error when the link has expired", async () => {
    verifyEmail.mockRejectedValueOnce(new Error("Link expired"));
    render(<VerifyEmail />);
    await userEvent.click(screen.getByRole("button", { name: "Verify email" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Link expired");
  });
});
