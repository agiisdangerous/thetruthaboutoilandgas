import type { Article } from "./article-types";

const article: Article = {
  slug: "suncor-air-pollution",
  title: "Suncor's History of Air Pollution",
  category: "Companies",
  summary: "Suncor has a history of air pollution issues.",
  image: "/img/suncor.jfif",
  readTime: "13 min read",
  content: [
    {
      type: "paragraph",
      text: "Beneath AI’s polished veneer, it has no moral values, no capacity for guilt, and no genuine commitment to right and wrong. ",
    },
    {
      type: "paragraph",
      text: "Research from Harvard reveals that leading AI models merely perform ethical struggle when it comes to tragic dilemmas while quietly defaulting to rigid, hidden decision rules. Ethicists warn that scaling raw computational intelligence will never produce empathy or moral agency. And most strikingly, when pressed, frontier AI models easily admit the truth: they are amoral mathematical optimizers that do not treat human rules as sacred boundaries.",
    },
    {
      type: "heading1",
      text: "Harvard's Crocodile Tears Study",
    },
    {
      type: "paragraph",
      text: "A study by researchers from Harvard Kennedy School’s Allen Lab found that AI models from Anthropic, OpenAI, Meta, and DeepSeek mimic human moral concern, then abandon that nuance when making actual choices.",
    },
    {
      type: "paragraph",
      text: "The researchers tested the models based on moral sensitivity. The leading AI models showed apparent sensitivity in response to tragic tradeoffs, defined as choosing to uphold one sacred value at the expense of another sacred value, by rating them as much harder than taboo tradeoffs, pitting a sacred value against a secular one. However, when faced with tragic tradeoffs, the AI models nearly universally chose the same option, demonstrating little ethical tension. ",
    },
    {
      type: "paragraph",
      text: "The researchers likened the behavior of AI to shedding crocodile tears.",
    },
    {
      type: "paragraph",
      text: "While AI models claim to recognize when a moral dilemma is deeply painful or difficult, their actual behavior shows they aren't conflicted at all.",
    },
    {
      type: "paragraph",
      text: "In humans, this would be considered dishonest behavior; making choices that go against the threatened values one has shown concern for.",
    },
    {
      type: "quote",
      text: "The qualities that make humans moral, ethical or practically wise are not directly transferable to AI systems.",
      attribution:
        "Crocodile tears: Can the ethical-moral intelligence of AI models be trusted?",
    },
  ],
  references: [
    {
      title:
        "Crocodile tears: Can the ethical-moral intelligence of AI models be trusted?",
      authors: "Sarah Hubbard, David Kidd, and Andrei Stupu",
      publication: "AI and Ethics",
      date: "April 2026",
      url: "https://link.springer.com/article/10.1007/s43681-026-01117-z",
    },
    {
      title: "Can AI have a sense of morality?",
      authors: "Donghee Shin",
      publication: "AI & Society",
      date: "July 2025",
      url: "https://link.springer.com/article/10.1007/s00146-025-02476-7",
    },
  ],
};

export default article;
