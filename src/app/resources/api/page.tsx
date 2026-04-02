import type { Metadata } from 'next';
import ComingSoonPage from '@/components/ComingSoonPage';

export const metadata: Metadata = {
  title: 'API | Apex Logistics',
  description: 'API information for Apex Logistics is coming soon.',
};

export default function ApiPage() {
  return <ComingSoonPage />;
}
