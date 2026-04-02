import type { Metadata } from 'next';
import ComingSoonPage from '@/components/ComingSoonPage';

export const metadata: Metadata = {
  title: 'Documentation | Apex Logistics',
  description: 'Documentation for Apex Logistics is coming soon.',
};

export default function DocumentationPage() {
  return <ComingSoonPage />;
}
