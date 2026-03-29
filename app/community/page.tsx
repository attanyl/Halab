import { Eye, MessageCircle, PenSquare, Users } from "lucide-react";
import { LearnerShell } from "@/components/layout/learner-shell";

const categories = [
  { label: "General", count: 24, active: true },
  { label: "Dialect practice", count: 12 },
  { label: "Cultural heritage", count: 8 },
  { label: "Teacher Q&A", count: 5 },
  { label: "Announcements", count: 2 },
];

const threads = [
  {
    category: "Dialect practice",
    time: "2 hours ago",
    author: "Omar H.",
    title: 'How do your families say "How are you?" at home?',
    summary: "Sample community thread for the MVP. This is placeholder seeded copy until real community posting is enabled.",
    replies: 24,
    views: "1.2k",
  },
  {
    category: "Cultural heritage",
    time: "5 hours ago",
    author: "Layla K.",
    title: "Favorite Aleppo expressions tied to food and hosting",
    summary: "A discussion surface for diaspora users to compare remembered phrases and ask teachers for context.",
    replies: 18,
    views: "850",
  },
  {
    category: "Teacher Q&A",
    time: "Yesterday",
    author: "Dr. Sami",
    title: "When should a lesson note explain register versus direct translation?",
    summary: "Shows how teacher-led guidance can sit next to community contribution in the same product shell.",
    replies: 42,
    views: "3.4k",
  },
];

export default function CommunityPage() {
  return (
    <LearnerShell
      currentPath="/community"
      title="Community Hub"
      subtitle="A shared space for learners, teachers, and diaspora contributors to gather around the dialect."
      action={{ href: "/dashboard", label: "Return to dashboard" }}
    >
      <div className="mx-auto max-w-[1320px] space-y-8">
        <section className="space-y-3">
          <p className="text-[12px] font-black uppercase tracking-[0.18em] text-[#9b3f25]">Community hub</p>
          <h1 className="text-5xl font-black tracking-tight text-[#1f1b18]">Gather around the digital hearth.</h1>
          <p className="max-w-3xl text-lg leading-8 text-[#66534d]">
            The MVP keeps this page lightweight, but the layout is ready for real discussions, teacher prompts, and community-led preservation of Aleppo speech.
          </p>
        </section>

        <section className="grid gap-8 xl:grid-cols-[0.3fr_0.7fr]">
          <aside className="space-y-5">
            <div className="heritage-panel p-5">
              <p className="px-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#7a645e]">Categories</p>
              <div className="mt-4 space-y-2">
                {categories.map((category) => (
                  <div
                    key={category.label}
                    className={`flex items-center justify-between rounded-full px-5 py-4 ${
                      category.active ? "bg-white text-[#9b3f25] shadow-[0_12px_20px_rgba(124,88,67,0.08)]" : "text-[#66534d] hover:bg-[#f6f3ee]"
                    }`}
                  >
                    <span className="font-bold">{category.label}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-black ${category.active ? "bg-[#fff1ea]" : "bg-[rgba(86,66,61,0.08)]"}`}>
                      {category.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="heritage-panel p-5">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-[#fff1ea] text-[#9b3f25]">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-black text-[#1f1b18]">Community-first by design</p>
                  <p className="text-sm text-[#66534d]">Posting and moderation can plug into this surface later without redesigning the shell.</p>
                </div>
              </div>
              <div className="mt-5 rounded-[1.5rem] bg-[#9b3f25] px-5 py-4 text-white">
                <div className="flex items-center gap-3">
                  <PenSquare className="h-5 w-5" />
                  <p className="text-sm font-black">Future CTA: start a discussion</p>
                </div>
              </div>
            </div>
          </aside>

          <div className="space-y-4">
            {threads.map((thread) => (
              <article key={thread.title} className="heritage-panel flex flex-col gap-5 rounded-[2.4rem] p-6 sm:flex-row sm:items-center">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#ead7cf] text-sm font-black text-[#8f3d27]">
                  {thread.author
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#9b3f25]">{thread.category}</span>
                    <span className="text-[#a28d86]">•</span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7a645e]">{thread.time}</span>
                  </div>
                  <h2 className="mt-2 text-2xl font-black tracking-tight text-[#1f1b18]">{thread.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-[#66534d]">{thread.summary}</p>
                </div>

                <div className="flex items-center gap-5 pr-2 text-[#7a645e]">
                  <div className="flex flex-col items-center text-xs font-black uppercase tracking-[0.14em]">
                    <MessageCircle className="mb-1 h-5 w-5" />
                    {thread.replies}
                  </div>
                  <div className="flex flex-col items-center text-xs font-black uppercase tracking-[0.14em]">
                    <Eye className="mb-1 h-5 w-5" />
                    {thread.views}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </LearnerShell>
  );
}
