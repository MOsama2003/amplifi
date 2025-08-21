import React from "react";
import { Navigate } from "react-router-dom";
import ErrorPage from "../pages/error";
import LikedPosts from "../pages/home/LikedPosts";
import Help from "../pages/footerLinks/Help";
import Safety from "../pages/footerLinks/Safety";
import CommunityGuidelines from "../pages/footerLinks/CommunityGuidelines";
import Terms from "../pages/footerLinks/Terms";
import Privacy from "../pages/footerLinks/Privacy";
import Copyright from "../pages/footerLinks/Copyright";
import CommonLayout from "../components/layouts/CommonLayout";
import UserProfile from "../pages/profile/UserProfile";
import Feed from "../pages/home/Feed";
import ConfirmEmail from "../pages/confirmEmail";

const routes = [
  {
    path: "/",
    element: <Navigate to={"/home"} replace />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/home",
    element: <CommonLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Feed />,
      },
      {
        path: "/home/liked-posts",
        element: <LikedPosts />,
      },
    ],
  },
  {
    path: "/profile",
    element: <CommonLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <UserProfile />,
      },
    ],
  },
  {
    path: "/help",
    element: <Help />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/safety",
    element: <Safety />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/community-guidelines",
    element: <CommunityGuidelines />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/terms",
    element: <Terms />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/privacy",
    element: <Privacy />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/copyright",
    element: <Copyright />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/confirm-email",
    element: <ConfirmEmail/>,
    errorElement: <ErrorPage />
  }
];

export default routes;
