// components/ui/JournalIntroSection.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import Button from "./Button";

type JournalIntroSectionProps = {
  subtitle?: string;
  title?: string;
  description?: string;
  detailHref?: string;
  coverImage?: string;
  issueNumber?: string;
};

export default function JournalIntroSection({
  subtitle = "Dergi Amacı ve Kapsamı",
  title = "Profuture Teknoloji Dergisi",
  description = "Profuture Teknoloji Dergisi, 2022 yılında yayın hayatına başlayan; teknoloji, inovasyon, dijital dönüşüm ve geleceğin üretim modelleri ekseninde sosyal bilimler ile mühendislik ve fen bilimlerini bir araya getiren, uluslararası hakemli ve açık erişimli bir akademik yayındır.",
  detailHref = "/hakkimizda",
  coverImage = "/dergison.png",
}: JournalIntroSectionProps) {
  return (
    <section className="relative bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-0 md:px-4 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 py-12 pb-0 lg:py-16 lg:pb-0">
          {/* Sol Taraf - Dergi Bilgisi */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <p className="text-gray text-lg mb-2">{subtitle}</p>
            <h2 className="text-primary font-bold text-2xl md:text-3xl mb-4">{title}</h2>
            <p className="text-dark/70 text-sm md:text-lg leading-relaxed mb-6 max-w-lg">
              {description}
            </p>
            <div>
              <Link href={detailHref}>
                <Button
                  variant="outline"
                  size="md"
                  icon={ArrowRight}
                  iconPosition="right"
                  className="border-stroke hover:border-primary"
                >
                  Detay
                </Button>
              </Link>
            </div>
          </div>

          {/* Sağ Taraf - Dergi Kapağı (Sadece Desktop) */}
          <div className="hidden lg:flex relative items-start justify-end order-1 lg:order-2 -mt-[280px]">
            <div
              className="relative group"
              style={{
                perspective: "1000px",
              }}
            >
              {/* Kapak Görseli */}
              <div className="relative w-[500px] xl:w-[600px] 2xl:w-[740px] h-[550px] xl:h-[620px] 2xl:h-[700px]">
                <Image
                  src={coverImage}
                  alt="Profuture Teknoloji Dergisi Kapağı"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1280px) 500px, (max-width: 1536px) 600px, 740px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
