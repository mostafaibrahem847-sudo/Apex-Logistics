import type { Metadata } from 'next';
import ComingSoonPage from '@/components/ComingSoonPage';

export const metadata: Metadata = {
  title: 'Careers | Apex Logistics',
  description: 'Careers information for Apex Logistics is coming soon.',
};

export default function CareersPage() {
  return <ComingSoonPage />;
}
