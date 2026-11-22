import type { WorkProject } from "../../types/project"

export const replyguy: WorkProject = {
  slug: "replyguy",
  tone: "rose",
  title: "ReplyGuy",
  status: "shipped",
  featured: false,
  oneLiner:
    "Chrome extension that scores every tweet in your feed, generates strategic replies using 6 named engagement strategies, and writes in your voice.",
  role: "Solo Builder",
  company: "Side Project",
  period: "2026",
  githubUrl: "https://github.com/Devansh-365/replyguy",
  glance: {
    problem: "Reply tools write generic text and leave you to find tweets worth answering.",
    built: "A Chrome extension that scores every tweet in your feed and drafts replies in your voice.",
    result: "You spend time on tweets worth answering, with drafts that sound like you.",
  },
  problem:
    "Generic reply tools dump AI text into a tweet box and call it done. You still have to scroll through your entire feed to find which tweets are worth engaging with, decide what angle to take, and fix the reply so it doesn't sound like a chatbot. Most tools give you a tone slider. None of them tell you where to spend your time.",
  whatIBuilt:
    "A Chrome extension (MV3, Preact, Shadow DOM) that runs entirely inside X as you scroll. Every tweet gets a 0-100 score in real time based on four factors: freshness (35%), reply gap, the ratio of views to replies (30%), ICP keyword match (20%), and velocity (15%). High-scoring tweets get a green border so you know where to focus without opening anything. Click the lightning bolt on any tweet, pick one of six named strategies (Contrarian, Question, Story, Agree and Amplify, Hot Take, Insightful) and get three replies, each one referencing something specific from the original post. Paste your best tweets once to generate a compressed voice profile; every reply after that matches your tone, vocabulary, and sentence patterns. A built-in rate guard with rolling 30m/1h/24h windows and auto-backoff keeps usage well below X's automation detection thresholds. The backend is a Vercel serverless app with NeonDB for streak tracking. Platform adapter architecture means adding a new site is one new file plus one import line.",
  features: [
    {
      title: "Real-Time Tweet Scoring",
      short: "Scores each tweet 0 to 100 on how worth replying it is.",
      description:
        "Every visible tweet is scored 0-100 on four weighted factors: freshness (how recent), reply gap (views vs replies ratio; high views with few replies means opportunity), ICP keyword match (how relevant to your target audience), and velocity (reply rate acceleration). Scores update as you scroll.",
    },
    {
      title: "Six Named Reply Strategies",
      short: "Contrarian, question, story and three more.",
      description:
        "Contrarian (challenge the premise), Question (ask a follow-up that reveals expertise), Story (share a relevant personal experience), Agree and Amplify (add a layer the original missed), Hot Take (polarizing but defensible angle), Insightful (synthesize adjacent knowledge). Each strategy generates three distinct replies referencing specific content from the original post.",
    },
    {
      title: "Voice Profile Matching",
      short: "Learns your voice from 5 to 10 of your tweets.",
      description:
        "Paste 5-10 of your best tweets and the system compresses them into a voice profile: vocabulary distribution, sentence length patterns, punctuation habits, emoji usage, and rhetorical structures. Every generated reply matches this profile so it sounds like you wrote it, not a chatbot.",
    },
    {
      title: "Rate Guard & Auto-Backoff",
      short: "Tracks usage and slows down before you hit limits.",
      description:
        "Rolling windows track usage per 30 minutes, 1 hour, and 24 hours. Approaching a threshold triggers linear backoff: delays increase from 0s to 45s between actions. The system stays well below X's automation detection limits while maintaining a consistent daily presence.",
    },
  ],
  stats: [
    { label: "Reply strategies", value: "6" },
    { label: "Replies a day, safe limit", value: "55" },
    { label: "Pause near rate limits", value: "45 min" },
    { label: "Factors in each score", value: "4" },
  ],
  tech: [
    "TypeScript",
    "Preact",
    "Vite",
    "Chrome MV3",
    "Shadow DOM",
    "Vercel",
    "Node.js",
    "Zod",
    "NeonDB",
  ],
}
