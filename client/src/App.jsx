import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import Classes from "./pages/Classes";
import Forum from "./pages/Forum";
import Details from "./pages/Details";
import Payment from "./pages/Payment";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./dashboard/Dashboard";
import Error from "./pages/Error";
import Membership from "./pages/Membership";
export default function App() {
  return (
    <Routes>

      <Route element={<Layout />}>

        <Route index element={<Home />} />

        <Route
          path="/classes"
          element={<Classes />}
        />

        <Route
          path="/forum"
          element={<Forum />}
        />

        <Route
          path="/details/:id"
          element={<Details />}
        />

        <Route
          path="/payment/:id"
          element={<Payment />}
        />

      </Route>

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard/*"
        element={<Dashboard />}
      />

      <Route
        path="*"
        element={<Error />}
      />
      <Route
        path="/membership"
        element={<Membership />}
      />

    </Routes>


  );
}