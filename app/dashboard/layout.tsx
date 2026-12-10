import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard',
  // Private/owner-only area: keep it out of search results and give it
  // its own canonical instead of inheriting the homepage one.
  alternates: {
    canonical: '/dashboard',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
