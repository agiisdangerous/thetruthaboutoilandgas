import type { Article } from "./article-types";

const article: Article = {
  slug: "canada-oil-sands-oligopoly",
  title: "Canada's Oil Sands Production is an Oligopoly",
  summary:
    "Canada's oil sands production is dominated by a few large companies, creating an oligopolistic market structure.",
  category: "Industry",
  image: "/img/production.jpg",
  readTime: "8 min read",

  content: [
    {
      type: "paragraph",
      text: "Not too long ago I was using my free trial of Google's Gemini 4 Argon when I noticed it didn't respond nearly as positively as I thought it would after I asked it about the future of AI. Instead, Argon warned me that advanced AI (or Artificial General Intelligence (AGI)) was psychopathic, an unguided force, more dangerous than nuclear weapons, and could very easily lead to the extinction of humanity.",
    },
  ],
};

export default article;
