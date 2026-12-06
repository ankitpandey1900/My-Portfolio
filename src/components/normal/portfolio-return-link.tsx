import Link from 'next/link';

type PortfolioPath = '/profile' | '/solar-system';

export function PortfolioReturnLink({
  href,
  className,
  children,
}: {
  href: PortfolioPath;
  className?: string;
  children: React.ReactNode;
}) {
  return <Link href={href} className={className}>{children}</Link>;
}
