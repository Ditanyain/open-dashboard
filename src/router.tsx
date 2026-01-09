import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Layout from "./Layout";
import DashboardPage from "./pages/DashboardPage";
import NotFoundPage from "./pages/NotFoundPage";
import QuizzesPage from "./pages/QuizzesPage";
import AttemptsPage from "./pages/AttemptsPage";
import ProtectedRoute from "./features/authentications/ProtectedRoute";
import GuestRoute from "./features/authentications/GuestRoute";
import AdministratorsPage from "./pages/AdministratorsPage";
import QuizGenerationsPage from "./pages/QuizGenerationPage";

const Router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", element: <DashboardPage /> },
      { path: "/quizzes", element: <QuizzesPage /> },
      { path: "/attempts", element: <AttemptsPage /> },
      { path: "/administrators", element: <AdministratorsPage /> },
      { path: "/quizzes/generations", element: <QuizGenerationsPage /> },
    ],
  },
  {
    path: "/auth/login",
    element: (
      <GuestRoute>
        <LoginPage />
      </GuestRoute>
    ),
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default Router;
