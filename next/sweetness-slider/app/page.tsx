/*! Sweetness Slider · Next.js page · Motionmart · Boba pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SweetnessSlider.tsx and sweetness-slider.ts in components/boba/.
// SweetnessSlider starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SweetnessSlider from '@/components/boba/SweetnessSlider';

export default function Page() {
  return (
    <main>
      <SweetnessSlider />
    </main>
  );
}
