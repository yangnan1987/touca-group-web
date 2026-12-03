import type { MetadataRoute } from "next";
import { newsData } from "./data/newsData";
import { absoluteUrl } from "./lib/siteUrl";

export const dynamic = "force-static";

/** newsData 的日期是 YYYY.MM.DD。取最新一条，而不是构建时刻。 */
function latestNewsDate(): string {
  let best = 0;
  let iso = "";
  for (const item of newsData) {
    const match = /^(\d{4})\.(\d{2})\.(\d{2})$/.exec(item.date);
    if (!match) {
      throw new Error(`Unexpected news date: ${item.date}`);
    }
    const value = Number(match[1]) * 10000 + Number(match[2]) * 100 + Number(match[3]);
    if (value > best) {
      best = value;
      iso = `${match[1]}-${match[2]}-${match[3]}`;
    }
  }
  if (!iso) throw new Error("newsData is empty");
  return iso;
}

/**
 * 固定页的正文最后更新日期（YYYY-MM-DD），取自对应内容文件的最后一次提交。
 * CI 的 checkout 只有最新一次提交，不能在构建时用 git log。
 * 首页和 /news/ 不在此列，它们跟随 newsData 最新一条。
 */
const PAGE_UPDATED = {
  company: "2026-11-24",
  dental: "2026-10-01",
  care: "2026-10-01",
  education: "2026-10-01",
  realEstate: "2026-11-24",
  updates: "2026-08-18",
  privacy: "2026-10-01",
  sitePolicy: "2026-10-01",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const newsUpdated = latestNewsDate();

  return [
    {
      url: absoluteUrl("/"),
      lastModified: newsUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/company"),
      lastModified: PAGE_UPDATED.company,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/business/dental"),
      lastModified: PAGE_UPDATED.dental,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/business/care"),
      lastModified: PAGE_UPDATED.care,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/business/education"),
      lastModified: PAGE_UPDATED.education,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/business/real-estate"),
      lastModified: PAGE_UPDATED.realEstate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/news"),
      lastModified: newsUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/updates"),
      lastModified: PAGE_UPDATED.updates,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/privacy-policy"),
      lastModified: PAGE_UPDATED.privacy,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/site-policy"),
      lastModified: PAGE_UPDATED.sitePolicy,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
