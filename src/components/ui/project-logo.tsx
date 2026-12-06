import Image from 'next/image';

/** Project logo, or the first letter on a tile when the project has no logo. */
export function ProjectLogo({ name, logo, className = 'size-12' }: { name: string; logo?: string | undefined; className?: string }) {
  return (
    <div className={`${className} shrink-0 rounded-xl border border-current/15 bg-current/5 grid place-items-center overflow-hidden`}>
      {logo ? (
        <Image src={logo} alt={`${name} logo`} width={64} height={64} className="size-full object-contain p-1.5" />
      ) : (
        <span className="font-display font-bold text-lg opacity-70">{name[0]}</span>
      )}
    </div>
  );
}
