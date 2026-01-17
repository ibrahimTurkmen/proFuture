"use client";

import React from "react";
import Image from "next/image";
import { CurrentIssue } from "@/constants/articles";
import { Download, Eye } from "lucide-react";

export interface CurrentIssueCoverProps {
  issue: CurrentIssue;
  onView?: () => void;
  onDownload?: () => void;
}

export function CurrentIssueCover({ issue, onView, onDownload }: CurrentIssueCoverProps) {
  return (
    <div className="relative bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-lg border border-[#E8E8E8]">
      {/* "Son Sayı" Badge */}
      <div className="absolute top-6 md:top-8 left-0 bg-[#DB0D15] text-white px-3 md:px-4 py-1.5 md:py-2 rounded-r-full font-medium text-xs md:text-sm z-10 shadow-md">
        Son Sayı
      </div>

      {/* Magazine Cover */}
      <div className="relative w-full aspect-[3/4] mb-4 md:mb-6 rounded-xl md:rounded-2xl overflow-hidden">
        <Image
          src={issue.coverImage}
          alt={issue.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          priority
        />
      </div>

      {/* Action Buttons */}
      <div className="flex  justify-center items-center gap-2 md:gap-3">
        {/* Download Button */}
        <button
          onClick={onDownload}
          className="w-10 md:w-12 h-10 md:h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="İndir"
        >
          <Download className="w-4 md:w-5 h-4 md:h-5 text-gray-600" />
        </button>

        {/* View Button */}
        <button
          onClick={onView}
          className="bg-primary text-white px-4 md:px-6 py-2.5 md:py-3 rounded-full font-medium text-sm md:text-base hover:bg-[#3A4FD8] transition-colors flex items-center justify-center gap-1.5 md:gap-2"
        >
          <Eye className="w-4 md:w-5 h-4 md:h-5" />
          Görüntüle
        </button>
      </div>
    </div>
  );
}

export default CurrentIssueCover;
