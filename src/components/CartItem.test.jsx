import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect } from "vitest";
import CartItem from "./CartItem";

const props = {
    product: 1,
    title: "Backpack",
    image: "img.jpg",
    price: 10,
    quantity: 2,
};

it("shows the product title and subtotal", () => {
    render(<CartItem {...props} updateQuantity={vi.fn()} removeFromCart={vi.fn()} />);
    expect(screen.getByText("Backpack")).toBeInTheDocument();
    expect(screen.getByText("€20.00")).toBeInTheDocument();
});

it("calls updateQuantity when + is clicked", async () => {
    const updateQuantity = vi.fn();
    render(<CartItem {...props} updateQuantity={updateQuantity} removeFromCart={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: "+" }));
    expect(updateQuantity).toHaveBeenCalledWith(1, 3);
});

it("calls removeFromCart when Remove is clicked", async () => {
    const removeFromCart = vi.fn();
    render(<CartItem {...props} updateQuantity={vi.fn()} removeFromCart={removeFromCart} />);
    await userEvent.click(screen.getByRole("button", { name: /remove/i }));
    expect(removeFromCart).toHaveBeenCalledWith(1);
});