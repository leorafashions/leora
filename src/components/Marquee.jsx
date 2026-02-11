import React from 'react';

const Marquee = () => {
  return (
    <div className="bg-black text-white py-3 overflow-hidden border-y border-white/10 relative z-50">
      <div className="animate-marquee whitespace-nowrap flex gap-10">
        {/* BLOCK 1 */}
        <span className="text-sm font-bold tracking-[0.2em] uppercase">
          ★ WORLDWIDE SHIPPING AVAILABLE
        </span>
        <span className="text-sm font-bold tracking-[0.2em] uppercase">
          // DROP 001 LIVE NOW
        </span>
        <span className="text-sm font-bold tracking-[0.2em] uppercase">
          ★ KERALA ORIGINS
        </span>
        <span className="text-sm font-bold tracking-[0.2em] uppercase">
          // HEAVYWEIGHT COTTON
        </span>

        {/* BLOCK 2 (Duplicate for smooth loop) */}
         <span className="text-sm font-bold tracking-[0.2em] uppercase">
          ★ WORLDWIDE SHIPPING AVAILABLE
        </span>
        <span className="text-sm font-bold tracking-[0.2em] uppercase">
          // DROP 001 LIVE NOW
        </span>
        <span className="text-sm font-bold tracking-[0.2em] uppercase">
          ★ KERALA ORIGINS
        </span>
        <span className="text-sm font-bold tracking-[0.2em] uppercase">
          // HEAVYWEIGHT COTTON
        </span>
        
         {/* BLOCK 3 (Duplicate again just to be safe) */}
         <span className="text-sm font-bold tracking-[0.2em] uppercase">
          ★ WORLDWIDE SHIPPING AVAILABLE
        </span>
        <span className="text-sm font-bold tracking-[0.2em] uppercase">
          // DROP 001 LIVE NOW
        </span>
      </div>
    </div>
  );
};

export default Marquee;