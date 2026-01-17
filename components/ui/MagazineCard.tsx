"use client";

import React from "react";
import Image from "next/image";
import { Eye, Download, ArrowRight, Calendar, BookOpen, FileText } from "lucide-react";
import { IconButton } from "./IconButton";
import { Badge } from "./Badge";
import { motion } from "framer-motion";

export interface MagazineCardProps {
  title: string;
  coverImage: string;
  volume: number;
  issue: number;
  date: string;
  category?: string;
  isNew?: boolean;
  isLatestIssue?: boolean;
  onView?: () => void;
  onDownload?: () => void;
  onNavigate?: () => void;
  className?: string;
}

export function MagazineCard({
  title,
  coverImage,
  volume,
  issue,
  date,
  category = "Dergi",
  isNew = false,
  isLatestIssue = false,
  onView,
  onDownload,
  onNavigate,
  className = "",
}: MagazineCardProps) {
  return (
    <motion.div
      className={`bg-white rounded-2xl border border-stroke/30 p-2 md:p-3 flex flex-row gap-2 md:gap-3 relative overflow-hidden w-full h-[180px] md:h-[320px] ${className}`}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Cover Image Section */}
      <div className="relative flex-shrink-0 w-[100px] md:w-[191px] h-full">
        {/* Cover Image */}
        <motion.div
          className="relative w-full h-full"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <Image src={coverImage} alt={title} fill className="object-cover" sizes="191px" />

          {/* Latest Issue Badge */}
          {isLatestIssue && (
            <motion.div
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="bg-[#E53935] text-white text-md font-medium py-1 px-2 -rotate-90 origin-left translate-x-2 whitespace-nowrap rounded-br-lg rounded-bl-lg">
                Son Sayı
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top Section with Category and New Badge */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-stroke" />
            <span className="text-gray text-xs md:text-sm">{category}</span>
          </div>
          {isNew && (
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Badge variant="primary" className="text-xs px-2 py-0.5">
                YENİ
              </Badge>
            </motion.div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-[#112053] font-bold text-sm md:text-[20px] leading-tight mb-1 md:mb-4 line-clamp-2">
          {title}
        </h3>

        {/* Meta Information */}
        <div className="hidden md:flex flex-col gap-2 text-sm text-gray mb-auto">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              <span>
                Cilt: <strong className="text-dark">{volume}</strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <FileText className="w-4 h-4" />
              <span>
                Sayı: <strong className="text-dark">{issue}</strong>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
          </div>
        </div>

        {/* Mobile Meta - Compact */}
        <div className="flex md:hidden flex-wrap gap-x-3 gap-y-1 text-xs text-gray mb-auto">
          <span>
            Cilt: <strong className="text-dark">{volume}</strong>
          </span>
          <span>
            Sayı: <strong className="text-dark">{issue}</strong>
          </span>
          <span>{date}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 md:gap-2 mt-2 md:mt-4">
          <IconButton
            icon={Eye}
            variant="primary"
            size="md"
            shape="circle"
            label="Görüntüle"
            onClick={onView}
          />
          <IconButton
            icon={Download}
            variant="outline"
            size="md"
            shape="circle"
            label="İndir"
            onClick={onDownload}
          />
          <IconButton
            icon={ArrowRight}
            variant="outline"
            size="md"
            shape="circle"
            label="Detay"
            onClick={onNavigate}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default MagazineCard;
