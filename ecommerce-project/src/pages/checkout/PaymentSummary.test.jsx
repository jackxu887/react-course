import { it, expect, describe, vi, beforeEach } from "vitest";

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import { MemoryRouter, useLocation } from "react-router";
import { PaymentSummary } from "./PaymentSummary";

vi.mock("axios");
function Location() {
  const location = useLocation();
  return <div data-testid="url-path">{location.pathname}</div>;
}

describe("PaymentSummary component", () => {
  let paymentSummary;
  let loadCart;
  let user;

  beforeEach(() => {
    paymentSummary = {
      totalItems: 2,
      productCostCents: 2698,
      shippingCostCents: 0,
      totalCostBeforeTaxCents: 2698,
      taxCents: 270,
      totalCostCents: 2968,
    };

    loadCart = vi.fn();
    user = userEvent.setup();
  });

  it("Display the correct dollar amounts", () => {
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
      </MemoryRouter>
    );

    expect(screen.getByText("Items (2):")).toBeInTheDocument();

    expect(
      within(screen.getByTestId("payment-summary-product-cost")).getByText(
        "$26.98"
      )
    ).toBeInTheDocument();

    expect(
      screen.getByTestId("payment-summary-shipping-cost")
    ).toHaveTextContent("$0.00");
    expect(
      screen.getByTestId("payment-summary-total-before-tax")
    ).toHaveTextContent("$26.98");
    expect(screen.getByTestId("payment-summary-tax")).toHaveTextContent(
      "$2.70"
    );
    expect(screen.getByTestId("payment-summary-total")).toHaveTextContent(
      "$29.68"
    );
  });

  it("place order", async () => {
    render(
      <MemoryRouter>
        <PaymentSummary loadCart={loadCart} paymentSummary={paymentSummary} />
        <Location />
      </MemoryRouter>
    );

    const placeOrderButton = screen.getByTestId("place-order-button");
    await user.click(placeOrderButton);
    expect(axios.post).toHaveBeenCalledWith("/api/orders");
    expect(loadCart).toHaveBeenCalled();
    expect(screen.getByTestId("url-path")).toHaveTextContent("/orders");
  });
});
