import { createPortfolioShareImage } from '@/components/metadata/portfolio-share-image';

export const alt = 'Ankit Pandey — Portfolio preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return createPortfolioShareImage();
}
