/*! Shaker Loader · Tailwind CSS example · Motionmart · Boba pack · © 2026 Motionmart. MIT License. */
// Place and size it with utility classes; its own styles are scoped, so Tailwind's reset leaves it alone.
// The pack colours from boba.css work on your own markup too, so the rest of the page matches.
import ShakerLoader from './ShakerLoader';

export default function ShakerLoaderExample() {
  return (
    <section className="w-full">
      <ShakerLoader className="block w-full" />
      <p className="mx-auto mt-6 max-w-prose px-4 text-sm text-neutral-500">
        Same colour as the component: <span className="rounded-md bg-boba-accent px-2 py-0.5 text-boba-ink">Boba</span>
      </p>
    </section>
  );
}
