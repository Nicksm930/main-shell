import React, { Suspense } from "react";
import { RouterProvider } from "react-router";
import { createBrowserRouter, Router } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";

// Remote components
// const Layout = React.lazy(() => import("design_system/Layout"));
// const Header = React.lazy(() => import("remote_shell/Header"));
// const Button = React.lazy(() => import("design_system/Button"));
// const Input = React.lazy(() => import("design_system/Input"));
// const Card = React.lazy(() => import("design_system/Card"));
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />, // ✅ Layout with sidebar
    children: [
      { index: true, element: <h2>🏠 Home Page</h2> },
      { path: "masters", element: <h2>ℹ️ Masters Page</h2> },
      { path: "dashboard", element: <h2>📊 Dashboard Page</h2> },
      { path: "financials", element: <h2>⚙️ Financials Page</h2> },
      { path: "configurations", element: <h2>👥 Configurations Page</h2> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
