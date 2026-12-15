import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { CoupleMonogram } from '@/components/shared/CoupleMonogram';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FFF4E8] text-[#302A2A] flex flex-col items-center justify-center px-4 py-16 text-center relative overflow-hidden">
      {/* Subtle Marigold Background Ring */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-25">
        <div className="w-[600px] h-[600px] rounded-full border border-[#E8AC36] border-dashed" />
      </div>

      <div className="z-10 max-w-2xl flex flex-col items-center">
        {/* Brand Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFBF5] border border-[#E8D8C8] shadow-xs mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#EF654A]" />
          <span className="text-xs uppercase tracking-[0.25em] font-serif text-[#145E5B] font-semibold">
            Wedfolio Studio
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight text-[#302A2A]">
          Celebrating <span className="text-[#C83252]">Joy &amp; Tradition</span>
        </h1>

        <p className="mt-4 text-base sm:text-lg font-serif italic text-[#302A2A]/80 max-w-lg leading-relaxed">
          A bespoke digital wedding invitation crafted for warmth, color, and effortless elegance.
        </p>

        {/* Shreya & Pranshu Highlight Card */}
        <div className="mt-10 p-8 rounded-3xl bg-[#FFFBF5] border border-[#E8D8C8] shadow-[0_18px_40px_rgba(48,42,42,0.08)] w-full max-w-md flex flex-col items-center">
          <div className="w-14 h-14 rounded-full border border-[#E8AC36]/80 bg-[#C83252] p-2.5 mb-3 flex items-center justify-center shadow-sm">
            <CoupleMonogram tone="ivory" decorative className="w-full h-full" />
          </div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#EF654A] font-serif font-semibold">
            Wedding Invitation
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#302A2A] mt-1">
            Shreya &amp; Pranshu
          </h2>
          <p className="text-xs font-serif italic text-[#145E5B] mt-1 font-medium">
            31 January 2027 • Jaipur, Rajasthan
          </p>

          <Link
            href="/w/shreya-pranshu"
            className="mt-6 inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#C83252] hover:bg-[#AE2744] text-[#FFFBF5] font-serif font-bold text-xs uppercase tracking-[0.2em] shadow-md hover:scale-102 active:scale-95 transition-all w-full"
          >
            <span>View Invitation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-12 text-xs font-serif text-[#145E5B]/80 uppercase tracking-widest">
          Shreya &amp; Pranshu • Wedfolio
        </div>
      </div>
    </main>
  );
}
