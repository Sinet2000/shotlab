import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/section";
import { VideoCard } from "@/components/video-card";

export default function Page() {
  return (
    <>
      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex items-center gap-4">
            {/* Auto-switching logo (light/dark) */}
            <img
              src="/shotlab_logo.png"
              alt="SHOTLAB"
              className="h-10 dark:hidden"
            />
            <img
              src="/shotlab_logo-dark.png"
              alt="SHOTLAB"
              className="h-10 hidden dark:block"
            />
            <span className="sr-only">SHOTLAB</span>
          </div>

          <h1 className="mt-8 text-4xl/tight font-extrabold tracking-tight sm:text-5xl/tight">
            SHOTLAB — платформа креаторів і продакшн‑фахівців
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-zinc-600 dark:text-zinc-300">
            які працюють у різних форматах: AI, 2D та 3D, Reels, TikTok та інші.
            Тут ви знайдете приклади робіт. Ми перетворюємо ідеї на відео, що
            запам’ятовуються та працюють на бренд.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#ai">
              <Button size="lg">AI</Button>
            </a>
            <a href="#threeD">
              <Button size="lg" variant="secondary">
                3D графіка
              </Button>
            </a>
            <a href="#tiktok">
              <Button size="lg" variant="outline">
                TikTok
              </Button>
            </a>
            <a href="#reels">
              <Button size="lg" variant="outline">
                Reels
              </Button>
            </a>
            <a href="#common">
              <Button size="lg" variant="ghost">
                2D відео
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* AI */}
      <Section id="ai" title="AI">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 👉 Replace src with your actual public paths, e.g. /videos/ai/clip-1-compressed.mp4 */}
          <VideoCard
            title="AI Reel #1"
            src="/videos/ai/video-1-compressed.mp4"
            poster="/videos/ai/poster-1.jpg"
          />
          <VideoCard
            title="AI Reel #2"
            src="/videos/ai/video-7-compressed.mp4"
            poster="/videos/ai/poster-2.jpg"
          />
          <VideoCard
            title="AI Reel #3"
            src="/videos/ai/video-10-compressed.mp4"
            poster="/videos/ai/poster-3.jpg"
          />
        </div>
      </Section>

      {/* 3D */}
      <Section id="threeD" title="3D графіка">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <VideoCard
            title="3D Shot #1"
            src="/videos/3D/animation-meets-attention.mp4"
            poster="/videos/3D/poster-1.jpg"
          />
          <VideoCard
            title="3D Shot #2"
            src="/videos/3D/EVA-animation.mp4"
            poster="/videos/3D/poster-2.jpg"
          />
          <VideoCard
            title="3D Shot #3"
            src="/videos/3D/new-animation-level.mp4"
            poster="/videos/3D/poster-3.jpg"
          />
        </div>
      </Section>

      {/* TikTok */}
      <Section id="tiktok" title="TikTok">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <VideoCard
            title="TikTok #1"
            src="/videos/tik-tok/Fake-situation-compressed.mp4"
            poster="/videos/tik-tok/poster-1.jpg"
          />
          <VideoCard
            title="TikTok #2"
            src="/videos/tik-tok/intellectual-show-compressed.mp4"
            poster="/videos/tik-tok/poster-2.jpg"
          />
          <VideoCard
            title="TikTok #3"
            src="/videos/tik-tok/labelle-2-compressed.mp4"
            poster="/videos/tik-tok/poster-3.jpg"
          />
        </div>
      </Section>

      {/* Reels */}
      <Section id="reels" title="Reels">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <VideoCard
            title="Reel #1"
            src="/videos/reels/IMG_1454-compressed.mp4"
            poster="/videos/reels/poster-1.jpg"
          />
          <VideoCard
            title="Reel #2"
            src="/videos/reels/IMG_9113-compressed.mp4"
            poster="/videos/reels/poster-2.jpg"
          />
          <VideoCard
            title="Reel #3"
            src="/videos/reels/IMG_9151-compressed.mp4"
            poster="/videos/reels/poster-3.jpg"
          />
        </div>
      </Section>

      {/* 2D (Common) */}
      <Section id="common" title="2D відео (з розділу Common)">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <VideoCard
            title="2D #1"
            src="/videos/common/Final_01-compressed.mp4"
            poster="/videos/common/poster-1.jpg"
          />
          <VideoCard
            title="2D #2"
            src="/videos/common/we-created-product-compressed.mp4"
            poster="/videos/common/poster-2.jpg"
          />
        </div>
      </Section>
    </>
  );
}
