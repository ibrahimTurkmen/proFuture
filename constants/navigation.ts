import { Home, Users, Edit3 } from "lucide-react";
import {
  MenuItemKey,
  HeaderActionKey,
  MenuItem,
  HeaderAction,
  JournalInfo,
} from "@/types/navigation";

/**
 * Ana menü öğeleri
 */
export const menuItems: MenuItem[] = [
  {
    key: MenuItemKey.SCOPE,
    label: "Amaç ve Kapsam",
    href: "/amac-ve-kapsam",
  },
  {
    key: MenuItemKey.ETHICS,
    label: "Etik İlkeler ve Yayın Politikası",
    href: "/etik-ilkeler",
  },
  {
    key: MenuItemKey.CALL_FOR_PAPERS,
    label: "Makale Çağrıları",
    href: "/makale-cagrilari",
  },
  {
    key: MenuItemKey.ISSUES,
    label: "Sayılar",
    href: "/sayilar",
  },
  {
    key: MenuItemKey.CONTACT,
    label: "İletişim",
    href: "/iletisim",
  },
];

/**
 * Header aksiyon butonları
 */
export const headerActions: HeaderAction[] = [
  {
    key: HeaderActionKey.EDITORIAL_BOARD,
    label: "Dergi Kurulu",
    href: "/dergi-kurulu",
    icon: Users,
    variant: "filled",
  },
  {
    key: HeaderActionKey.AUTHOR_GUIDE,
    label: "Yazar Rehberi",
    href: "/yazar-rehberi",
    icon: Edit3,
    variant: "outline",
  },
];

/**
 * Dergi bilgileri
 */
export const journalInfo: JournalInfo = {
  email: "profuture@gmail.com",
  issn: "345-255",
  startYear: 2025,
  period: "Yılda 2 Sayı",
};
