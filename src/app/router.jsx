import { createBrowserRouter } from 'react-router'
import WorkshopLayout from '@/features/workshop/components/WorkshopLayout'
import WorkspaceLoading from '@/features/workshop/components/WorkspaceLoading'

const page = loader => async () => ({ Component: (await loader()).default })

export const router = createBrowserRouter([
  { element: <WorkshopLayout />, hydrateFallbackElement: <WorkspaceLoading />, children: [
    { index: true, lazy: page(() => import('@/features/workshop/pages/DashboardPage')) },
    { path: 'projects', lazy: page(() => import('@/features/workshop/pages/ProjectsPage')) },
    { path: 'production', lazy: page(() => import('@/features/workshop/pages/ProductionPage')) },
    { path: 'inventory', lazy: page(() => import('@/features/workshop/pages/InventoryPage')) },
    { path: 'tasks', lazy: page(() => import('@/features/workshop/pages/TasksPage')) },
    { path: 'catalog', lazy: page(() => import('@/features/workshop/pages/CatalogPage')) },
    { path: 'quality', lazy: page(() => import('@/features/workshop/pages/QualityPage')) },
    { path: 'warranty', lazy: page(() => import('@/features/workshop/pages/WarrantyPage')) },
    { path: 'team', lazy: page(() => import('@/features/workshop/pages/TeamPage')) },
    { path: 'settings', lazy: page(() => import('@/features/workshop/pages/SettingsPage')) },
    { path: 'reports', lazy: page(() => import('@/features/workshop/pages/ReportsPage')) },
    { path: '*', lazy: page(() => import('@/features/workshop/pages/NotFoundPage')) },
  ] },
])
