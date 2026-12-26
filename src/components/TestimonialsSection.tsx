import { ExternalLink } from 'lucide-react';
import { TESTIMONIALS_CONTENT } from '../data/content';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-y border-slate-200/80 bg-[#F4F7F9] py-9 sm:py-11"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-display text-2xl font-bold text-[#0B2D48] sm:text-3xl lg:text-4xl">
            {TESTIMONIALS_CONTENT.heading}
          </h2>
          <div className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {TESTIMONIALS_CONTENT.intro.map((line) => (
              <p key={line} className="xl:whitespace-nowrap">
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* 3 Embedded Patient Experience YouTube Shorts */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS_CONTENT.videos.map((video) => (
            <article
              key={video.id}
              className="card-elevated card-elevated-hover flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="relative aspect-[9/16] w-full bg-[#071D30]">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                  title={video.title}
                  className="h-full w-full border-0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="text-base font-bold text-[#0B2D48]">{video.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {video.caption}
                  </p>
                </div>

                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#147A74] transition hover:text-[#0E3B33]"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
