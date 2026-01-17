"use client";
import React from "react";
import {
  MagazineCard,
  MagazineCarousel,
  MagazineCarouselRef,
  HeroSection,
  ArticleListItem,
  CurrentIssueCover,
} from "@/components/ui";
import { Button } from "@/components/ui";
import { ArrowRight, Grid } from "@/components/icons";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { currentIssue, currentIssueArticles } from "@/constants/articles";
import ProfutureBanner from "@/components/ui/ProfutureBanner";
import { JournalIntroSection } from "@/components/ui";

import { magazines } from "@/constants/magazines";
export default function Home() {
  const carouselRef = React.useRef<MagazineCarouselRef>(null);
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(true);

  // Carousel state'ini kontrol et
  React.useEffect(() => {
    const interval = setInterval(() => {
      if (carouselRef.current) {
        setCanScrollPrev(carouselRef.current.canScrollPrev());
        setCanScrollNext(carouselRef.current.canScrollNext());
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}

      {/* Banner Section */}

      <ProfutureBanner href="/dergi" />

      {/* Journal Intro Section */}
      <JournalIntroSection
        subtitle="Dergi Amacı ve Kapsamı"
        title="Profuture Teknoloji Dergisi"
        description="Profuture Teknoloji Dergisi, 2022 yılında yayın hayatına başlayan; teknoloji, inovasyon, dijital dönüşüm ve geleceğin üretim modelleri ekseninde sosyal bilimler ile mühendislik ve fen bilimlerini bir araya getiren, uluslararası hakemli ve açık erişimli bir akademik yayındır."
        detailHref="/hakkimizda"
        coverImage="/dergison.png"
        issueNumber="01"
      />

      {/* Dergiler Section */}
      <section className="py-8 md:py-12">
        <div className="max-w-[1440px] mx-auto px-4 md:px-4 lg:px-0">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-6 md:mb-8">
            {/* Left Side - Title */}
            <div className="flex items-center gap-2 md:gap-6">
              <div>
                <p className="text-gray text-xs md:text-lg mb-1">Sayılar</p>
                <h2 className="text-primary font-bold text-xl md:text-[28px] leading-tight md:leading-[36px]">
                  Dergiler
                </h2>
              </div>

              {/* Prev Button - Controls Carousel */}
              <button
                onClick={() => carouselRef.current?.scrollPrev()}
                disabled={!canScrollPrev}
                className="hidden md:flex w-8 h-8 rounded-full bg-primary items-center justify-center text-white hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary"
                aria-label="Önceki"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {/* Next Button - Controls Carousel */}
              <button
                onClick={() => carouselRef.current?.scrollNext()}
                disabled={!canScrollNext}
                className="hidden md:flex w-8 h-8 rounded-full bg-primary items-center justify-center text-white hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary"
                aria-label="Sonraki"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Side - View All Button */}
            <Button
              variant="outline"
              icon={ArrowRight}
              iconPosition="right"
              className="border-stroke hover:border-primary text-sm md:text-base"
            >
              <span className="hidden sm:inline">Tümünü Görüntüle</span>
              <span className="sm:hidden">Tümü</span>
            </Button>
          </div>

          {/* Magazine Carousel */}
          <MagazineCarousel
            ref={carouselRef}
            magazines={magazines}
            onView={(id) => console.log("View", id)}
            onDownload={(id) => console.log("Download", id)}
            onNavigate={(id) => console.log("Navigate", id)}
          />
        </div>
      </section>

      {/* Hero Section */}
      <HeroSection
        title="Türkiye Ulusal Dijital Veri ve Altyapıları"
        subtitle="Makale Çağrısı"
        description="Bu dosya kapsamında; ulusal ölçekte dijital veri yönetimi, kamu ve özel sektörde teknoloji altyapıları, yapay zekâ uygulamaları, büyük veri analitiği, siber güvenlik, akıllı sistemler ve dijital dönüşüm odaklı özgün, güncel ve disiplinlerarası akademik çalışmalar değerlendirilecektir."
        buttonText="Makale Gönder"
        onButtonClick={() => console.log("Makale Gönder clicked")}
      />

      {/* Güncel Yazılar Section */}
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-0">
          {/* Grid Layout: Sol tarafta dergi kapağı, sağ tarafta makale listesi */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
            {/* Sol Taraf - Güncel Sayı Kapağı */}
            <div className="lg:col-span-4">
              <CurrentIssueCover
                issue={currentIssue}
                onView={() => console.log("View current issue")}
                onDownload={() => console.log("Download current issue")}
              />
            </div>

            {/* Sağ Taraf - Makale Listesi */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-4 md:mb-8">
                {/* Section Header */}
                <div>
                  <p className="text-gray text-xs md:text-sm lg:text-lg mb-1">
                    Profuture Teknoloji Dergisi
                  </p>
                  <h2 className="text-red font-bold text-xl md:text-[28px] leading-tight md:leading-[36px]">
                    Güncel Yazılar
                  </h2>
                </div>
                <Button
                  variant="outline"
                  icon={ArrowRight}
                  iconPosition="right"
                  className="border-stroke hover:border-primary text-sm md:text-base"
                >
                  <span className="hidden sm:inline">Tümünü Görüntüle</span>
                  <span className="sm:hidden">Tümü</span>
                </Button>
              </div>

              <div className="space-y-3 md:space-y-4">
                {currentIssueArticles.map((article) => (
                  <ArticleListItem
                    key={article.id}
                    article={article}
                    onView={() => console.log("View article", article.id)}
                    onDownload={() => console.log("Download article", article.id)}
                    onShare={() => console.log("Share article", article.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
