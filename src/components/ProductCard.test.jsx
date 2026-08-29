import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, beforeEach } from "vitest";
import ProductCard from "./ProductCard";

beforeEach(() => {
    global.fetch = vi.fn(() =>
        Promise.resolve({
            json: () => Promise.resolve({
                id: 1, title: "Backpack", price: 20, description: "desc", image: "img.jpg",
            }),
        })
    );
});

it("renders the product once loaded", async () => {
    render(<ProductCard product={1} addToCart={vi.fn()} />);
    expect(await screen.findByText("Backpack")).toBeInTheDocument();
});

it("calls addToCart with the product id and quantity", async () => {
    const addToCart = vi.fn();
    render(<ProductCard product={1} addToCart={addToCart} />);
    await screen.findByText("Backpack");

    await userEvent.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(addToCart).toHaveBeenCalledWith(1, 1); // default quantity is 1
});