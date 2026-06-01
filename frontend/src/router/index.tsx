import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy } from 'react';

const LandingPage = lazy(() => import('@/pages/landing/LandingPage'));
const AboutPage = lazy(() => import('@/pages/about/AboutPage'));
const DomainLayout = lazy(() => import('@/pages/domain/DomainLayout'));
const CapabilityPage = lazy(() => import('@/pages/domain/CapabilityPage'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/:domainId',
    element: <DomainLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="chat" replace />,
      },
      {
        path: ':capabilityId',
        element: <CapabilityPage />,
      },
    ],
  },
]);
