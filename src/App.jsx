import { Routes, Route, Navigate } from "react-router";

import Register from "./auth/Register";
import Login from "./auth/Login";
import ActivitiesPage from "./activities/ActivitiesPage";
import ActivityDetails from "./activities/ActivityDetails";
import Error404 from "./Error404.jsx";
import Layout from "./layout/Layout.jsx";

export default function App() {
  return (
    <Routes>
      <Route path = "/" element = {<Layout/>}>
        <Route path="/" element={<Navigate to="/activities" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/activity/:id" element={<ActivityDetails />} />
        <Route path="*" element={<Error404 />}/>
      </Route>
    </Routes>
  );
}