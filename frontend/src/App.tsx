import { useInternetIdentity } from './hooks/useInternetIdentity';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import CreateCapsulePage from './pages/CreateCapsulePage';
import ReadCapsulePage from './pages/ReadCapsulePage';
import Layout from './components/Layout';

function RootComponent() {
    const { identity } = useInternetIdentity();
    return identity ? <Layout><Outlet /></Layout> : <LoginPage />;
}

const rootRoute = createRootRoute({
    component: RootComponent
});

const dashboardRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: DashboardPage
});

const createRoute_ = createRoute({
    getParentRoute: () => rootRoute,
    path: '/create',
    component: CreateCapsulePage
});

const readRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/capsule/$id',
    component: ReadCapsulePage
});

const routeTree = rootRoute.addChildren([dashboardRoute, createRoute_, readRoute]);

const router = createRouter({ routeTree });

export default function App() {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <RouterProvider router={router} />
            <Toaster />
        </ThemeProvider>
    );
}
