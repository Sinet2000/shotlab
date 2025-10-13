import { Button } from "@/components/ui/button";
import { Section } from "@/components/section";
import { VideoCarousel } from "@/components/video-carousel";

export default function Page() {
  return (
    <>
      {/* HERO */}
      <section
        id="home"
        className="relative overflow-hidden text-center flex flex-col items-center justify-center px-4 pt-16 sm:pt-24 pb-6 sm:pb-10"
      >
        <p className="max-w-2xl text-lg text-zinc-300 mx-auto">
          SHOTLAB — це платформа креаторів і продакшн-фахівців, які працюють у
          різних форматах: AI, 2D та 3D, Reels, TikTok та інші. Тут ви знайдете
          приклади робіт. Ми перетворюємо ідеї на відео, що запам’ятовуються та
          працюють на бренд.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {[
            { href: "#ai", label: "AI" },
            { href: "#threeD", label: "3D графіка" },
            { href: "#tiktok", label: "TikTok" },
            { href: "#reels", label: "Reels" },
            { href: "#common", label: "2D відео" },
          ].map((btn) => (
            <a key={btn.href} href={btn.href} className="group">
              <button className="relative overflow-hidden bg-yellow-400 text-black font-semibold rounded-xl px-6 py-3 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(255,238,19,0.5)]">
                {btn.label}
              </button>
            </a>
          ))}
        </div>
      </section>

      {/* AI */}
      <Section id="ai" title="AI">
        <VideoCarousel
          videos={[
            {
              title: "AI Reel #1",
              src: "/videos/ai/video-1-compressed.mp4",
              poster: "/videos/ai/video-1-compressed.jpg",
            },
            {
              title: "AI Reel #2",
              src: "/videos/ai/video-2-compressed.mp4",
              poster: "/videos/ai/video-2-compressed.jpg",
            },
            {
              title: "AI Reel #3",
              src: "/videos/ai/video-3-compressed.mp4",
              poster: "/videos/ai/video-3-compressed.jpg",
            },
            {
              title: "AI Reel #4",
              src: "/videos/ai/video-4-compressed.mp4",
              poster: "/videos/ai/video-4-compressed.jpg",
            },
            {
              title: "AI Reel #5",
              src: "/videos/ai/video-5-compressed.mp4",
              poster: "/videos/ai/video-5-compressed.jpg",
            },
            {
              title: "AI Reel #6",
              src: "/videos/ai/video-6-compressed.mp4",
              poster: "/videos/ai/video-6-compressed.jpg",
            },
            {
              title: "AI Reel #7",
              src: "/videos/ai/video-7-compressed.mp4",
              poster: "/videos/ai/video-7-compressed.jpg",
            },
            {
              title: "AI Reel #8",
              src: "/videos/ai/video-8-compressed.mp4",
              poster: "/videos/ai/video-8-compressed.jpg",
            },
            {
              title: "AI Reel #9",
              src: "/videos/ai/video-9-compressed.mp4",
              poster: "/videos/ai/video-9-compressed.jpg",
            },
            {
              title: "AI Reel #10",
              src: "/videos/ai/video-10-compressed.mp4",
              poster: "/videos/ai/video-10-compressed.jpg",
            },
            {
              title: "AI Reel #11",
              src: "/videos/ai/video-11-compressed.mp4",
              poster: "/videos/ai/video-11-compressed.jpg",
            },
            {
              title: "AI Reel #12",
              src: "/videos/ai/video-12-compressed.mp4",
              poster: "/videos/ai/video-12-compressed.jpg",
            },
          ]}
        />
      </Section>

      {/* 3D */}
      <Section id="threeD" title="3D графіка">
        <VideoCarousel
          videos={[
            {
              title: "3D Shot #1",
              src: "/videos/3D/3d-video-1.mp4",
              poster: "/videos/3D/3d-video-1.jpg",
            },
            {
              title: "3D Shot #2",
              src: "/videos/3D/3d-video-2.mp4",
              poster: "/videos/3D/3d-video-2.jpg",
            },
            {
              title: "3D Shot #3",
              src: "/videos/3D/3d-video-3.mp4",
              poster: "/videos/3D/3d-video-3.jpg",
            },
            {
              title: "3D Shot #4",
              src: "/videos/3D/3d-video-4.mp4",
              poster: "/videos/3D/3d-video-4.jpg",
            },
            {
              title: "3D Shot #5",
              src: "/videos/3D/3d-video-5.mp4",
              poster: "/videos/3D/3d-video-5.jpg",
            },
            {
              title: "3D Shot #6",
              src: "/videos/3D/3d-video-6.mp4",
              poster: "/videos/3D/3d-video-6.jpg",
            },
            {
              title: "3D Shot #7",
              src: "/videos/3D/3d-video-7.mp4",
              poster: "/videos/3D/3d-video-7.jpg",
            },
            {
              title: "3D Shot #8",
              src: "/videos/3D/3d-video-8.mp4",
              poster: "/videos/3D/3d-video-8.jpg",
            },
            {
              title: "3D Shot #9",
              src: "/videos/3D/3d-video-9.mp4",
              poster: "/videos/3D/3d-video-9.jpg",
            },
          ]}
        />
      </Section>

      {/* TikTok */}
      <Section id="tiktok" title="TikTok">
        <VideoCarousel
          videos={[
            {
              title: "TikTok #1",
              src: "/videos/tik-tok/tik-tok-video-1.mp4",
              poster: "/videos/tik-tok/tik-tok-video-1.jpg",
            },
            {
              title: "TikTok #2",
              src: "/videos/tik-tok/tik-tok-video-2.mp4",
              poster: "/videos/tik-tok/tik-tok-video-2.jpg",
            },
            {
              title: "TikTok #3",
              src: "/videos/tik-tok/tik-tok-video-3.mp4",
              poster: "/videos/tik-tok/tik-tok-video-3.jpg",
            },
            {
              title: "TikTok #4",
              src: "/videos/tik-tok/tik-tok-video-4.mp4",
              poster: "/videos/tik-tok/tik-tok-video-4.jpg",
            },
            {
              title: "TikTok #5",
              src: "/videos/tik-tok/tik-tok-video-5.mp4",
              poster: "/videos/tik-tok/tik-tok-video-5.jpg",
            },
            {
              title: "TikTok #6",
              src: "/videos/tik-tok/tik-tok-video-6.mp4",
              poster: "/videos/tik-tok/tik-tok-video-6.jpg",
            },
            {
              title: "TikTok #7",
              src: "/videos/tik-tok/tik-tok-video-7.mp4",
              poster: "/videos/tik-tok/tik-tok-video-7.jpg",
            },
            {
              title: "TikTok #8",
              src: "/videos/tik-tok/tik-tok-video-8.mp4",
              poster: "/videos/tik-tok/tik-tok-video-8.jpg",
            },
          ]}
        />
      </Section>

      {/* Reels */}
      <Section id="reels" title="Reels">
        <VideoCarousel
          videos={[
            {
              title: "Reel #1",
              src: "/videos/reels/reel-video-1.mp4",
              poster: "/videos/reels/reel-video-1.jpg",
            },
            {
              title: "Reel #2",
              src: "/videos/reels/reel-video-2.mp4",
              poster: "/videos/reels/reel-video-2.jpg",
            },
            {
              title: "Reel #3",
              src: "/videos/reels/reel-video-3.mp4",
              poster: "/videos/reels/reel-video-3.jpg",
            },
            {
              title: "Reel #4",
              src: "/videos/reels/reel-video-4.mp4",
              poster: "/videos/reels/reel-video-4.jpg",
            },
            {
              title: "Reel #5",
              src: "/videos/reels/reel-video-5.mp4",
              poster: "/videos/reels/reel-video-5.jpg",
            },
            {
              title: "Reel #6",
              src: "/videos/reels/reel-video-6.mp4",
              poster: "/videos/reels/reel-video-6.jpg",
            },
            {
              title: "Reel #7",
              src: "/videos/reels/reel-video-7.mp4",
              poster: "/videos/reels/reel-video-7.jpg",
            },
            {
              title: "Reel #8",
              src: "/videos/reels/reel-video-8.mp4",
              poster: "/videos/reels/reel-video-8.jpg",
            },
            {
              title: "Reel #9",
              src: "/videos/reels/reel-video-9.mp4",
              poster: "/videos/reels/reel-video-9.jpg",
            },
          ]}
        />
      </Section>

      {/* Common */}
      <Section id="common" title="2D відео">
        <VideoCarousel
          videos={[
            {
              title: "2D #1",
              src: "/videos/common/common-video-1.mp4",
              poster: "/videos/common/common-video-1.jpg",
            },
            {
              title: "2D #2",
              src: "/videos/common/common-video-2.mp4",
              poster: "/videos/common/common-video-2.jpg",
            },
            // add more here when ready
          ]}
        />
      </Section>
    </>
  );
}
