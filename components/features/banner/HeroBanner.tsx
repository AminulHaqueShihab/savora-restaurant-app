import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { IBanner } from '@/lib/models/Banner';

interface HeroBannerProps {
  banner: IBanner;
}

export default function HeroBanner({ banner }: HeroBannerProps) {
  return (
    <section className="relative h-[500px] w-full overflow-hidden">
      {banner.imageUrl && (
        <Image
          src={banner.imageUrl}
          alt={banner.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      )}
      <div className="absolute inset-0 bg-black/40" />
      <div className="container relative z-10 flex h-full items-center px-4">
        <div className="max-w-2xl space-y-4 text-white">
          <h1 className="text-4xl font-bold md:text-5xl lg:text-6xl">{banner.title}</h1>
          {banner.subtitle && <p className="text-xl md:text-2xl">{banner.subtitle}</p>}
          {banner.ctaLabel && banner.ctaUrl && (
            <Button asChild size="lg" className="mt-4">
              <Link href={banner.ctaUrl}>{banner.ctaLabel}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

