import type { Metadata } from 'next';
import { NormalPortfolio } from '@/components/normal/normal-portfolio';

export const metadata: Metadata = { title: 'Portfolio' };

export default function NormalPage() {
  return <NormalPortfolio />;
}
