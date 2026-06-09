import "@ant-design/v5-patch-for-react-19";

import React from "react";
import ReactDOM from "react-dom/client";
import { RouteObject, RouterProvider, createBrowserRouter } from "react-router-dom";
import "./styles/reset.css";
import "./styles/fonts.css";
import "./styles/index.css";

import App from "./App.tsx";
// import ErrorBoundary from "utils/ErrorBoundary";
import Login from "pages/Login";
import DashboardLayout from "layout/DashboardLayout";
import Dashboard from "pages/Dashboard";
import Users from "pages/Users";
import NotFound404 from "components/NotFound404.tsx";
import ErrorElement from "components/ErrorElement.tsx";
import { Provider } from "react-redux";
import store from "store/index.ts";

const routes: RouteObject[] = [
  { path: "/", element: <Login /> },
  // {
  //   path: "/register",
  //   element: <Register />,
  // },
  // {
  //   path: "/forgot-password",
  //   element: <ForgotPassword />,
  // },
  // {
  //   path: "/reset-password/:token",
  //   element: <ResetPassword />,
  // },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { path: "", element: <Dashboard /> },
      { path: "users", element: <Users /> },
    ],
  },
  { path: "*", element: <NotFound404 /> },
].map((item) => ({ ...item, errorElement: <ErrorElement /> }));

const router = createBrowserRouter(routes);

if (import.meta.hot) {
  import.meta.hot.dispose(() => router.dispose());
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <App>
        <RouterProvider router={router} />
      </App>
    </Provider>
  </React.StrictMode>,
);
