"use client";

import React from "react";
import Image from "next/image";
import { Badge } from "./Badge";
import { IconButton } from "./IconButton";
import { Eye, Download, FileText, Calendar, User } from "lucide-react";
import { Button } from "./Button";
import { ArrowRight } from "lucide-react";

export interface Article {
  id: number;
  title: string;
  category: string;
  categoryType: "iklim" | "arastirmaMakalesi";
  issue: string;
  authors: string[];
}

export interface CurrentArticlesProps {
  title?: string;
  subtitle?: string;
  articles: Article[];
  onViewAll?: () => void;
  className?: string;
}

export function CurrentArticles({
  title = "Güncel Yazılar",
  subtitle = "Profuture Teknoloji Dergisi",
  articles,
  onViewAll,
  className = "",
}: CurrentArticlesProps) {
  return (
    <section className={`py-12 ${className}`}>
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="bg-white rounded-3xl border border-stroke p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Side - Current Article Image */}
            <div className="lg:col-span-4">
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden">
                <Image
                  src="/current-article.png"
                  alt="Son Sayı"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
                {/* "Son Sayı" Badge on the left side */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20">
                  <div className="bg-red-500 text-white text-xs font-medium py-1.5 px-3 -rotate-90 origin-left translate-x-3 whitespace-nowrap">
                    Son Sayı
                  </div>
                </div>
                {/* Bottom Buttons */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
                  <IconButton
                    icon={Download}
                    variant="primary"
                    size="md"
                    shape="circle"
                    label="İndir"
                    className="bg-white text-primary hover:bg-gray-100"
                  />
                  <IconButton
                    icon={Eye}
                    variant="primary"
                    size="md"
                    shape="circle"
                    label="Görüntüle"
                    className="bg-primary text-white"
                  />
                </div>
              </div>
            </div>

            {/* Right Side - Articles List */}
            <div className="lg:col-span-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-gray text-sm mb-1">{subtitle}</p>
                  <h2 className="text-red-500 font-bold text-2xl md:text-3xl">{title}</h2>
                </div>
                <Button
                  variant="outline"
                  size="md"
                  icon={ArrowRight}
                  iconPosition="right"
                  onClick={onViewAll}
                  className="border-stroke hover:border-primary"
                >
                  Tümünü Görüntüle
                </Button>
              </div>

              {/* Articles List */}
              <div className="space-y-4">
                {articles.map((article) => (
                  <div
                    key={article.id}
                    className="bg-gray-50 rounded-xl p-4 border border-stroke hover:border-primary transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        {/* Category Badges */}
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="primary" className="text-xs px-2 py-0.5">
                            {article.category}
                          </Badge>
                          <Badge variant="beige" className="text-xs px-2 py-0.5">
                            {article.categoryType === "arastirmaMakalesi"
                              ? "Araştırma Makalesi"
                              : "İklim"}
                          </Badge>
                        </div>

                        {/* Title */}
                        <h3 className="text-dark font-semibold text-base mb-3 line-clamp-2">
                          <FileText className="inline w-4 h-4 mr-2 text-gray" />
                          {article.title}
                        </h3>

                        {/* Meta Information */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            <span>Sayfa: {article.issue}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <User className="w-4 h-4" />
                            <span className="truncate">
                              Elif Başkaya Acar, {article.authors.join(", ")}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <IconButton
                          icon={FileText}
                          variant="outline"
                          size="sm"
                          shape="circle"
                          label="Detay"
                        />
                        <IconButton
                          icon={Download}
                          variant="outline"
                          size="sm"
                          shape="circle"
                          label="İndir"
                        />
                        <IconButton
                          icon={Eye}
                          variant="primary"
                          size="sm"
                          shape="circle"
                          label="Görüntüle"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CurrentArticles;
