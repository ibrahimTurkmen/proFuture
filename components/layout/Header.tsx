"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Search, Menu, Home, X } from "lucide-react";
import { Button, IconButton, MobileDrawer } from "@/components/ui";
import { menuItems, headerActions, journalInfo } from "@/constants/navigation";

export function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // TODO: Implement search functionality
      console.log("Searching for:", searchQuery);
    }
  };

  return (
    <>
      <header className="w-full">
        {/* Main Header */}
        <div className="bg-white shadow-sm">
          <div className=" mx-auto flex">
            {/* Logo Section */}
            <Link
              href="/"
              className="relative flex items-center justify-center bg-primary h-16 md:h-[135px] px-4 md:px-8 -ml-4 rounded-tr-[40px] md:rounded-tr-[77px] lg:rounded-tr-[77px]"
            >
              <Image
                src="/logo.png"
                alt="ProFuture"
                width={283}
                height={91}
                className="object-contain md:w-[283px] md:h-[91px]"
                priority
              />
            </Link>
            <div className="flex  w-full  flex-col">
              {/* Top Bar - Hidden on mobile */}
              <div className="bg-white hidden lg:block ">
                <div
                  className=" mx-auto px-4 bg-primary-dark pr-[60px]    relative h-10 w-full bg-primary-dark overflow-hidden
      before:content-['']
      before:absolute before:-left-[127px] before:-top-[19px]
      before:h-[154px] before:w-[154px]
      before:rounded-[100%]
      before:bg-white"
                >
                  <div className="flex items-center justify-between h-10">
                    {/* Email */}
                    <a
                      href={`mailto:${journalInfo.email}`}
                      className="ml-5 flex items-center gap-2 text-md text-white hover:text-primary transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>{journalInfo.email}</span>
                    </a>

                    {/* Journal Info */}
                    <div className="flex items-center gap-6 text-md text-white ">
                      <span className="hidden lg:inline">
                        ISSN: <strong className="text-white">{journalInfo.issn}</strong>
                      </span>
                      <span className="hidden lg:inline">
                        Başlangıç <strong className="text-white">{journalInfo.startYear}</strong>
                      </span>
                      <span className="hidden lg:inline">
                        Periyot: <strong className="text-white">{journalInfo.period}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 min-[1599px]:pr-[60px]">
                {/* Navigation - Hidden on mobile */}
                <Link href="/" className="flex flex-1 items-center pl-3 text-light-green">
                  <Home />{" "}
                </Link>
                <nav className="hidden min-[1200px]:flex flex-1 items-center justify-center">
                  <ul className="flex items-center gap-1 max-[1599px]:gap-0">
                    {menuItems.map((item) => (
                      <li key={item.key}>
                        <Link
                          href={item.href}
                          className="group relative flex text-base max-[1599px]:text-sm items-center gap-2 max-[1599px]:gap-1 px-4 max-[1599px]:px-2 py-2 text-dark hover:text-primary transition-colors font-normal whitespace-nowrap"
                        >
                          {item.icon && (
                            <item.icon className="w-5 h-5 max-[1599px]:w-4 max-[1599px]:h-4" />
                          )}
                          {item.key !== "home" && <span>{item.label}</span>}
                          <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary transition-all duration-300 ease-in-out group-hover:w-full"></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Action Buttons - Hidden on mobile, shown on desktop */}
                <div className="hidden min-[1200px]:flex items-center gap-3 max-[1599px]:gap-2">
                  {headerActions.map((action) => (
                    <Link key={action.key} href={action.href}>
                      <Button
                        variant={action.variant === "filled" ? "primary" : "secondary"}
                        icon={action.icon}
                        size="lg"
                        iconPosition="left"
                        className={
                          action.variant === "filled"
                            ? "bg-light-green hover:bg-light-green/90 border-0 max-[1599px]:text-sm max-[1599px]:px-3 max-[1599px]:py-1.5"
                            : "!bg-light-green !border-none !text-white hover:bg-light-green hover:text-white max-[1599px]:text-sm max-[1599px]:px-3 max-[1599px]:py-1.5"
                        }
                      >
                        {action.label}
                      </Button>
                    </Link>
                  ))}

                  {/* Search Button */}
                  <IconButton
                    icon={isSearchOpen ? X : Search}
                    variant="outline"
                    shape="circle"
                    size="lg"
                    label={isSearchOpen ? "Kapat" : "Ara"}
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                  />
                </div>

                {/* Mobile Actions */}
                <div className="flex max-[1199px]:flex min-[1200px]:hidden items-center gap-2">
                  {/* Search Button - Mobile */}
                  <IconButton
                    icon={isSearchOpen ? X : Search}
                    variant="outline"
                    shape="circle"
                    size="sm"
                    label={isSearchOpen ? "Kapat" : "Ara"}
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                  />

                  {/* Hamburger Menu Button */}
                  <button
                    onClick={() => setIsDrawerOpen(true)}
                    className="w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
                    aria-label="Menü"
                  >
                    <Menu className="w-6 h-6 text-dark" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Search Panel */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isSearchOpen ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-gradient-to-r from-primary to-primary-dark py-4 px-4 md:px-8">
            <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto">
              <div className="relative flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Makale, yazar veya anahtar kelime ara..."
                  className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all duration-200"
                  autoFocus={isSearchOpen}
                />
                <button
                  type="submit"
                  className="absolute right-2 px-6 py-2 bg-light-green text-white rounded-full hover:bg-light-green/90 transition-colors duration-200 font-medium"
                >
                  Ara
                </button>
              </div>
            </form>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
}

export default Header;
