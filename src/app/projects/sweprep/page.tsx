'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function SWEPrep() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    { src: '/sweprep-whiteboard.png', alt: 'SWEPrep system design whiteboard' },
    { src: '/sweprep-ai-design-review.jpg', alt: 'SWEPrep AI design review' },
    { src: '/sweprep-mock-interview.jpg', alt: 'SWEPrep mock interview' },
    { src: '/sweprep-mock-scorecard.png', alt: 'SWEPrep mock interview scorecard' },
  ];

  return (
    <>
    <section id="project-detail" className="py-12 px-4 bg-white">
  <div className="max-w-5xl mx-auto">
    <h1 className="text-3xl font-bold mb-2 text-center">
      SWEPrep
    </h1>

    <p className="text-center text-sm text-gray-600 mb-2">
      AI-powered interview preparation for software engineers
    </p>

    <div className="flex justify-center mb-8">
      <a
        href="https://sweprep.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg transition-all duration-200 hover:bg-blue-700 hover:-translate-y-0.5 active:scale-95"
      >
        SWEPrep: AI Mock Interviews for Software Engineers
      </a>
    </div>

    <p className="text-gray-700 text-sm mb-8">
      SWEPrep is a side project I build in my own time. Engineers preparing for interviews run solo
      AI mock interviews for coding, work multi-file coding rounds with an AI assistant, practise
      system design on an interactive whiteboard, and get readiness scorecards that show what to
      fix. I built every layer of it myself, which is the part I enjoy: the React frontend, the
      Django backend, the AI tutoring systems, and the sandboxed infrastructure that executes
      untrusted code safely.
    </p>

    <div className="mb-8">
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        modules={[Navigation, Pagination, Autoplay]}
        className="rounded-lg"
        aria-label="SWEPrep project screenshots"
        role="region"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <Image
              src={slide.src}
              alt={slide.alt}
              width={600}
              height={450}
              className="w-full rounded-lg shadow max-w-lg mx-auto cursor-pointer hover:opacity-90 transition-opacity"
              priority={index === 0}
              onClick={() => {
                setCurrentIndex(index);
                setLightboxOpen(true);
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>

    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Key Features</h2>
        <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
          <li>System design whiteboard built on React Flow. Drag components, connect them, and have the AI review the architecture</li>
          <li>Coding problems grouped into curated lists, each with a Monaco editor, test runner, and AI hints or review</li>
          <li>Timed mock interviews that produce a scorecard on what to fix</li>
          <li>Behavioral prep with STAR-structured guidance on common questions</li>
          <li>Guided learning paths with an AI tutor that teaches by handing you broken code to fix</li>
          <li>Spaced-repetition revision queue and highlight-to-save notes</li>
          <li>Sandboxed Docker containers per run, with memory and CPU capped, no network, read-only filesystem</li>
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-2">Tech Stack</h2>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="px-2 py-1 bg-gray-100 rounded">React 19</span>
          <span className="px-2 py-1 bg-gray-100 rounded">TypeScript</span>
          <span className="px-2 py-1 bg-gray-100 rounded">Vite</span>
          <span className="px-2 py-1 bg-gray-100 rounded">Mantine UI</span>
          <span className="px-2 py-1 bg-gray-100 rounded">React Flow</span>
          <span className="px-2 py-1 bg-gray-100 rounded">Monaco Editor</span>
          <span className="px-2 py-1 bg-gray-100 rounded">TanStack Query</span>
          <span className="px-2 py-1 bg-gray-100 rounded">Python</span>
          <span className="px-2 py-1 bg-gray-100 rounded">Django Ninja</span>
          <span className="px-2 py-1 bg-gray-100 rounded">Django Channels</span>
          <span className="px-2 py-1 bg-gray-100 rounded">PostgreSQL</span>
          <span className="px-2 py-1 bg-gray-100 rounded">Redis</span>
          <span className="px-2 py-1 bg-gray-100 rounded">Docker</span>
          <span className="px-2 py-1 bg-gray-100 rounded">GCP</span>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-2">Engineering Notes</h2>
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>
            <a
              href="https://sweprep.com/blog/i-left-a-hole-in-my-code-sandbox-on-purpose"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              How I left a security hole in a code sandbox on purpose
            </a>
          </li>
          <li>
            <a
              href="https://sweprep.com/blog/practice-system-design-alone"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              How to practice system design interviews alone
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-2">Status</h2>
        <p className="text-gray-700 text-sm">
          Live and actively developed in my spare time.
        </p>
      </div>

    </div>

    {/* Back Link */}
    <div className="mt-10 text-center">
      <a
        href="/#projects"
        className="text-blue-600 hover:underline font-medium"
      >
        ← Back
      </a>
    </div>
  </div>

  <Lightbox
    open={lightboxOpen}
    close={() => setLightboxOpen(false)}
    slides={slides.map(slide => ({ src: slide.src }))}
    index={currentIndex}
  />
</section>
    </>
  );
}
