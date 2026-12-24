/*! Pearl Rating · Next.js page · Motionmart · Boba pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put PearlRating.tsx and pearl-rating.ts in components/boba/.
// PearlRating starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import PearlRating from '@/components/boba/PearlRating';

export default function Page() {
  return (
    <main>
      <PearlRating />
    </main>
  );
}
