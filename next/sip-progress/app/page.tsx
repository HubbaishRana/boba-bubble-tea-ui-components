/*! Sip Progress · Next.js page · Motionmart · Boba pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put SipProgress.tsx and sip-progress.ts in components/boba/.
// SipProgress starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import SipProgress from '@/components/boba/SipProgress';

export default function Page() {
  return (
    <main>
      <SipProgress />
    </main>
  );
}
