import Image from 'next/image';

export function NormalBanner() {
  return (
    <Image
      src="/assets/banner.webp"
      alt="Astronaut with Earth reflected in the helmet, surrounded by planets"
      width={1199}
      height={672}
      priority
      className="w-full h-44 md:h-64 object-cover object-[50%_18%] block"
    />
  );
}
