"use client";

import React from "react";
import Image from "next/image";
import { Button } from "./Button";
import { ArrowRight, Bell, Megaphone } from "lucide-react";
import { motion } from "framer-motion";

export interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
  buttonText?: string;
  onButtonClick?: () => void;
  className?: string;
}

export function HeroSection({
  title,
  subtitle,
  description,
  buttonText = "Makale Gönder",
  onButtonClick,
  className = "",
}: HeroSectionProps) {
  return (
    <section className={`my-10 relative max-w-[1440px] mx-auto  ${className}`}>
      {/* Background Image */}
      <div className="absolute inset-0 z-0 px-4 md:px-4 rounded-[30px]  overflow-hidden">
        <Image src="/card-mask.png" alt="Background" fill className="object-cover" priority />
      </div>

      {/* Content Container */}
      <div className="relative z-10 ">
        <div className="relative flex items-center justify-center min-h-[350px] lg:min-h-[440px]">
          {/* Left Side - Card Blocks (Absolute positioned) */}
          <motion.div
            className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 z-20"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-[515px] h-[439px]">
              <Image
                src="/card-blocks.png"
                alt="Makale Kategorileri"
                fill
                className="object-contain"
                sizes="514px"
              />
            </div>
          </motion.div>

          {/* Center - Main Content */}
          <div className="flex flex-col text-center items-center relative z-20 max-w-2xl mx-auto p-4 lg:px-20">
            {/* Subtitle Badge */}
            <Megaphone className="text-red mb-5 size-10" />

            <motion.div
              className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-primary font-medium text-md">{subtitle}</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-primary font-bold text-[28px] leading-tight mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {title}
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-dark text-sm md:text-base leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {description}
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button
                variant="primary"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                onClick={onButtonClick}
                className="bg-red hover:bg-red/90 border-0 shadow-lg hover:shadow-xl"
              >
                {buttonText}
              </Button>
            </motion.div>
          </div>

          {/* Right Side - Resource Card (with negative margin) */}
          <motion.div
            className="hidden lg:block absolute right-6 -top-10 z-20"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-[310px] h-[465px]">
              <Image
                src="/card-resource.png"
                alt="Kaynaklar"
                fill
                className="object-contain"
                sizes="320px"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
