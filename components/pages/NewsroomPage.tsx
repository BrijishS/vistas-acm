import AnnouncementFeed from "@/components/news/AnnouncementFeed";

export default function NewsroomPage() {
  return (
    <main className="min-h-screen bg-[#070610] pb-24 pt-36 text-[#F8F7FF] sm:pt-40">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.4em] text-[#78C8FF]">
          VISTAS ACM / Newsroom
        </p>
        <h1 className="max-w-4xl font-display text-[clamp(3rem,8vw,6.5rem)] font-black leading-[0.95] tracking-tight">
          Chapter <span className="text-[#78C8FF]">updates.</span>
        </h1>
        <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-[#C8C5D5] sm:text-lg">
          Verified announcements, technical writing, event reports and
          community achievements from VISTAS ACM.
        </p>
        <div className="mt-12">
          <AnnouncementFeed />
        </div>
      </div>
    </main>
  );
}
