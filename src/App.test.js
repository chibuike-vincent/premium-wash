import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Premium Wash branding", () => {
  render(<App />);
  const brand = screen.getAllByText(/PREMIUM WASH/i);
  expect(brand.length).toBeGreaterThan(0);
});

test("renders primary hero heading", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { level: 1, name: /premium laundry.*delivered to your door/i })
  ).toBeInTheDocument();
});
