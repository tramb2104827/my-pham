'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Banner } from '@/types/catalog';

type HeroCarouselProps = {
  banners: Banner[];
};

export function HeroCarousel({ banners }: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const slides = useMemo(() => banners ?? [], [banners]);

  if (!slides.length) return null;

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blush-100 to-blush-300 p-6 shadow-pastel">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 4500 }}
        loop
        pagination={{ clickable: true }}
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
      >
        {slides.map((banner, index) => (
          <SwiperSlide key={banner.title}>
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: index === active ? 1 : 0.6, y: 0 }}
                className="space-y-4"
              >
                <p className="text-sm uppercase tracking-[0.3em] text-blush-500">
                  Ưu đãi giới hạn
                </p>
                <h1 className="font-display text-4xl md:text-5xl text-cocoa leading-tight">
                  {banner.title}
                </h1>
                <p className="text-lg text-cocoa/70">{banner.subtitle}</p>
                {banner.ctaLabel && banner.ctaLink && (
                  <Link
                    href={banner.ctaLink}
                    className="inline-flex items-center gap-2 rounded-full bg-cocoa px-6 py-3 text-white"
                  >
                    {banner.ctaLabel}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                )}
              </motion.div>
              <div className="relative h-72">
                {banner.desktopImage && (
                  <Image
                    src={banner.desktopImage}
                    alt={banner.title}
                    fill
                    className="object-contain"
                  />
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

