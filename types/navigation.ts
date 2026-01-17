import { LucideIcon } from "lucide-react";

/**
 * Ana menü öğeleri için enum
 */
export enum MenuItemKey {
  HOME = "home",
  SCOPE = "scope",
  ETHICS = "ethics",
  CALL_FOR_PAPERS = "call-for-papers",
  ISSUES = "issues",
  CONTACT = "contact",
}

/**
 * Header aksiyon butonları için enum
 */
export enum HeaderActionKey {
  EDITORIAL_BOARD = "editorial-board",
  AUTHOR_GUIDE = "author-guide",
}

/**
 * Menü öğesi tipi
 */
export interface MenuItem {
  key: MenuItemKey;
  label: string;
  href: string;
  icon?: LucideIcon;
}

/**
 * Header aksiyon butonu tipi
 */
export interface HeaderAction {
  key: HeaderActionKey;
  label: string;
  href: string;
  icon?: LucideIcon;
  variant: "filled" | "outline";
}

/**
 * Dergi bilgileri tipi
 */
export interface JournalInfo {
  email: string;
  issn: string;
  startYear: number;
  period: string;
}
