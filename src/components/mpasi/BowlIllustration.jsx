'use client';

import React from 'react';

// Ilustrasi sederhana untuk keadaan kosong. Warna mengikuti warna teks induknya (currentColor).
export default function BowlIllustration({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 96" fill="none" aria-hidden="true">
      <path d="M44 20c-4 6 4 9 0 15M60 14c-4 7 4 11 0 18M76 20c-4 6 4 9 0 15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".45" />
      <path d="M18 48h84c0 22-18 38-42 38S18 70 18 48Z" fill="currentColor" opacity=".18" />
      <path d="M18 48h84c0 22-18 38-42 38S18 70 18 48Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M14 48h92" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M92 30c10-2 16 4 14 14-10 2-16-4-14-14Z" fill="currentColor" opacity=".35" />
      <path d="M96 40c2-3 5-6 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}
