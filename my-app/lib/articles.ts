import type { Article } from "./articles/article-types";

import oilandgasOligopoly from "./articles/oil-and-gas-oligopoly";
import cenovusGreenwashing from "./articles/cenovus-accused-of-greenwashing";
import suncorAirPollution from "./articles/suncor-air-pollution";

export type { Article } from "./articles/article-types";

export const articles: Article[] = [
  oilandgasOligopoly,
  suncorAirPollution,
  cenovusGreenwashing,
  // environmentArticle,
  // jobsArticle,
];

export const categoryNames = [
  "Companies",
  "Industry",
  // "Health",
  // "Environment",
] as const;
