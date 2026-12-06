import Image from 'next/image';

export function NormalBanner() {
  return (
    <Image
      src="/assets/profile-banner.webp"
      alt="Finally you found me"
      width={1080}
      height={360}
      priority
      className="block h-32 w-full rounded-xs object-cover sm:h-52"
    />
  );
}
