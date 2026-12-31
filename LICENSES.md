# Licences and asset record

Working title: see `src/config/site.ts` (`siteConfig.siteName`).

This file lists images, fonts, icons, libraries, video, sound, 3D and animation used by the site, with source, licence and decision.

## Fonts

| File / package | Where used | Source | Licence | Decision |
|---|---|---|---|---|
| Fraunces | Headings, via `next/font/google` (self-hosted at build) | Google Fonts / Undercase Type | SIL Open Font License 1.1 | Keep |
| Mukta | Body and interface, via `next/font/google` | Google Fonts / Ek Type | SIL Open Font License 1.1 | Keep |
| Plus Jakarta Sans | Removed in v4 | Google Fonts | SIL OFL 1.1 | Removed |
| Lora | Removed in v4 | Google Fonts | SIL OFL 1.1 | Removed |

## Libraries

| Package | Where used | Source | Licence | Decision |
|---|---|---|---|---|
| next | App framework | npm | MIT | Keep |
| react, react-dom | UI | npm | MIT | Keep |
| tailwindcss, @tailwindcss/postcss | Styling | npm | MIT | Keep |
| lucide-react | Not used in the v4 UI | npm | ISC | Unused; may be removed later |
| clsx | Not used in the v4 UI | npm | MIT | Unused; may be removed later |
| three, @types/three | Removed with Storybook and lab engines | npm | MIT | Removed |

Licence texts for npm packages remain in `node_modules/*/LICENSE` after install.

## Images

| File | Where used | Source | Licence | Decision |
|---|---|---|---|---|
| `public/images/mascot/elephant-diya-hero-placeholder.jpg` | Home, Mascot Guide | Copied from build pack v4.1 `design/mascot/elephant-diya-hero.jpg`, compressed | Concept reference supplied for this project; **not final art** | Placeholder only. Designer must redraw. Must not resemble existing characters. |
| `public/images/mascot/elephant-diya-hero-placeholder-sm.jpg` | Guide button | Same concept, smaller | Same | Placeholder only |
| `public/images/mascot/elephant-diya-stages-placeholder.jpg` | Recorded for flame-stage reference; flame UI is drawn in SVG | Build pack `design/mascot/elephant-diya-stages.jpg` | Concept reference; stages image holds the diya in the feet and is a flame reference only | Placeholder / reference |
| `src/app/icon.svg` | Favicon | Drawn for this site | Original | Keep |
| Diya flame SVG in `DiyaProgress` | Planner, Weekly Challenge, Rewards, Kids' Home | Drawn for this site | Original | Keep |
| Diamond-and-dot CSS pattern | Feature panels | Drawn from the Heritage design plan SVG | Original geometric tile | Keep |
| `hero-nirmaan-world.jpg` | Old home | Origin unconfirmed | Unknown | Deleted |
| `dest-playbooks-library.jpg` | Old Playbooks | Origin unconfirmed | Unknown | Deleted |
| `dest-games-labs.jpg` | Old games | Origin unconfirmed | Unknown | Deleted |
| `dest-builder-robopup.jpg` | RoboPup | Third-party character | No licence | Deleted |
| `adventure-safari-world.jpg` | Old Storybook / Heroes | Origin unconfirmed | Unknown | Deleted |
| `stage-kindergarten-routine.jpg` | Old home | Origin unconfirmed | Unknown | Deleted |

Activity step pictures, story pictures and video posters are CSS colour blocks labelled as placeholders. No third-party photos are used.

## Sound and video

| Item | Where used | Source | Licence | Decision |
|---|---|---|---|---|
| Browser speech synthesis | Read-aloud | Device / browser | Platform API | Keep |
| Sound button | Header | No audio files; sound stays off by default | n/a | Keep |
| `src/lib/sfx.ts` | Old game tones | Original Web Audio tones | Original | File kept unused after games rebuild; not loaded by new pages |
| Sample videos | Learning Section | No video files; labelled placeholders | n/a | Placeholder |

## 3D and animation

Real-time Three.js scenes were removed. Motion is CSS only, and reduced motion is honoured.

## Make Your Own pictures

The built-in picture set is a list of plain labels (Star, Diya, Leaf, Book, Cup, Ball), not third-party clip art.

## Notes

- No Lesson2Play, RYCO, xImmersion or RoboPup assets remain in `public/` or `src/`.
- Concept mascot images are labelled placeholders. Final art needs a designer redraw and owner approval before launch.
