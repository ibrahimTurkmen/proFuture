"use client";

import React from "react";
import { Article } from "@/constants/articles";
import { FileText, User, Eye, Download, Share2 } from "lucide-react";
import { motion } from "framer-motion";

export interface ArticleListItemProps {
  article: Article;
  onView?: () => void;
  onDownload?: () => void;
  onShare?: () => void;
}

export function ArticleListItem({ article, onView, onDownload, onShare }: ArticleListItemProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "İklim":
        return "bg-[#273D89] text-white";
      case "Araştırma Makalesi":
        return "bg-[#F6F8FF] text-primary";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <motion.div
      className="bg-white rounded-xl md:rounded-2xl border border-[#E8E8E8] p-2 md:py-4  shadow-md transition-shadow"
      whileHover={{
        scale: 1.01,
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Main Flex Container - Row on desktop, Column on mobile */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Left Side - Content */}
        <div className="flex-1">
          {/* Category Badge */}
          <div className="flex items-center gap-2 mb-2 md:mb-3">
            <span
              className={`px-2.5 md:px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                article.category
              )}`}
            >
              {article.category}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-[#1A1A1A] font-semibold text-base md:text-lg mb-2 md:mb-3 leading-tight">
            <FileText className="inline-block w-4 md:w-5 h-4 md:h-5 mr-2 text-gray-400" />
            {article.title}
          </h3>

          {/* Meta Information */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs md:text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <FileText className="w-3.5 md:w-4 h-3.5 md:h-4" />
              <span>
                Sayfa: <b>{article.pages}</b>{" "}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <User className="w-3.5 md:w-4 h-3.5 md:h-4" />
              <span className="line-clamp-1">{article.authors.join(", ")}</span>
            </div>
          </div>
        </div>

        {/* Right Side - Action Buttons */}
        <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
          {/* Share Button */}
          <button
            onClick={onShare}
            className="w-9 md:w-10 h-9 md:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
            aria-label="Paylaş"
          >
            <Share2 className="w-3.5 md:w-4 h-3.5 md:h-4 text-gray-600" />
          </button>

          {/* Download Button */}
          <button
            onClick={onDownload}
            className="w-9 md:w-10 h-9 md:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
            aria-label="İndir"
          >
            <Download className="w-3.5 md:w-4 h-3.5 md:h-4 text-gray-600" />
          </button>

          {/* View Button - Primary Color */}
          <button
            onClick={onView}
            className="bg-primary text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full font-medium text-xs md:text-sm hover:bg-primary-dark transition-colors flex items-center justify-center gap-1.5 md:gap-2"
          >
            <Eye className="w-3.5 md:w-4 h-3.5 md:h-4" />
            Görüntüle
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default ArticleListItem;
