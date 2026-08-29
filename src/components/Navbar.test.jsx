import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Navbar from "./Navbar";

it("shows the total item count", () => {
    const cartContent = new Map([[1, 2], [2, 3]]);
    render(
        <MemoryRouter>
            <Navbar cartContent={cartContent} />
        </MemoryRouter>
    );
    expect(screen.getByText(/5/)).toBeInTheDocument();
});