import type { Metadata } from 'next';
import ProjectsDashboardClient from '@/components/organisms/dashboard/ProjectsDashboardClient';

export const metadata: Metadata = {
  title: 'Projects Dashboard | Khater Group',
  description: 'Manage Khater Group portfolio projects stored in MySQL.',
};

export default function DashboardPage() {
  return <ProjectsDashboardClient />;
}
