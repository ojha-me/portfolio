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

export default function LeadTanuki() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    { src: '/leadtanuki-discover.jpg', alt: 'LeadTanuki lead discovery screen with scored, proof-backed leads from public conversations' },
    { src: '/leadtanuki-leads.jpg', alt: 'LeadTanuki leads screen with scored, evidence-backed leads and verbatim quotes' },
    { src: '/leadtanuki-brain.jpg', alt: 'LeadTanuki Business Brain screen showing audience, offer, metrics and funnel diagnosis' },
    { src: '/leadtanuki-plan.jpg', alt: 'LeadTanuki daily plan screen with a time-boxed task list for marketing and growth work' },
    { src: '/leadtanuki-advisor.jpg', alt: 'LeadTanuki advisor chat screen answering questions from business data' },
    { src: '/leadtanuki-review.jpg', alt: 'LeadTanuki weekly review screen with tasks completed and minutes focused' },
  ];

  return (
    <>
    <section id="project-detail" className="py-12 px-4 bg-white">
  <div className="max-w-5xl mx-auto">
    <h1 className="text-3xl font-bold mb-2 text-center">
      LeadTanuki
    </h1>

    <p className="text-center text-sm text-gray-600 mb-2">
      AI co-founder for solo SaaS founders
    </p>

    <div className="flex justify-center mb-8">
      <a
        href="https://leadtanuki.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg transition-all duration-200 hover:bg-blue-700 hover:-translate-y-0.5 active:scale-95"
      >
        LeadTanuki: AI co-founder for solo SaaS founders
      </a>
    </div>

    <div className="flex justify-center mb-8">
      <Image
        src="https://leadtanuki.com/apple-icon.png"
        alt="LeadTanuki logo"
        width={120}
        height={120}
        className="rounded-lg shadow"
        priority
      />
    </div>

    <p className="text-gray-700 text-sm mb-8">
      A project exploring AI-assisted marketing and growth for solo SaaS founders. LeadTanuki is an AI co-founder for solo SaaS founders. It finds buyer-intent leads from public conversations, figures out your best growth channels, and plans your day, so you're not doing marketing and growth alone. LeadTanuki was started to help find leads and streamline the development of SWEPrep.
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
        aria-label="LeadTanuki project screenshots"
        role="region"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <Image
              src={slide.src}
              alt={slide.alt}
              width={800}
              height={492}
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
          <li><strong>Discover buyer-intent leads:</strong> searches public conversations across Hacker News, Reddit, LinkedIn, X, TikTok, YouTube, GitHub, DEV.to, Stack Exchange and web search, scores posts by purchase intent, and keeps leads backed by verbatim quotes from the original posts</li>
          <li><strong>Outreach drafts to review and send:</strong> drafts a first message for each lead to edit and send personally, with no auto-posting or auto-messaging; comparison pages and listicles ranking for buyers&apos; searches are saved separately as content ideas, never mixed into the leads</li>
          <li><strong>Business Brain diagnosis:</strong> a living record of audience, offer, numbers and website that diagnoses the funnel and identifies the weakest step before any advice or planning</li>
          <li><strong>Daily plan:</strong> a short, time-boxed task list sized to the hours actually available, based on the funnel diagnosis instead of generic marketing tips</li>
          <li><strong>Advisor answers grounded in business data:</strong> answers questions with a diagnosis, a concrete next step, and the evidence each answer is based on</li>
          <li><strong>Weekly review and tracking:</strong> outreach results are logged, tasks completed and minutes focused are tracked, and a Monday review shows what worked and what to change next week</li>
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-2">How It Works</h2>
        <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
          <li><strong>Tell it about the business:</strong> a short onboarding, plus a website URL when one is available, creates the business context used for searching and advice</li>
          <li><strong>Let it search:</strong> search strategies are written for the product and run across public sources</li>
          <li><strong>Review the proof:</strong> open the best-scoring leads, check the verbatim quotes behind each score, and edit the outreach draft</li>
          <li><strong>Reach out and measure:</strong> send each message personally, record the result, and read the weekly review</li>
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-2">Status</h2>
        <p className="text-gray-700 text-sm">
          Live at{' '}
          <a
            href="https://leadtanuki.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            leadtanuki.com
          </a>
          .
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
