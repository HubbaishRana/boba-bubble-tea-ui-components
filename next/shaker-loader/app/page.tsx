/*! Shaker Loader · Next.js page · Motionmart · Boba pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put ShakerLoader.tsx and shaker-loader.ts in components/boba/.
// ShakerLoader starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import ShakerLoader from '@/components/boba/ShakerLoader';

export default function Page() {
  return (
    <main>
      <ShakerLoader />
    </main>
  );
}
