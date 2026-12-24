/*! Flavour Picker · Next.js page · Motionmart · Boba pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FlavourPicker.tsx and flavour-picker.ts in components/boba/.
// FlavourPicker starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FlavourPicker from '@/components/boba/FlavourPicker';

export default function Page() {
  return (
    <main>
      <FlavourPicker />
    </main>
  );
}
