import { Button } from "@/components/ui/button";
import { Section } from "@/components/section";
import { VideoCarousel } from "@/components/video-carousel";

export default function Page() {
  return (
    <>
      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex items-center gap-4">
            <img src="/shotlab_logo.png" alt="SHOTLAB" className="h-10 block" />
            <span className="sr-only">SHOTLAB</span>
          </div>

          <h1 className="mt-8 text-4xl/tight font-extrabold tracking-tight sm:text-5xl/tight">
            SHOTLAB — платформа креаторів і продакшн-фахівців
          </h1>

          <p className="mt-4 max-w-3xl text-lg text-zinc-300">
            які працюють у різних форматах: AI, 2D та 3D, Reels, TikTok та інші.
            Тут ви знайдете приклади робіт. Ми перетворюємо ідеї на відео, що
            запам’ятовуються та працюють на бренд.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#ai" className="group">
              <Button
                size="lg"
                className="relative overflow-hidden bg-yellow-400 text-black font-semibold rounded-xl px-6 py-3 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(255,238,19,0.5)]"
              >
                <span className="relative z-10">AI</span>
              </Button>
            </a>

            <a href="#threeD" className="group">
              <Button
                size="lg"
                className="relative overflow-hidden bg-zinc-800 text-white border border-zinc-600 rounded-xl px-6 py-3 transition-all duration-300 group-hover:bg-zinc-700 group-hover:scale-105"
              >
                <span className="relative z-10">3D графіка</span>
              </Button>
            </a>

            <a href="#tiktok" className="group">
              <Button
                size="lg"
                className="relative overflow-hidden bg-transparent border border-zinc-700 text-zinc-200 rounded-xl px-6 py-3 transition-all duration-300 hover:bg-zinc-800 hover:scale-105"
              >
                TikTok
              </Button>
            </a>

            <a href="#reels" className="group">
              <Button
                size="lg"
                className="relative overflow-hidden bg-transparent border border-zinc-700 text-zinc-200 rounded-xl px-6 py-3 transition-all duration-300 hover:bg-zinc-800 hover:scale-105"
              >
                Reels
              </Button>
            </a>

            <a href="#common" className="group">
              <Button
                size="lg"
                className="relative overflow-hidden bg-transparent text-zinc-400 rounded-xl px-6 py-3 transition-all duration-300 hover:text-white hover:bg-zinc-800 hover:scale-105"
              >
                2D відео
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* AI */}
      <Section id="ai" title="AI">
        <VideoCarousel
          videos={[
            {
              title: "AI Reel #1",
              src: "/videos/ai/video-1-compressed.mp4",
            },
            {
              title: "AI Reel #2",
              src: "/videos/ai/video-2-compressed.mp4",
            },
            {
              title: "AI Reel #3",
              src: "/videos/ai/video-3-compressed.mp4",
            },
            {
              title: "AI Reel #4",
              src: "/videos/ai/video-4-compressed.mp4",
            },
            {
              title: "AI Reel #5",
              src: "/videos/ai/video-5-compressed.mp4",
            },
            {
              title: "AI Reel #6",
              src: "/videos/ai/video-6-compressed.mp4",
            },
            {
              title: "AI Reel #7",
              src: "/videos/ai/video-7-compressed.mp4",
            },
            {
              title: "AI Reel #8",
              src: "/videos/ai/video-8-compressed.mp4",
            },
            {
              title: "AI Reel #9",
              src: "/videos/ai/video-9-compressed.mp4",
            },
            {
              title: "AI Reel #10",
              src: "/videos/ai/video-10-compressed.mp4",
            },
            {
              title: "AI Reel #11",
              src: "/videos/ai/video-11-compressed.mp4",
            },
            {
              title: "AI Reel #12",
              src: "/videos/ai/video-12-compressed.mp4",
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
            },
            {
              title: "3D Shot #2",
              src: "/videos/3D/3d-video-2.mp4",
            },
            {
              title: "3D Shot #3",
              src: "/videos/3D/3d-video-3.mp4",
            },
            {
              title: "3D Shot #4",
              src: "/videos/3D/3d-video-4.mp4",
            },
            {
              title: "3D Shot #5",
              src: "/videos/3D/3d-video-5.mp4",
            },
            {
              title: "3D Shot #6",
              src: "/videos/3D/3d-video-6.mp4",
            },
            {
              title: "3D Shot #7",
              src: "/videos/3D/3d-video-7.mp4",
            },
            {
              title: "3D Shot #8",
              src: "/videos/3D/3d-video-8.mp4",
            },
            {
              title: "3D Shot #9",
              src: "/videos/3D/3d-video-9.mp4",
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
            },
            {
              title: "TikTok #2",
              src: "/videos/tik-tok/tik-tok-video-2.mp4",
            },
            {
              title: "TikTok #3",
              src: "/videos/tik-tok/tik-tok-video-3.mp4",
            },
            {
              title: "TikTok #4",
              src: "/videos/tik-tok/tik-tok-video-4.mp4",
            },
            {
              title: "TikTok #5",
              src: "/videos/tik-tok/tik-tok-video-5.mp4",
            },
            {
              title: "TikTok #6",
              src: "/videos/tik-tok/tik-tok-video-6.mp4",
            },
            {
              title: "TikTok #7",
              src: "/videos/tik-tok/tik-tok-video-7.mp4",
            },
            {
              title: "TikTok #8",
              src: "/videos/tik-tok/tik-tok-video-8.mp4",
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
            },
            {
              title: "Reel #2",
              src: "/videos/reels/reel-video-2.mp4",
            },
            {
              title: "Reel #3",
              src: "/videos/reels/reel-video-3.mp4",
            },
            {
              title: "Reel #4",
              src: "/videos/reels/reel-video-4.mp4",
            },
            {
              title: "Reel #5",
              src: "/videos/reels/reel-video-5.mp4",
            },
            {
              title: "Reel #6",
              src: "/videos/reels/reel-video-6.mp4",
            },
            {
              title: "Reel #7",
              src: "/videos/reels/reel-video-7.mp4",
            },
            {
              title: "Reel #8",
              src: "/videos/reels/reel-video-8.mp4",
            },
            {
              title: "Reel #9",
              src: "/videos/reels/reel-video-9.mp4",
            },
          ]}
        />
      </Section>

      {/* Common */}
      <Section id="common" title="2D відео (з розділу Common)">
        <VideoCarousel
          videos={[
            {
              title: "2D #1",
              src: "/videos/common/common-video-1.mp4",
            },
            {
              title: "2D #2",
              src: "/videos/common/common-video-2.mp4",
            },
            // add more here when ready
          ]}
        />
      </Section>
    </>
  );
}
