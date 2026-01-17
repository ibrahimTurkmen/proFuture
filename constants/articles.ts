export interface Article {
  id: number;
  title: string;
  category: "İklim" | "Araştırma Makalesi" | "Derleme" | "İnceleme";
  pages: string;
  authors: string[];
}

export const currentIssueArticles: Article[] = [
  {
    id: 1,
    title: "Türkiye'nin Teknoloji Politikaları ve Döngüsel Ekonomi",
    category: "İklim",
    pages: "12-28",
    authors: ["Elif Başkaya Acar", "Emre Taran", "Halil Başar"],
  },
  {
    id: 2,
    title: "Türkiye'nin Teknoloji Politikaları ve Döngüsel Ekonomi",
    category: "Araştırma Makalesi",
    pages: "12-28",
    authors: ["Elif Başkaya Acar", "Emre Taran", "Halil Başar"],
  },
  {
    id: 3,
    title: "Türkiye'nin Teknoloji Politikaları ve Döngüsel Ekonomi",
    category: "Araştırma Makalesi",
    pages: "12-28",
    authors: ["Elif Başkaya Acar", "Emre Taran", "Halil Başar"],
  },
  {
    id: 4,
    title: "Türkiye'nin Teknoloji Politikaları ve Döngüsel Ekonomi",
    category: "İklim",
    pages: "12-28",
    authors: ["Elif Başkaya Acar", "Emre Taran", "Halil Başar"],
  },
];

export interface CurrentIssue {
  id: number;
  title: string;
  coverImage: string;
  issueNumber: number;
  date: string;
  description: string;
}

export const currentIssue: CurrentIssue = {
  id: 1,
  title: "VERİ ODAKLI MEKANİZMALAR",
  coverImage: "/current-article.png",
  issueNumber: 8,
  date: "Aralık 2024",
  description: "Profuture Teknoloji Dergisi",
};
