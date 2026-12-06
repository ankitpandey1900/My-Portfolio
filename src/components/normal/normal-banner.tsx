import Image from 'next/image';

export function NormalBanner() {
  return (
    <Image
      src="/assets/profile-banner.webp"
      alt="Finally you found me"
      width={1080}
      height={360}
      priority
      className="w-full h-auto block"
    />
  );
}
