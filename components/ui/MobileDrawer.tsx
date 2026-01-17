"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, Mail } from "lucide-react";
import { Button } from "./Button";
import { menuItems, headerActions, journalInfo } from "@/constants/navigation";

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  // Drawer açıkken body scroll'u engelle
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-stroke">
            <h2 className="text-lg font-bold text-primary-dark">Menü</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              aria-label="Kapat"
            >
              <X className="w-6 h-6 text-dark" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Journal Info */}
            <div className="p-4 bg-gray-50 border-b border-stroke">
              <a
                href={`mailto:${journalInfo.email}`}
                className="flex items-center gap-2 text-sm text-dark hover:text-primary transition-colors mb-3"
              >
                <Mail className="w-4 h-4" />
                <span>{journalInfo.email}</span>
              </a>
              <div className="space-y-1 text-xs text-dark">
                <div>
                  ISSN: <strong className="text-primary-dark">{journalInfo.issn}</strong>
                </div>
                <div>
                  Başlangıç: <strong className="text-primary-dark">{journalInfo.startYear}</strong>
                </div>
                <div>
                  Periyot: <strong className="text-primary-dark">{journalInfo.period}</strong>
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="p-4">
              <ul className="space-y-2">
                {menuItems.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center gap-3 px-4 py-3 text-dark hover:bg-primary/5 hover:text-primary transition-colors rounded-lg font-medium"
                    >
                      {item.icon && <item.icon className="w-5 h-5" />}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Action Buttons */}
            <div className="p-4 space-y-3 border-t border-stroke">
              {headerActions.map((action) => (
                <Link key={action.key} href={action.href} onClick={onClose}>
                  <Button
                    variant={action.variant === "filled" ? "primary" : "secondary"}
                    icon={action.icon}
                    iconPosition="left"
                    className={`w-full ${
                      action.variant === "filled"
                        ? "bg-light-green hover:bg-light-green/90 border-0"
                        : "!bg-light-green !bg-light-green !border-none !text-white mt-3 hover:bg-light-green hover:text-white"
                    }`}
                  >
                    {action.label}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MobileDrawer;
