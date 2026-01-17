// components/ProfutureBanner.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Hash, CalendarDays } from "@/components/icons";
import Button from "./Button";

type ProfutureBannerProps = {
  href?: string;
};

export default function ProfutureBanner({ href = "/dergi" }: ProfutureBannerProps) {
  return (
    <section className="relative overflow-hidden h-[400px] md:h-[500px] lg:h-[700px] flex items-center">
      <Image
        src="/mainSlider.jpg"
        alt="Profuture Teknoloji Dergisi banner"
        fill
        priority
        sizes="(max-width: 768px) 100vw, 1800px"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(56,189,248,0.18),transparent_55%)]" />
      <div className="absolute inset-0 backdrop-blur-[1px]" />

      <div className="relative max-w-[1440px] mx-auto w-full">
        <div className="mx-auto flex h-[230px] max-w-[1600px] items-center px-4 sm:px-0 md:h-[377px] md:px-4">
          <div className="w-full max-w-[680px]">
            <h1 className="font-semibold tracking-tight text-white text-[22px] sm:text-[24px] md:text-[28px]">
              Profuture Teknoloji Dergisi
              <br />
              Son Sayı Yayında
            </h1>

            <p className="mt-3 text-white/80 text-[14px] sm:text-[16px] md:text-[18px]">
              Protufure teknoloji mekanizmaları değişikliği <br /> alanlarında özgün akademik
              çalışmalar içeren <br /> yeni sayıya şimdi erişin.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-white/70 text-[12px] sm:text-[13px]">
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Cilt: 2
              </span>
              <span className="inline-flex items-center gap-2">
                <Hash className="h-4 w-4" />
                Sayı: 7
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                Haziran 2025
              </span>
            </div>

            <div className="mt-6">
              <Button className="bg-primary" size="lg">
                Dergiyi Görüntüle
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
