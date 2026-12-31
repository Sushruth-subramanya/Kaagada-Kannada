// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, expect, test, vi } from "vitest";
import RequireAuth from "./RequireAuth";

const auth = vi.hoisted(() => ({ isLoading: false, isAuthenticated: false }));
vi.mock("react-oidc-context", () => ({ useAuth: () => auth }));
afterEach(cleanup);

function open(state: Partial<typeof auth>) {
  Object.assign(auth, { isLoading: false, isAuthenticated: false }, state);
  render(
    <MemoryRouter initialEntries={["/home"]}>
      <Routes>
        <Route path="/login" element={<p>login page</p>} />
        <Route path="/home" element={<RequireAuth><p>secret</p></RequireAuth>} />
      </Routes>
    </MemoryRouter>
  );
}

test("sends a visitor to login", () => {
  open({});
  expect(screen.getByText("login page")).toBeDefined();
});

test("shows the page to a signed-in user", () => {
  open({ isAuthenticated: true });
  expect(screen.getByText("secret")).toBeDefined();
});

test("waits while checking the session", () => {
  open({ isLoading: true });
  expect(screen.getByText("Loading…")).toBeDefined();
});