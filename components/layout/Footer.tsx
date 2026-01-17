"use client";

import React from "react";
import { Mail, MapPin, User } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1E2A47] text-white">
      {/* Main Footer Content */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Dergi Editörü */}
          <div className="flex items-start gap-3 md:gap-4">
            <div className="w-10 md:w-12 h-10 md:h-12 rounded-full border-2 border-white/20 flex items-center justify-center flex-shrink-0">
              <User className="w-5 md:w-6 h-5 md:h-6 text-white" />
            </div>
            <div>
              <p className="text-white/60 text-xs mb-1">Dergi Editörü</p>
              <h3 className="font-semibold text-sm mb-1">Prof. Dr. Elif Başkaya Acar</h3>
              <a
                href="mailto:elif@gmail.com"
                className="text-white/80 text-xs hover:text-white transition-colors"
              >
                elif@gmail.com
              </a>
            </div>
          </div>

          {/* Mail Adresi */}
          <div className="flex items-start gap-3 md:gap-4">
            <div className="w-10 md:w-12 h-10 md:h-12 rounded-full border-2 border-white/20 flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 md:w-6 h-5 md:h-6 text-white" />
            </div>
            <div>
              <p className="text-white/60 text-xs mb-1">Mail Adresi</p>
              <a
                href="mailto:profuture@gmail.com"
                className="font-semibold text-sm hover:text-white/80 transition-colors"
              >
                profuture@gmail.com
              </a>
            </div>
          </div>

          {/* Profuture Teknoloji Yayınevi */}
          <div className="flex items-start gap-3 md:gap-4">
            <div className="w-10 md:w-12 h-10 md:h-12 rounded-full border-2 border-white/20 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 md:w-6 h-5 md:h-6 text-white" />
            </div>
            <div>
              <p className="text-white/60 text-xs mb-1">Profuture Teknoloji Yayınevi</p>
              <p className="text-white/80 text-xs leading-relaxed">
                Ahmet Kemal Mahallesi 1245. Cadde No: 10
                <br />
                Çankaya/Ankara
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer Text */}
        <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-white/10">
          <p className="text-white/60 text-xs leading-relaxed text-center max-w-4xl mx-auto">
            Bu sitede yer alan tüm yazılı, görsel ve uygulama içerikleri kaynak gösterilmeden
            kullanılamaz. Site içerisinde sunulan bilgiler yalnızca bilgilendirme amacıyla
            hazırlanmış olup, bu bilgilerin kullanımından doğabilecek her türlü sorumluluk
            kullanıcıya aittir. Siteye erişim sağlayan kullanıcılar, bu şartları okumayı, anlamayı
            ve kabul etmiş sayılır.
          </p>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#DB0D15] py-3">
        <div className="max-w-[1440px] mx-auto px-6">
          <p className="text-white text-xs text-center font-medium">
            Profuture Teknoloji - Tüm Hakları Saklıdır © 2025
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
