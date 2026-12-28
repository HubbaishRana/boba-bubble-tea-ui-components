# Boba: free bubble tea UI components for React, Next.js, Vue and HTML

[![Boba demo: Seal Poke Button](media/boba.jpg)](https://motionmart.store/p/boba/seal-poke-button)

Boba is a free set of bubble tea UI components. Seven components: a button, a quantity stepper, a progress bar, a loader, a slider, a rating and a colour picker. MIT licensed. It comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion, with no dependencies.

**[Open the live demo](https://motionmart.store/p/boba)**

Interface components made of bubble tea. A clear cup with beads of condensation, milk tea in your colour, glossy tapioca pearls that sink, pile up and jostle, and a wide straw you can watch pearls travel up. Press the button and the straw stabs through the sealed film lid with a pop of tea; add to the stepper and a pearl splashes in and settles on the pile, take one away and it is drawn up the straw; progress drains the cup through the straw; the loader is a shaker tossed until the tea foams, then set down to settle into layers; the sugar slider rolls a pearl along a groove of syrup while syrup swirls up in the cup; a rating pulls one pearl up the straw per point; and the flavour picker stirs the milk into the cup you choose and gives you its hex. Every one is a working button, spinbutton, progress bar, slider or radio group with keyboard support, and reduced motion changes state without the travel.

## Components

| Component | What it does |
|---|---|
| [Seal Poke Button](https://motionmart.store/p/boba/seal-poke-button) | A call to action that is a sealed cup of bubble tea: the straw aims at your pointer, press and the film dents under its tip, let go and it stabs through with a pop, drops of tea jumping out and the pearls hopping, then the lid is sealed fresh. |
| [Pearl Stepper](https://motionmart.store/p/boba/pearl-stepper) | A quantity input that is a cup of milk tea: plus drops a pearl that splashes through the surface, sinks and settles on the pile; minus draws the pearl nearest the straw up through the plastic. |
| [Sip Progress](https://motionmart.store/p/boba/sip-progress) | Progress as a drink being finished: tea runs up the straw, the level drops, the pearls tumble toward the tip and one is pulled up every eighth of the way; back to zero and the cup is poured full again. |
| [Shaker Loader](https://motionmart.store/p/boba/shaker-loader) | A loader that is a clear shaker being worked: pearls fly about inside and the tea sloshes and froths with every toss, then it is set down and the froth rises and settles into layers. |
| [Sweetness Slider](https://motionmart.store/p/boba/sweetness-slider) | A sugar level slider whose thumb is a big pearl rolling along a groove of syrup; the cup beside it swirls syrup up from the bottom and grows stripes down its walls the sweeter you go. |
| [Pearl Rating](https://motionmart.store/p/boba/pearl-rating) | A 1 to 5 rating where each point is a pearl sucked up the straw and held under the mouth with a column of tea; rate lower and the extra pearls drop back into the cup. |
| [Flavour Picker](https://motionmart.store/p/boba/flavour-picker) | A colour picker set out as a row of layered bubble teas: choose one and it lifts, a straw drops in and the milk swirls down into the flavour; it returns the hex. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and serve the folder, for example with npx serve. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

Or let the shadcn CLI copy the React files for you, one component at a time or all 7 at once:

```bash
npx shadcn@latest add https://motionmart.store/r/seal-poke-button.json
npx motionmart add boba
```

### With an AI coding agent

Claude Code can add Boba for you. Connect the Motionmart server once:

```bash
claude mcp add --transport http --scope user motionmart https://motionmart.store/mcp
```

Then ask: "Add the Motionmart Boba components to this project." Cursor and other agents: [setup for each one](https://motionmart.store/connect).

## Colour

The default accent is `#9000ff`. Set `--boba-accent` (and `--boba-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --boba-accent: #5cb82e;
}
```

## Questions

### Are these real form controls or only animations?

Real controls: a button, a spinbutton, a progress bar, a slider and radio groups, all with keyboard support.

### What is it good for?

Ordering pages for cafes and bubble tea shops, or any project that wants a playful control.

### Does Boba work with Next.js and Vue?

Yes. The same design is here for React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion. The `next/` files already have `'use client'` at the top.

### Do I have to install a package?

No. You copy the files into your project and they are yours to edit. Only the Motion version uses a package, `motion`.

### Can I use Boba in commercial and client work?

Yes. The licence is MIT: use it, change it and ship it. Keep the copyright notice in the files.

## Other free component packs

- [Synapse](https://github.com/HubbaishRana/synapse-ai-ui-components): AI chat and voice UI components
- [Seek](https://github.com/HubbaishRana/seek-command-palette): command palette and search components
- [Stanza](https://github.com/HubbaishRana/stanza-text-editor-components): text editor components
- [Chassis](https://github.com/HubbaishRana/chassis-app-layout-components): app layout components
- [Reckon](https://github.com/HubbaishRana/reckon-calculator-components): calculator and timer components
- [Betta](https://github.com/HubbaishRana/betta-fish-ui-components): betta fish UI components

All of them in one place: [motionmart-free](https://github.com/HubbaishRana/motionmart-free).

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Boba is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
