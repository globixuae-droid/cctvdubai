// Content for the ten SEO landing pages.
//
// Same data-driven pattern as lib/locations.ts: one template component reads
// these records, so every page shares the site's layout and schema while its
// copy, FAQs and internal links stay genuinely unique. Templated pages with
// interchangeable text get treated as thin content — each entry below is
// written for its own search intent.
//
// `relatedBlog` matters: five of these topics already have a blog post. The
// service page targets the transactional query ("warehouse CCTV Dubai"), the
// blog post targets the informational one ("warehouse CCTV installation
// guide"), and they link to each other so Google can tell them apart instead
// of treating them as duplicates competing for the same term.

export type IconKey =
  | 'baby' | 'users' | 'phone' | 'moon' | 'bell' | 'cloud' | 'shield' | 'camera'
  | 'lock' | 'wrench' | 'clock' | 'store' | 'warehouse' | 'utensils' | 'school'
  | 'office' | 'video' | 'eye' | 'wifi' | 'disk' | 'check' | 'audio' | 'monitor'
  | 'settings' | 'alert' | 'truck'

export interface Feature { icon: IconKey; title: string; desc: string }
export interface Faq { q: string; a: string }
export interface RelatedLink { href: string; label: string }

export interface LandingPage {
  slug: string
  /** Page <title> */
  title: string
  description: string
  keywords: string[]
  /** Single <h1> */
  h1: string
  intro: string
  /** Name used in Service schema */
  serviceName: string
  features: Feature[]
  /** "Why / what's covered" bullets — unique per page */
  covered: { title: string; desc: string }[]
  faqs: Faq[]
  relatedBlog?: { href: string; label: string }
  /** Optional price-range table. Only ranges already published on this site — never invented package prices. */
  priceTable?: { heading: string; intro: string; columns: string[]; rows: string[][]; note: string }
  related: RelatedLink[]
  /** City for Service schema areaServed and hero tag. Defaults to Dubai. */
  area?: string
  /** Hero tag override, e.g. a local approval. */
  heroTag?: string
  /** Hero trust strip override. */
  badges?: string[]
  /** Optional photos from a real job, shown as a gallery. Owner-supplied originals only. */
  gallery?: { heading: string; intro: string; photos: { src: string; alt: string }[] }
  ctaTitle: string
  ctaSubtitle: string
  formTitle: string
}

export const LANDING_PAGES: LandingPage[] = [
  // ─────────────────────────────────────────────────────────────── 1
  {
    slug: 'nanny-monitoring-camera-dubai',
    title: 'Nanny Camera Installation Dubai',
    description:
      'Nanny monitoring camera installation in Dubai. Watch your nanny and children live on your phone, with clear audio and night vision. Free survey.',
    keywords: [
      'nanny camera Dubai', 'nanny monitoring Dubai', 'nanny cam Dubai',
      'maid camera Dubai', 'camera to monitor nanny Dubai', 'household staff camera Dubai',
      'nanny monitoring camera installation Dubai', 'indoor camera Dubai home',
    ],
    h1: 'Nanny Monitoring Camera Installation in Dubai',
    intro:
      "Leaving your children with a nanny takes trust — and trust is easier when you can simply look. We install nanny monitoring cameras across Dubai that let you watch the playroom, nursery or living room live on your phone, with clear two-way audio, from the office or from abroad. Every system is installed openly and disclosed to your household staff, which is what UAE law requires and what keeps the arrangement comfortable for everyone.",
    serviceName: 'Nanny Monitoring Camera Installation Dubai',
    features: [
      { icon: 'baby', title: 'Full room coverage', desc: 'Wide-angle cameras positioned to show the whole play area and cot, not just a corner — so nothing important happens off-screen.' },
      { icon: 'audio', title: 'Clear two-way audio', desc: 'Hear what is being said in the room and speak back through the camera, whether you are at work or overseas.' },
      { icon: 'phone', title: 'Live view on your phone', desc: 'Open the app and see the room instantly. No waiting, no scrubbing through recordings to check on your child.' },
      { icon: 'moon', title: 'Night vision for nap times', desc: 'Full-colour or infrared night vision so a darkened nursery is still perfectly clear during naps and after bedtime.' },
      { icon: 'bell', title: 'Motion alerts', desc: 'Get a notification when movement starts in a room that should be quiet — useful during naps and after bedtime.' },
      { icon: 'disk', title: '30-day recording', desc: 'Continuous local recording on an NVR so you can review any moment later, with optional cloud backup.' },
    ],
    covered: [
      { title: 'Installed openly, never hidden', desc: 'UAE law requires domestic staff to be aware of cameras. We install in plain sight, brief your staff, and provide a simple written disclosure you can keep on file.' },
      { title: 'Living areas only', desc: 'We fit cameras in shared spaces — playroom, nursery, living room, hallway. Never in bedrooms used by staff, bathrooms or changing areas.' },
      { title: 'Discreet, home-friendly hardware', desc: 'Compact white dome cameras and concealed cabling that suit a family home rather than looking like an office installation.' },
      { title: 'Your footage stays yours', desc: 'Recording is stored on your own NVR in your home. No third party holds your family footage unless you choose cloud backup.' },
    ],
    faqs: [
      { q: 'Is it legal to install a nanny camera in Dubai?', a: 'Yes, in shared living areas of your own home, provided your domestic staff are informed that cameras are in use. UAE privacy law prohibits covert recording of people and prohibits cameras in private spaces such as bedrooms and bathrooms. We install openly and help you disclose it properly.' },
      { q: 'Can I listen to audio as well as watch?', a: 'Yes. Cameras with built-in microphones and speakers let you hear the room and speak through it. As with video, audio recording must be disclosed to anyone working in your home.' },
      { q: 'Can I watch from another country?', a: 'Yes. We configure remote viewing through the Hik-Connect or DMSS app so you can open a live view from anywhere with internet — useful when travelling for work or on holiday.' },
      { q: 'How many cameras does a typical family home need?', a: 'Most families start with two to four: nursery or playroom, main living area, hallway, and the front door. Our engineer recommends positions during the free survey based on where your children actually spend time.' },
      { q: 'Will my nanny be uncomfortable with a camera?', a: 'In our experience, openness prevents the problem. Cameras placed visibly in shared areas only, explained on day one, are widely accepted in Dubai households. Covert cameras are both unlawful and the fastest way to lose a good employee.' },
    ],
    related: [
      { href: '/home-cctv-dubai', label: 'Home & villa CCTV Dubai' },
      { href: '/baby-monitoring-camera-dubai', label: 'Baby monitoring cameras' },
      { href: '/kids-monitoring-camera-dubai', label: 'Kids & child monitoring' },
      { href: '/remote-cctv-monitoring-dubai', label: 'Remote viewing on your phone' },
    ],
    ctaTitle: 'Peace of mind while you are at work',
    ctaSubtitle: 'Free home survey and an honest recommendation on how many cameras you actually need.',
    formTitle: 'Get a nanny camera quote',
  },

  // ─────────────────────────────────────────────────────────────── 2
  {
    slug: 'baby-monitoring-camera-dubai',
    title: 'Baby Monitoring Camera Dubai – Night Vision',
    description:
      'Baby monitoring camera installation in Dubai. Watch the nursery live on your phone with night vision and two-way audio. No Wi-Fi drop-outs. Free survey.',
    keywords: [
      'baby monitoring camera Dubai', 'baby monitor Dubai', 'nursery camera Dubai',
      'baby camera installation Dubai', 'monitor your child Dubai', 'cot camera Dubai',
      'baby CCTV Dubai', 'child monitoring camera UAE',
    ],
    h1: 'Baby Monitoring Camera Installation in Dubai',
    intro:
      'Shop-bought baby monitors drop off the Wi-Fi, lose range through villa walls, and give you a grainy picture of half the cot. A properly installed nursery camera is wired, always on, and viewable on your phone from any room in the house or anywhere in the world. We install baby monitoring cameras across Dubai with night vision that actually works in a blacked-out nursery, and two-way audio so you can soothe your child without opening the door.',
    serviceName: 'Baby Monitoring Camera Installation Dubai',
    features: [
      { icon: 'moon', title: 'True darkness night vision', desc: 'Infrared and ColorVu cameras show a clear picture in a fully blacked-out nursery — no night light needed to see your baby.' },
      { icon: 'wifi', title: 'Wired, not Wi-Fi dependent', desc: 'Cabled cameras do not drop out mid-nap the way consumer monitors do through thick villa walls.' },
      { icon: 'audio', title: 'Two-way audio', desc: 'Hear every sound from the cot and talk back to settle your child without walking in and waking them fully.' },
      { icon: 'bell', title: 'Motion and sound alerts', desc: 'Get notified the moment your baby stirs or starts crying, even if your phone is on silent in another room.' },
      { icon: 'camera', title: 'Full cot and room view', desc: 'Mounted to show the whole cot and the floor around it — so you can see a dropped dummy or a climbing toddler.' },
      { icon: 'phone', title: 'View from any room or country', desc: 'Same live view on your phone whether you are downstairs, at the office or abroad.' },
    ],
    covered: [
      { title: 'Safe mounting, out of reach', desc: 'Cameras and every cable are mounted well clear of the cot. No trailing leads a child can reach — a real hazard with plug-in consumer monitors.' },
      { title: 'Grows with your child', desc: 'The same camera covers a cot now and a playroom later. Positions are chosen so you are not paying to move hardware in two years.' },
      { title: 'Quiet, unobtrusive hardware', desc: 'Small white dome cameras with no bright status LEDs to disturb sleep, colour-matched to the ceiling.' },
      { title: 'Private by default', desc: 'Footage records to your own NVR inside your home, not to a manufacturer cloud you do not control.' },
    ],
    faqs: [
      { q: 'How is this better than a normal baby monitor?', a: 'Wired cameras do not drop connection, have far better night vision and resolution, cover the whole room rather than a narrow angle, keep recordings for 30 days, and are viewable from anywhere rather than only within the house.' },
      { q: 'Can I see the nursery while I am abroad?', a: 'Yes. Remote viewing is configured as standard, so the live nursery view works from any country with an internet connection.' },
      { q: 'Is the camera safe to have near a cot?', a: 'Yes, when installed properly. We mount cameras on the wall or ceiling out of reach with all cabling concealed, so there is nothing loose near the cot.' },
      { q: 'Will the infrared light disturb my baby?', a: 'No. Infrared is invisible to the human eye. Where you prefer, we fit ColorVu cameras that use a very low level of ambient light instead.' },
      { q: 'Can I record and keep footage?', a: 'Yes. Standard installations keep around 30 days of continuous recording on a local NVR, with optional cloud backup.' },
    ],
    related: [
      { href: '/nanny-monitoring-camera-dubai', label: 'Nanny monitoring cameras' },
      { href: '/kids-monitoring-camera-dubai', label: 'Kids & child monitoring' },
      { href: '/home-cctv-dubai', label: 'Home & villa CCTV Dubai' },
      { href: '/school-nursery-cctv-dubai', label: 'School & nursery CCTV' },
    ],
    ctaTitle: 'See your baby sleeping, from anywhere',
    ctaSubtitle: 'Free home survey. We will show you exactly what the camera sees before anything is fitted.',
    formTitle: 'Get a nursery camera quote',
  },

  // ─────────────────────────────────────────────────────────────── 3
  {
    slug: 'kids-monitoring-camera-dubai',
    title: 'Kids Monitoring Camera Dubai – Home Safety',
    description:
      'Kids monitoring camera installation in Dubai. Watch your children live on your phone — playroom, garden, pool area and front door. Free survey.',
    keywords: [
      'kids monitoring camera Dubai', 'child monitoring camera Dubai', 'children CCTV Dubai',
      'monitor your child Dubai', 'playroom camera Dubai', 'pool camera Dubai villa',
      'family security camera Dubai', 'home security camera Dubai',
    ],
    h1: 'Kids & Child Monitoring Cameras in Dubai',
    intro:
      'Children do not stay in one room. A proper home camera system lets you check the playroom, the garden, the pool gate and the front door from a single app — so you know your kids got home from school, stayed out of the pool area, and are where they said they would be. We install child monitoring cameras across Dubai villas, townhouses and apartments, openly and tidily, with the whole family in mind.',
    serviceName: 'Kids & Child Monitoring Camera Installation Dubai',
    features: [
      { icon: 'eye', title: 'Multi-room coverage in one app', desc: 'Playroom, living room, hallway, garden and driveway on a single screen — swipe between rooms instead of guessing.' },
      { icon: 'alert', title: 'Pool and gate alerts', desc: 'Motion alerts on the pool gate or garden door give you a warning the moment a small child goes somewhere they should not.' },
      { icon: 'clock', title: 'Know they got home safely', desc: 'A front door camera tells you the school run ended properly, with a notification and a clip, even when you are still at work.' },
      { icon: 'moon', title: 'Day and night clarity', desc: 'Full-colour night vision keeps hallways and gardens clear after dark, not just a grey blur.' },
      { icon: 'audio', title: 'Talk to them through the camera', desc: 'Two-way audio lets you answer the door or call the kids in from the garden from your phone.' },
      { icon: 'disk', title: 'Look back 30 days', desc: 'Continuous recording means you can check what actually happened rather than relying on memory.' },
    ],
    covered: [
      { title: 'Shared spaces only', desc: 'Cameras cover living areas, hallways, gardens and entrances. Never bedrooms or bathrooms — for your children\'s privacy as much as anyone\'s.' },
      { title: 'Outdoor cameras built for Dubai', desc: 'Garden and pool cameras rated for heat, humidity and dust, so they still work through August rather than fogging over.' },
      { title: 'One app for the whole family', desc: 'Both parents get access on their own phones, with the option to give grandparents view-only access.' },
      { title: 'Concealed, child-safe cabling', desc: 'All cable runs inside conduit and ceilings. Nothing hanging that a child can pull on.' },
    ],
    faqs: [
      { q: 'Which rooms should I actually cover?', a: 'Most families cover the main living area, the playroom, the hallway or staircase, the front door, and any garden or pool access. Bedrooms and bathrooms are always excluded.' },
      { q: 'Can both parents view the cameras?', a: 'Yes. We set up the app on multiple phones, and you can add or remove access yourself later. View-only access can be shared with grandparents or a trusted relative.' },
      { q: 'Can I get an alert when my kids arrive home?', a: 'Yes. A front door or driveway camera can send a motion or person-detection notification with a snapshot, so you know they are home without calling.' },
      { q: 'Is a pool camera worth it?', a: 'For families with small children, it is often the single most valuable camera in the house. Pool-gate motion alerts give you warning within seconds, day or night.' },
      { q: 'How long does installation take?', a: 'A typical family home with four to eight cameras is completed in one day, including app setup and a walkthrough with both parents.' },
    ],
    related: [
      { href: '/baby-monitoring-camera-dubai', label: 'Baby monitoring cameras' },
      { href: '/nanny-monitoring-camera-dubai', label: 'Nanny monitoring cameras' },
      { href: '/home-cctv-dubai', label: 'Home & villa CCTV Dubai' },
      { href: '/remote-cctv-monitoring-dubai', label: 'Remote viewing on your phone' },
    ],
    ctaTitle: 'Know where your children are, all day',
    ctaSubtitle: 'Free home survey across Dubai. Honest advice on which rooms are worth covering and which are not.',
    formTitle: 'Get a family CCTV quote',
  },

  // ─────────────────────────────────────────────────────────────── 4
  {
    slug: 'remote-cctv-monitoring-dubai',
    title: 'Remote CCTV Monitoring Dubai – View on Phone',
    description:
      'Remote CCTV monitoring and mobile viewing setup in Dubai. Watch your home or business live from anywhere, on any phone. App setup and remote access repair.',
    keywords: [
      'remote CCTV monitoring Dubai', 'CCTV remote viewing Dubai', 'mobile monitoring CCTV Dubai',
      'view CCTV on phone Dubai', 'CCTV mobile app setup Dubai', 'Hik-Connect setup Dubai',
      'DMSS setup Dubai', 'watch CCTV from abroad Dubai',
    ],
    h1: 'Remote CCTV Monitoring & Mobile Viewing in Dubai',
    intro:
      'A camera you cannot check from your phone is only half a security system. We set up remote CCTV monitoring across Dubai so you can open an app and see your home, shop, office or warehouse live — from the next room, another emirate, or another country. We also fix remote access that has stopped working, which is the single most common CCTV complaint we are called about.',
    serviceName: 'Remote CCTV Monitoring Setup Dubai',
    features: [
      { icon: 'phone', title: 'Live view on any phone', desc: 'iPhone, Android, tablet or laptop. The same live and recorded footage, wherever you happen to be.' },
      { icon: 'monitor', title: 'Multi-site on one screen', desc: 'Run several shops, villas or sites? See every location in a single app view instead of juggling logins.' },
      { icon: 'wrench', title: 'Fix broken remote access', desc: 'Most "my CCTV app stopped working" calls are router, port or P2P misconfiguration. We diagnose and fix, whoever installed it.' },
      { icon: 'bell', title: 'Push alerts that reach you', desc: 'Motion and person-detection notifications tuned to stop false alarms, so you do not learn to ignore them.' },
      { icon: 'cloud', title: 'Cloud backup option', desc: 'Keep a copy of critical footage off-site, so a stolen or damaged recorder does not take the evidence with it.' },
      { icon: 'lock', title: 'Secured properly', desc: 'Default passwords changed, unnecessary ports closed, firmware updated — most hacked cameras were simply left on factory settings.' },
    ],
    covered: [
      { title: 'Works on any brand', desc: 'Hikvision, Dahua, Uniview, Axis, Bosch, TP-Link and generic recorders. We are not limited to systems we installed.' },
      { title: 'Tuned for UAE networks', desc: 'Configured for du and Etisalat routers, including CGNAT setups where traditional port forwarding simply will not work.' },
      { title: 'Bandwidth that does not choke your internet', desc: 'Substream settings so live viewing on mobile data stays smooth and your home Wi-Fi is not saturated.' },
      { title: 'Handover you can actually use', desc: 'We set the app up on your phone, show you live view, playback and clip export, and leave written login details.' },
    ],
    faqs: [
      { q: 'My CCTV app used to work and now it does not. Can you fix it?', a: 'Almost always, yes. This usually follows a router change, an internet provider swap or a firmware update. We diagnose remotely where possible and on site if needed, regardless of who installed the system.' },
      { q: 'Can I watch my Dubai cameras from another country?', a: 'Yes. Remote viewing works from anywhere with internet. We test it before leaving, including on mobile data rather than just your home Wi-Fi.' },
      { q: 'Does remote viewing need a monthly subscription?', a: 'No. Standard P2P remote viewing on Hik-Connect or DMSS is free. Subscriptions only apply if you choose optional cloud recording.' },
      { q: 'Will it slow my internet down?', a: 'Not noticeably, when configured correctly. We set mobile viewing to use a lower-bandwidth substream and keep full resolution for local recording.' },
      { q: 'Is remote access secure?', a: 'It is when set up properly: unique strong passwords, current firmware, unnecessary ports closed and, where suitable, two-factor authentication. Most compromised cameras were left on the factory default password.' },
    ],
    related: [
      { href: '/cctv-maintenance-dubai', label: 'CCTV maintenance & repair' },
      { href: '/home-cctv-dubai', label: 'Home & villa CCTV Dubai' },
      { href: '/commercial-cctv-dubai', label: 'Commercial CCTV Dubai' },
      { href: '/services/cctv-installation-dubai', label: 'CCTV installation Dubai' },
    ],
    ctaTitle: 'See your cameras from anywhere',
    ctaSubtitle: 'Remote access setup, or a fix for the app that stopped working. Same-day appointments across Dubai.',
    formTitle: 'Set up remote viewing',
  },

  // ─────────────────────────────────────────────────────────────── 5
  {
    slug: 'cctv-maintenance-dubai',
    title: 'CCTV Maintenance Dubai – AMC Contracts',
    description:
      'CCTV maintenance and AMC contracts in Dubai. Scheduled service visits, storage and SIRA retention checks, firmware updates and priority callout. All brands.',
    keywords: [
      'CCTV maintenance Dubai', 'CCTV AMC Dubai', 'CCTV maintenance contract Dubai',
      'CCTV service Dubai', 'CCTV maintenance company Dubai', 'CCTV maintenance cost Dubai',
      'CCTV AMC charges', 'annual maintenance contract CCTV Dubai',
    ],
    h1: 'CCTV Maintenance & AMC Contracts in Dubai',
    intro:
      'Most CCTV systems fail quietly. The hard drive fills, a camera fogs over, the app stops connecting — and nobody notices until footage is needed and it is not there. We service and repair CCTV systems across Dubai, whoever installed them, on same-day callout or an annual maintenance contract that catches these faults before they matter.',
    serviceName: 'CCTV Maintenance and AMC Dubai',
    features: [
      { icon: 'wrench', title: 'Same-day fault repair', desc: 'Camera offline, no recording, black image, app not connecting — diagnosed and fixed, usually in a single visit.' },
      { icon: 'disk', title: 'Recording & storage health', desc: 'We check the drive is actually writing, verify retention days, and replace drives before they fail rather than after.' },
      { icon: 'camera', title: 'Lens cleaning & refocus', desc: 'Dust, heat haze and spider webs ruin more Dubai footage than faults do. Cleaning and refocusing restores usable images.' },
      { icon: 'shield', title: 'SIRA compliance check', desc: 'Verification that camera positions, retention period and image quality still meet SIRA requirements before an inspection.' },
      { icon: 'settings', title: 'Firmware & password hygiene', desc: 'Updated firmware and rotated passwords, closing the vulnerabilities that get cameras hijacked.' },
      { icon: 'clock', title: 'AMC with scheduled visits', desc: 'Annual contracts with planned service visits, priority response and discounted parts — no surprise bills.' },
    ],
    covered: [
      { title: 'Every brand, not just ours', desc: 'Hikvision, Dahua, Uniview, Axis, Bosch, Samsung, Honeywell and unbranded systems. We take on systems other companies installed and left.' },
      { title: 'Honest repair-or-replace advice', desc: 'If a five-year-old recorder is not worth repairing we will tell you, and if it is, we will not try to sell you a new one.' },
      { title: 'Built for the Dubai climate', desc: 'Heat, humidity and dust age outdoor cameras fast. Servicing focuses on seals, housings and condensation, not just electronics.' },
      { title: 'Footage recovery', desc: 'Need an incident clip exported for police, insurance or a landlord? We retrieve and export it in an accepted format.' },
    ],
    faqs: [
      { q: 'My cameras are recording but the footage is unusable. Why?', a: 'Usually dirty or fogged lenses, wrong exposure for strong Dubai sunlight, resolution set too low, or a drive overwriting far sooner than expected. A service visit addresses all four.' },
      { q: 'How often should CCTV be serviced?', a: 'Twice a year for outdoor systems in Dubai, annually at minimum. Heat, humidity and dust degrade outdoor cameras noticeably faster than in milder climates.' },
      { q: 'Will you service a system another company installed?', a: 'Yes, and it is much of our work. We do not require you to have bought the system from us, and we will not insist on replacing it to take it on.' },
      { q: 'What does an AMC include?', a: 'Typically two scheduled service visits, unlimited remote support, priority same-day callout, health and retention checks, firmware updates and discounted parts. We quote after seeing the system size.' },
      { q: 'How long does footage need to be kept in Dubai?', a: 'SIRA-regulated premises are generally required to retain at least 31 days. We check your recorder is genuinely achieving that rather than silently overwriting sooner.' },
    ],
    relatedBlog: { href: '/blog/cctv-maintenance-dubai-amc-contract-guide-2025', label: 'Read the full guide to CCTV AMC contracts in Dubai' },
    priceTable: {
      heading: 'CCTV AMC cost in Dubai',
      intro: 'Typical annual maintenance contract ranges by system size. Your fixed AMC price is confirmed after we see the system.',
      columns: ['System size', 'Visits per year', 'AMC cost (AED / year)'],
      rows: [
        ['4–8 cameras (home / small office)', '2', '500 – 1,500'],
        ['8–16 cameras (villa / medium office)', '2–4', '1,500 – 3,500'],
        ['16–32 cameras (commercial)', '4', '3,500 – 8,000'],
        ['32+ cameras (enterprise / hotel)', 'Monthly', '8,000 – 25,000+'],
      ],
      note: 'Ranges exclude replacement hardware such as hard drives or cameras, which are quoted separately.',
    },
    related: [
      { href: '/cctv-repair-dubai', label: 'One-off CCTV repair (no contract)' },
      { href: '/remote-cctv-monitoring-dubai', label: 'Remote viewing setup & repair' },
      { href: '/services/cctv-installation-dubai', label: 'CCTV installation Dubai' },
      { href: '/commercial-cctv-dubai', label: 'Commercial CCTV Dubai' },
      { href: '/contact', label: 'Book a technician' },
    ],
    ctaTitle: 'Keep your CCTV recording when it matters',
    ctaSubtitle: 'Annual maintenance contracts for every brand, whoever installed the system.',
    formTitle: 'Get a CCTV AMC quote',
  },

  // ─────────────────────────────────────────────────────────────── 6
  {
    slug: 'office-cctv-installation-dubai',
    title: 'Office CCTV Installation Dubai – SIRA Approved',
    description:
      'Office CCTV installation in Dubai. SIRA-approved cameras for reception, server rooms, corridors and open-plan floors. Free site survey.',
    keywords: [
      'office CCTV Dubai', 'office CCTV installation Dubai', 'office security camera Dubai',
      'CCTV for office Dubai', 'business CCTV Dubai', 'office surveillance Dubai',
      'SIRA approved office CCTV', 'corporate CCTV Dubai',
    ],
    h1: 'Office CCTV Installation in Dubai',
    intro:
      'An office camera system has to do more than deter theft. It has to satisfy SIRA, protect the server room and document store, cover reception and fire exits, and do all of it without making your staff feel watched at their desks. We install office CCTV across Dubai — from single-floor fit-outs in Business Bay to multi-floor corporate offices in DIFC — with the compliance paperwork handled.',
    serviceName: 'Office CCTV Installation Dubai',
    features: [
      { icon: 'shield', title: 'SIRA-compliant by design', desc: 'Camera positions, resolution and 31-day retention specified to SIRA requirements, with drawings and submission handled for you.' },
      { icon: 'users', title: 'Reception & visitor flow', desc: 'Clear, identifiable face capture at the main entrance and reception, where most incidents and disputes actually begin.' },
      { icon: 'lock', title: 'Server room & document store', desc: 'Dedicated cameras on your highest-risk rooms, tied to access control so an entry is matched to footage automatically.' },
      { icon: 'eye', title: 'Corridors & fire exits', desc: 'Coverage of circulation routes and back doors, the points most often used for after-hours removal of equipment.' },
      { icon: 'phone', title: 'Management remote access', desc: 'Directors and facilities managers see live and recorded footage from their phones, with permissions set per person.' },
      { icon: 'disk', title: '31-day retention', desc: 'Storage sized so you genuinely hold a full month, not two weeks that silently overwrite before an incident surfaces.' },
    ],
    covered: [
      { title: 'Staff privacy handled properly', desc: 'Cameras cover entrances, corridors and high-value areas, not individual workstations. Signage and staff notification are part of the handover.' },
      { title: 'Fit-out friendly installation', desc: 'Cabling above false ceilings and through containment, coordinated with your fit-out contractor so nothing has to be reopened.' },
      { title: 'Landlord and building approvals', desc: 'We handle building management approvals and work permits for towers across Business Bay, DIFC, JLT, Barsha Heights and Deira.' },
      { title: 'Grows with the office', desc: 'NVR and switch capacity specified with spare ports, so adding cameras after a desk move does not mean replacing the recorder.' },
    ],
    faqs: [
      { q: 'Is CCTV mandatory for offices in Dubai?', a: 'It depends on the building and your activity. SIRA sets CCTV requirements for multi-storey commercial buildings and for business centres, including shared offices. Your landlord may also have fit-out rules. We confirm what applies to your office during the survey, and the installer must be licensed by SIRA in every case.' },
      { q: 'Can we have cameras pointed at staff desks?', a: 'General coverage of open-plan areas is normal, but cameras trained on individual employees are poor practice and invite complaints. We recommend covering entrances, corridors and high-value areas, with clear signage displayed.' },
      { q: 'How many cameras does a typical office need?', a: 'A 2,000 sq ft office usually needs six to ten: main entrance, reception, each corridor, server room, store room and fire exit. The survey gives an exact count.' },
      { q: 'Can CCTV integrate with our access control?', a: 'Yes. We link door events to camera footage so every badge entry has matching video, which makes investigating an incident far quicker.' },
      { q: 'How long does an office installation take?', a: 'A typical single-floor office is completed in one to two days. Larger multi-floor fit-outs are phased around your working hours to avoid disruption.' },
    ],
    relatedBlog: { href: '/blog/office-cctv-installation-dubai-guide-2026', label: 'Read the full office CCTV installation guide' },
    related: [
      { href: '/commercial-cctv-dubai', label: 'Commercial CCTV Dubai' },
      { href: '/services/access-control-systems', label: 'Access control systems' },
      { href: '/services/structured-cabling-uae', label: 'Structured cabling' },
      { href: '/remote-cctv-monitoring-dubai', label: 'Remote monitoring setup' },
    ],
    ctaTitle: 'SIRA-approved office CCTV',
    ctaSubtitle: 'Free site survey and a fixed quotation, with all compliance paperwork included.',
    formTitle: 'Get an office CCTV quote',
  },

  // ─────────────────────────────────────────────────────────────── 7
  {
    slug: 'shop-cctv-installation-dubai',
    title: 'Shop & Retail CCTV Installation Dubai',
    description:
      'Shop and retail CCTV installation in Dubai. Till-area cameras, shrinkage reduction, POS overlay, SIRA-compliant. Protect stock and staff. Free survey.',
    keywords: [
      'shop CCTV Dubai', 'retail CCTV Dubai', 'shop CCTV installation Dubai',
      'retail security camera Dubai', 'store CCTV Dubai', 'supermarket CCTV Dubai',
      'SIRA approved retail CCTV', 'till camera Dubai',
    ],
    h1: 'Shop & Retail CCTV Installation in Dubai',
    intro:
      'In retail, the camera that pays for itself is the one over the till. Shrinkage in Dubai shops is far more often internal than shoplifting, and a system that ties every transaction to footage settles the question quickly. We install retail CCTV across Dubai — from single units in Deira to mall stores and supermarket chains — SIRA-compliant and built around where the money and the stock actually move.',
    serviceName: 'Shop and Retail CCTV Installation Dubai',
    features: [
      { icon: 'store', title: 'Till & cash desk coverage', desc: 'Overhead cameras on every till showing the drawer, the hands and the customer — the three things any dispute turns on.' },
      { icon: 'monitor', title: 'POS transaction overlay', desc: 'Receipt data burned onto the footage, so you can search for a specific refund or void and watch exactly what happened.' },
      { icon: 'eye', title: 'Aisle & blind-spot coverage', desc: 'Coverage of high-value shelves and the corners staff cannot see from the counter, where most stock loss happens.' },
      { icon: 'shield', title: 'Entrance face capture', desc: 'A dedicated camera at door height producing identifiable faces — footage police can actually act on.' },
      { icon: 'truck', title: 'Stock room & back door', desc: 'Delivery and stock areas covered, since goods leaving through the back door rarely appear on the shop-floor cameras.' },
      { icon: 'phone', title: 'Check your shop from home', desc: 'Live view on your phone for owners running several units or checking the closing shift remotely.' },
    ],
    covered: [
      { title: 'SIRA compliance for retail', desc: 'SIRA rules depend on what you sell and the size of the store. We check your activity, design to the rules that apply and handle the application.' },
      { title: 'Mall fit-out rules', desc: 'Work permits, night-shift installation and mall management approvals handled for Dubai Mall, Mall of the Emirates, Deira City Centre and similar.' },
      { title: 'Deterrence where it counts', desc: 'Visible cameras and monitors at the entrance reduce opportunistic theft before it starts, not just record it afterwards.' },
      { title: 'Trading hours respected', desc: 'Installation scheduled overnight or before opening so you never close the shop for our cabling.' },
    ],
    faqs: [
      { q: 'Is CCTV mandatory for shops in Dubai?', a: 'It depends on what you sell. SIRA sets CCTV requirements for some shops, including gold and jewellery shops, pharmacies, tobacco shops and large stores. Shops inside a mall may also have mall rules. Other shops often install CCTV by choice. The installer must be licensed by SIRA in every case. Check your licensed activity with SIRA, or ask us during the free survey.' },
      { q: 'How many cameras does a small shop need?', a: 'A typical 500 to 1,000 sq ft unit needs four to six: entrance face capture, one per till, two covering aisles and high-value stock, and one on the stock room door.' },
      { q: 'What is POS integration and do I need it?', a: 'It overlays till data onto the video, letting you search directly for a void, refund or no-sale and see the matching footage. For any shop with cash handling and several staff, it is the fastest way to resolve losses.' },
      { q: 'Can I watch several branches at once?', a: 'Yes. Multiple shops can be viewed in one app, each with its own recorder, so an owner can check every branch from a single screen.' },
      { q: 'Will you install outside trading hours?', a: 'Yes. Most of our retail work runs overnight or early morning so your shop opens on time with no disruption.' },
    ],
    related: [
      { href: '/commercial-cctv-dubai', label: 'Commercial CCTV Dubai' },
      { href: '/restaurant-cctv-installation-dubai', label: 'Restaurant CCTV Dubai' },
      { href: '/warehouse-cctv-installation-dubai', label: 'Warehouse CCTV Dubai' },
      { href: '/services/access-control-systems', label: 'Access control systems' },
    ],
    ctaTitle: 'Protect your stock and your takings',
    ctaSubtitle: 'Free retail survey, SIRA-compliant installation, and fitting outside your trading hours.',
    formTitle: 'Get a shop CCTV quote',
  },

  // ─────────────────────────────────────────────────────────────── 8
  {
    slug: 'warehouse-cctv-installation-dubai',
    title: 'Warehouse CCTV Installation Dubai',
    description:
      'Warehouse CCTV installation in Dubai. Long-range cameras for loading bays, racking aisles and yards. ANPR, thermal and forklift safety options. Free survey.',
    keywords: [
      'warehouse CCTV Dubai', 'warehouse CCTV installation Dubai', 'logistics CCTV Dubai',
      'storage facility CCTV Dubai', 'industrial CCTV Dubai', 'loading bay camera Dubai',
      'Al Quoz warehouse CCTV', 'Jebel Ali warehouse CCTV',
    ],
    h1: 'Warehouse CCTV Installation in Dubai',
    intro:
      'Warehouses defeat ordinary CCTV. Ceilings are too high for standard cameras, racking creates canyons of blind spots, loading bays face direct sun, and yards need coverage after dark with no lighting. We install warehouse CCTV across Al Quoz, Jebel Ali, DIP, Ras Al Khor and Dubai Industrial City using long-range and varifocal cameras specified for the actual building rather than a generic package.',
    serviceName: 'Warehouse CCTV Installation Dubai',
    features: [
      { icon: 'truck', title: 'Loading bay coverage', desc: 'Cameras handling direct sun and deep shade in one frame, so a reversing truck and its cargo are both identifiable.' },
      { icon: 'camera', title: 'Long-range varifocal cameras', desc: 'Optics chosen for your aisle length and ceiling height, so a face 40 metres away is still recognisable.' },
      { icon: 'eye', title: 'Racking aisle blind spots', desc: 'Camera lines planned along aisles rather than across them, which is what eliminates the canyons standard layouts leave.' },
      { icon: 'alert', title: 'Forklift & safety zones', desc: 'Coverage of pedestrian crossings and forklift routes, giving you evidence for HSE reporting and insurance.' },
      { icon: 'shield', title: 'Yard & perimeter at night', desc: 'ColorVu or infrared cameras covering the yard and fence line, clear in darkness without floodlighting the whole site.' },
      { icon: 'monitor', title: 'ANPR on the gate', desc: 'Number-plate capture on vehicles entering and leaving, matched against your delivery records.' },
    ],
    covered: [
      { title: 'High-ceiling mounting', desc: 'Proper mounting at 8 to 12 metres with the right brackets and cable containment, done safely with certified access equipment.' },
      { title: 'Built for dust and heat', desc: 'IP66/IP67 housings with sunshields. Standard indoor cameras fail quickly in an unconditioned Dubai warehouse.' },
      { title: 'Extended retention', desc: 'Stock disputes surface weeks later. We size storage for 60 to 90 days rather than the usual 31 where it matters.' },
      { title: 'Fibre backbone for long runs', desc: 'Where distances exceed Cat6 limits we run fibre to remote switches instead of stringing unreliable extenders.' },
    ],
    faqs: [
      { q: 'How many cameras does a warehouse need?', a: 'It depends far more on layout than floor area. A 10,000 sq ft unit typically needs twelve to twenty: each loading bay, every racking aisle, office and stock cage entries, the yard and the perimeter.' },
      { q: 'Will cameras work at the ceiling height of my unit?', a: 'Yes, with the right lens. We measure distances during the survey and specify varifocal or long-range optics per position, rather than fitting the same camera everywhere.' },
      { q: 'Can I see who took a pallet three weeks ago?', a: 'Only if retention is sized for it. We usually recommend 60 to 90 days for warehouses because stock discrepancies typically surface at stock-take, well after 31 days.' },
      { q: 'Do you cover Jebel Ali and free zone units?', a: 'Yes. We work across JAFZA, DIP, Al Quoz, Ras Al Khor and Dubai Industrial City, including free-zone work permits and approvals.' },
      { q: 'Can CCTV help with forklift safety claims?', a: 'Yes. Coverage of pedestrian walkways and forklift routes provides evidence for HSE investigations and insurance claims, and tends to improve driver behaviour on its own.' },
    ],
    relatedBlog: { href: '/blog/warehouse-cctv-installation-dubai-guide-2026', label: 'Read the full warehouse CCTV installation guide' },
    related: [
      { href: '/commercial-cctv-dubai', label: 'Commercial CCTV Dubai' },
      { href: '/services/parking-gate-barrier', label: 'Gate barriers & ANPR' },
      { href: '/services/structured-cabling-uae', label: 'Structured cabling & fibre' },
      { href: '/shop-cctv-installation-dubai', label: 'Shop & retail CCTV' },
    ],
    ctaTitle: 'Cover every aisle, bay and blind spot',
    ctaSubtitle: 'Free warehouse survey with a camera-by-camera plan and a fixed quotation.',
    formTitle: 'Get a warehouse CCTV quote',
  },

  // ─────────────────────────────────────────────────────────────── 9
  {
    slug: 'restaurant-cctv-installation-dubai',
    title: 'Restaurant & Cafe CCTV Installation Dubai',
    description:
      'Restaurant and cafe CCTV installation in Dubai. Kitchen hygiene monitoring, till coverage, delivery handover and SIRA compliance. Fitted after hours.',
    keywords: [
      'restaurant CCTV Dubai', 'restaurant CCTV installation Dubai', 'cafe CCTV Dubai',
      'kitchen camera Dubai', 'F&B CCTV Dubai', 'hotel restaurant CCTV Dubai',
      'SIRA approved restaurant CCTV', 'food safety camera Dubai',
    ],
    h1: 'Restaurant & Cafe CCTV Installation in Dubai',
    intro:
      'A restaurant needs cameras in three places for three different reasons: the till for cash, the kitchen for hygiene and food-safety evidence, and the delivery handover for disputed orders. We install restaurant and cafe CCTV across Dubai — from cloud kitchens in Al Quoz to hotel restaurants in Downtown — SIRA-compliant, grease-resistant, and fitted outside your service hours.',
    serviceName: 'Restaurant and Cafe CCTV Installation Dubai',
    features: [
      { icon: 'utensils', title: 'Kitchen hygiene coverage', desc: 'Cameras over prep and cook lines in housings that survive heat and grease, giving evidence of correct handling if a complaint arises.' },
      { icon: 'store', title: 'Till & cash handling', desc: 'Overhead coverage of every till and the cash drawer, with optional POS overlay so voids and refunds can be searched directly.' },
      { icon: 'truck', title: 'Delivery handover', desc: 'A camera on the collection point settles "the order never arrived" disputes with aggregators in seconds.' },
      { icon: 'users', title: 'Dining area & entrance', desc: 'Discreet coverage of the floor and door that reassures guests without making the room feel policed.' },
      { icon: 'lock', title: 'Store room & walk-in', desc: 'Dry store, walk-in fridge and back door covered — where stock loss in F&B almost always occurs.' },
      { icon: 'phone', title: 'Owner remote view', desc: 'Check any branch live from your phone, including the closing shift, without being on site.' },
    ],
    covered: [
      { title: 'Grease and heat resistant', desc: 'Kitchen cameras in sealed housings that can be wiped down. Standard cameras fog and fail within months above a cook line.' },
      { title: 'Food-safety evidence', desc: 'Kitchen footage that supports your own food-safety checks, and a clear answer if a customer complaint escalates.' },
      { title: 'SIRA compliant', desc: 'SIRA has published CCTV requirements for restaurants. We design to them and handle the drawings and application.' },
      { title: 'Installed overnight', desc: 'Cabling and mounting done after close or before opening, so you never lose a service.' },
    ],
    faqs: [
      { q: 'Are cameras allowed in a restaurant kitchen?', a: 'Yes, and they are encouraged as good practice for food safety. Kitchens are workplaces rather than private spaces, so coverage is permitted provided staff are informed and signage is displayed.' },
      { q: 'Will kitchen cameras survive the heat and grease?', a: 'Ours do, because we fit sealed, wipeable housings rated for kitchen environments. Standard indoor cameras fog over and fail quickly above a cook line.' },
      { q: 'Can CCTV help with delivery app disputes?', a: 'Substantially. A camera on the handover point shows the order being collected with a timestamp, which resolves most aggregator chargebacks immediately.' },
      { q: 'How many cameras does a typical restaurant need?', a: 'A 100-seat restaurant usually needs eight to twelve: entrance, dining floor, each till, kitchen prep and cook lines, dry store, walk-in and the back door.' },
      { q: 'Do you install for cloud kitchens?', a: 'Yes. Cloud and shared kitchens are among our most common F&B installations, typically focused on the prep line, the handover counter and the store.' },
    ],
    relatedBlog: { href: '/blog/restaurant-cctv-installation-dubai-guide-2026', label: 'Read the full restaurant CCTV installation guide' },
    related: [
      { href: '/shop-cctv-installation-dubai', label: 'Shop & retail CCTV' },
      { href: '/commercial-cctv-dubai', label: 'Commercial CCTV Dubai' },
      { href: '/services/access-control-systems', label: 'Access control systems' },
      { href: '/cctv-maintenance-dubai', label: 'CCTV maintenance & repair' },
    ],
    ctaTitle: 'Protect your kitchen, till and reputation',
    ctaSubtitle: 'Free F&B survey, SIRA-compliant installation, fitted outside your service hours.',
    formTitle: 'Get a restaurant CCTV quote',
  },

  // ─────────────────────────────────────────────────────────────── 10
  {
    slug: 'school-nursery-cctv-dubai',
    title: 'School & Nursery CCTV Dubai – SIRA & KHDA',
    description:
      'School and nursery CCTV installation in Dubai. SIRA and KHDA compliant safeguarding cameras for classrooms, corridors, gates and play areas. Free site survey.',
    keywords: [
      'school CCTV Dubai', 'nursery CCTV Dubai', 'school CCTV installation Dubai',
      'nursery camera Dubai', 'KHDA CCTV requirements', 'SIRA school CCTV',
      'safeguarding cameras Dubai', 'kindergarten CCTV Dubai',
    ],
    h1: 'School & Nursery CCTV Installation in Dubai',
    intro:
      'CCTV in a school is a safeguarding system before it is a security system, and the rules are stricter than for any other premises. Dubai requires coverage of gates, corridors and play areas, with specific expectations about classrooms, retention and who may view footage. We install SIRA and KHDA-compliant CCTV for schools and nurseries across Dubai, with the documentation inspectors ask for.',
    serviceName: 'School and Nursery CCTV Installation Dubai',
    features: [
      { icon: 'school', title: 'Gates & drop-off zones', desc: 'Identifiable face and plate capture at every entrance, covering the two highest-risk moments of the school day.' },
      { icon: 'eye', title: 'Corridors & stairwells', desc: 'Full coverage of circulation routes and the quiet corners where bullying and incidents actually occur.' },
      { icon: 'baby', title: 'Play areas & nursery rooms', desc: 'Wide coverage of outdoor play and nursery floors, giving staff evidence for any accident report.' },
      { icon: 'shield', title: 'SIRA & KHDA compliant', desc: 'Positions, resolution and retention specified to inspection standard, with drawings and submission handled for you.' },
      { icon: 'lock', title: 'Restricted footage access', desc: 'Role-based permissions so only the principal and DSL can view or export footage, with an access log.' },
      { icon: 'disk', title: 'Compliant retention', desc: 'Storage sized to genuinely hold the required period, verified rather than assumed.' },
    ],
    covered: [
      { title: 'Classroom cameras done correctly', desc: 'Where classroom coverage is required, cameras are positioned for safeguarding rather than teacher surveillance, and staff and parents are informed in writing.' },
      { title: 'Never in private spaces', desc: 'No cameras in toilets, changing rooms, medical rooms or nappy-changing areas. This is an absolute rule and a common inspection failure.' },
      { title: 'Parent and staff communication', desc: 'We provide the signage and a plain-English policy note you can share with parents and staff, which prevents most objections.' },
      { title: 'Installed during holidays', desc: 'Work scheduled in term breaks or weekends so there is no contractor presence around children during school hours.' },
    ],
    faqs: [
      { q: 'Are CCTV cameras required in Dubai classrooms?', a: 'Requirements have tightened, and schools are expected to cover entrances, corridors, play areas and, in many cases, classrooms. Exact obligations depend on your licensing authority and premises, which we confirm during the survey.' },
      { q: 'Where are cameras never allowed?', a: 'Toilets, changing rooms, medical rooms and nappy-changing areas, without exception. Cameras in these spaces are a serious breach and a frequent cause of inspection failure.' },
      { q: 'Can parents request to see footage?', a: 'Parents cannot generally view footage directly, since it shows other children. Requests are handled through the school under its policy, and released to police or authorities where appropriate. We set permissions to support that.' },
      { q: 'How long must school footage be kept?', a: 'At least 31 days for SIRA-regulated premises, and many schools choose longer for safeguarding. We size storage to genuinely achieve the retention you commit to.' },
      { q: 'Will installation disrupt lessons?', a: 'No. We schedule school CCTV work during term breaks, weekends or after hours, so there is no contractor activity around children during the school day.' },
    ],
    relatedBlog: { href: '/blog/sira-cctv-requirements-schools-dubai', label: 'Read the full guide to SIRA CCTV requirements for Dubai schools' },
    related: [
      { href: '/baby-monitoring-camera-dubai', label: 'Baby & nursery monitoring' },
      { href: '/services/access-control-systems', label: 'Access control & visitor management' },
      { href: '/commercial-cctv-dubai', label: 'Commercial CCTV Dubai' },
      { href: '/services/intercom-systems', label: 'Video intercom systems' },
    ],
    ctaTitle: 'Safeguarding-grade CCTV for your school',
    ctaSubtitle: 'Free site survey with a compliance review against SIRA and KHDA expectations.',
    formTitle: 'Get a school CCTV quote',
  },

  // ─────────────────────────────────────────────────────────────── 11
  // Keyword gap (Dec 2026): "cctv repair dubai", "cctv camera repair dubai".
  // Kept separate from /cctv-maintenance-dubai, which now targets AMC intent.
  {
    slug: 'cctv-repair-dubai',
    title: 'CCTV Repair Dubai – Camera & NVR Repair',
    description:
      'CCTV repair in Dubai for every brand. Camera offline, no recording, night vision failed, app not connecting? Fast callout, honest repair-or-replace advice.',
    keywords: [
      'CCTV repair Dubai', 'CCTV camera repair Dubai', 'CCTV technician Dubai',
      'NVR repair Dubai', 'DVR repair Dubai', 'CCTV not recording Dubai',
      'CCTV service Dubai', 'Hikvision repair Dubai', 'Dahua repair Dubai',
    ],
    h1: 'CCTV Repair in Dubai — All Brands',
    intro:
      'A camera has gone black, the recorder says "HDD error", or the app on your phone stopped connecting. We repair CCTV systems across Dubai whoever installed them: find the actual fault, fix it in one visit where we can, and tell you plainly when a part is not worth repairing.',
    serviceName: 'CCTV Repair Dubai',
    features: [
      { icon: 'video', title: 'Camera offline or black screen', desc: 'Power, PoE port, cable or camera fault traced with a tester rather than guessed, then fixed or replaced.' },
      { icon: 'disk', title: 'NVR / DVR not recording', desc: '"No HDD", "HDD full" or gaps in footage: drive tested, replaced if failing, and overwrite and schedule settings corrected.' },
      { icon: 'moon', title: 'Night vision failed', desc: 'IR LEDs commonly fail after three to five years in Dubai heat. Repaired, or the camera swapped for a like-for-like model.' },
      { icon: 'camera', title: 'Blurry or foggy image', desc: 'Condensation inside housings, dirty domes and IR glare from the dome bubble. Cleaned, resealed and refocused.' },
      { icon: 'phone', title: 'App & remote view not working', desc: 'Hik-Connect, DMSS and other apps reconnected after router changes, expired DDNS or forgotten passwords.' },
      { icon: 'lock', title: 'Locked out / password reset', desc: 'Lost recorder password reset through the manufacturer process, with the system secured again afterwards.' },
    ],
    covered: [
      { title: 'Diagnosis before parts', desc: 'We find the fault first. Many "dead camera" calls turn out to be a cable joint, a PoE switch port or a power adapter.' },
      { title: 'Every brand', desc: 'Hikvision, Dahua, Uniview, Axis, Bosch, Hanwha and unbranded kits, whether or not we installed them.' },
      { title: 'Repair-or-replace in writing', desc: 'If a part costs more to fix than to replace, you get both options priced before any work starts.' },
      { title: 'Footage kept safe', desc: 'Before a recorder is opened or a drive swapped we try to preserve existing footage, and export incident clips if you need them.' },
    ],
    faqs: [
      { q: 'Why is my CCTV not recording?', a: 'The most common causes are a failed or full hard drive, recording switched off or set to the wrong schedule, a camera that has lost power or connection, or a wrong date and time that makes footage hard to find. Start with the recorder\'s storage page: it shows whether the hard drive is working.' },
      { q: 'How do I check why my CCTV stopped recording?', a: 'Check these in order. 1) Live picture: if a camera shows no live image, the fault is the camera, cable or power, not the recording. 2) Hard drive: open Storage or HDD in the recorder menu; "No HDD", "Error" or "Abnormal" means the drive needs attention. 3) Overwrite: if it is off, recording stops when the drive is full. 4) Schedule: make sure recording is on for every camera, all day, or on motion if that is what you chose. 5) Date and time: if they are wrong, the footage may exist under another date. Do not format the hard drive if you need old footage, because formatting erases it.' },
      { q: 'Why is my CCTV recorder beeping?', a: 'It is usually a warning about the hard drive, a lost camera or the network. The alarm or event page in the recorder menu shows which one.' },
      { q: 'Can a CCTV camera be repaired, or does it need replacing?', a: 'Often it can. Cable, connector, power and PoE faults are cheap fixes, and condensation or a dirty dome can be cleaned. A failed image sensor or main board usually makes replacement the better value, and we will tell you which applies.' },
      { q: 'Why does my recorder say "No HDD" or "HDD error"?', a: 'The hard drive has failed, come loose, or is not a surveillance-rated drive. We test it and fit a surveillance drive sized for the retention you need.' },
      { q: 'Why did my night vision stop working?', a: 'Usually the infrared LEDs have failed, which is common after three to five years in Dubai heat, or the IR light is reflecting off a dirty dome. Both are diagnosed on site.' },
      { q: 'My CCTV app stopped working. Can you fix it remotely?', a: 'Sometimes. App issues after a new router or internet provider change can often be resolved with a short visit or a remote session once we have access to the recorder.' },
      { q: 'Do you repair systems another company installed?', a: 'Yes. Much of our repair work is on systems installed by others, and we do not insist on replacing a working system to take it on.' },
    ],
    relatedBlog: { href: '/blog/cctv-maintenance-dubai-amc-contract-guide-2025', label: 'Signs your CCTV needs maintenance — full guide' },
    related: [
      { href: '/cctv-maintenance-dubai', label: 'CCTV maintenance & AMC contracts' },
      { href: '/remote-cctv-monitoring-dubai', label: 'Remote viewing setup on your phone' },
      { href: '/cctv-installation-price-dubai', label: 'CCTV installation prices in Dubai' },
      { href: '/contact', label: 'Book a technician' },
    ],
    ctaTitle: 'CCTV not working?',
    ctaSubtitle: 'Call with the fault and the brand, and we will tell you the likely cause before we visit.',
    formTitle: 'Book a CCTV repair',
  },

  // ─────────────────────────────────────────────────────────────── 12
  // Keyword gap (Dec 2026): "cctv camera price dubai", "cctv installation dubai price",
  // "cost to install 4 cctv cameras". Ranges match the published cost guide in lib/blog.ts.
  {
    slug: 'cctv-installation-price-dubai',
    title: 'CCTV Camera Installation Price in Dubai',
    description:
      'CCTV and security camera installation prices in Dubai and the UAE by property, camera and recorder. From AED 1,500, with a fixed quote after a free survey.',
    keywords: [
      'CCTV camera price Dubai', 'CCTV installation price Dubai', 'CCTV installation cost Dubai',
      'CCTV price in UAE', 'cost to install 4 CCTV cameras Dubai', 'CCTV package Dubai',
      'CCTV camera installation Dubai price', 'security camera price in UAE', 'CCTV camera price in UAE',
      'IP camera price Dubai', 'IP camera price UAE',
    ],
    h1: 'CCTV Camera Installation Price in Dubai',
    intro:
      'Most people want one number. The honest answer is a range, because cable runs, camera type and SIRA requirements change the price. Below are the typical ranges we work to, and after a free survey you get a fixed, itemised quote with no surprises on the day.',
    serviceName: 'CCTV Installation Dubai',
    features: [
      { icon: 'camera', title: 'Camera type', desc: '2MP for general coverage, 4–5MP for faces and plates, 4K for large areas, PTZ and ANPR for car parks and gates.' },
      { icon: 'disk', title: 'Recorder & storage', desc: 'NVR size and hard drive capacity are set by camera count and the retention you need: 31 days for SIRA premises.' },
      { icon: 'settings', title: 'Cabling', desc: 'Concealed cabling in a finished building costs more than exposed or new-build runs, and is often 30–40% of the job.' },
      { icon: 'shield', title: 'SIRA approval', desc: 'Businesses and buildings covered by SIRA need approval for the system, which adds a cost scaled to system size.' },
      { icon: 'phone', title: 'Remote viewing', desc: 'App setup on your phones is included, so you can view live and recorded footage from anywhere.' },
      { icon: 'check', title: 'Fixed, itemised quote', desc: 'Every camera, cable run and recorder is listed with its price, so you can compare quotes like for like.' },
    ],
    priceTable: {
      heading: 'Typical CCTV & security camera prices by property',
      intro: 'Supply and installation ranges for a complete system: cameras, recorder, hard drive, cabling, setup and app configuration.',
      columns: ['Property', 'Cameras', 'Typical price (AED)'],
      rows: [
        ['Studio / 1BR apartment', '2–3', '1,500 – 3,000'],
        ['2–3BR villa / townhouse', '4–8', '3,500 – 8,000'],
        ['Large villa (5+ BR)', '8–16', '8,000 – 20,000'],
        ['Small office / retail shop', '4–8', '4,000 – 10,000'],
        ['Commercial building / warehouse', '16–32+', '20,000 – 50,000+'],
      ],
      note: 'Ranges are a guide. Your price is fixed in writing after the free site survey, and SIRA fees where applicable are shown as a separate line.',
    },
    covered: [
      { title: 'What a 4-camera system costs', desc: 'For a typical villa, four cameras with a 4-channel NVR, drive, cabling and app setup usually falls in the AED 3,500 – 8,000 range, depending on camera type and how far the cables run.' },
      { title: 'Per-camera rule of thumb', desc: 'Budget roughly AED 600 – 1,500 per camera all-in. Camera hardware alone runs about AED 200 – 400 for 2MP, 350 – 600 for 4–5MP and 600 – 1,200 for 4K.' },
      { title: 'Recorder sizes', desc: 'A 4-channel NVR with drive is about AED 800 – 1,500, 8-channel AED 1,200 – 2,500, and 16-channel AED 2,000 – 4,000.' },
      { title: 'Where cheap quotes cut corners', desc: 'Non-surveillance hard drives, unbranded cable, no SIRA paperwork, or a camera count that leaves blind spots. Itemised quotes make this visible.' },
    ],
    faqs: [
      { q: 'How much does it cost to install 4 CCTV cameras in Dubai?', a: 'A complete 4-camera system with recorder, drive, cabling and app setup typically costs AED 3,500 – 8,000 for a villa, and less in a small apartment. Camera resolution and concealed cabling are the biggest variables.' },
      { q: 'Why do CCTV quotes in Dubai vary so much?', a: 'Different camera grades, recorder sizes, cable quality and whether SIRA requirements are included. Ask for an itemised quote and compare line by line, not just the total.' },
      { q: 'Is the site survey free?', a: 'Yes. We survey the property, agree camera positions with you, then send a fixed, itemised quote.' },
      { q: 'Do I pay SIRA fees for a home system?', a: 'Private homes are usually not subject to the same SIRA approval process as commercial and regulated premises. Where SIRA applies, the fee is shown as a separate line in your quote.' },
      { q: 'Is installation included in these prices?', a: 'Yes. The ranges above cover supply, installation, configuration and app setup for a complete working system.' },
      { q: 'What is the price of a CCTV or security camera in the UAE?', a: 'For the camera alone, expect about AED 200 – 400 for a 2MP camera, AED 350 – 600 for 4–5MP and AED 600 – 1,200 for 4K. Installed, with cabling, recorder share and setup, budget roughly AED 600 – 1,500 per camera.' },
      { q: 'How much does an IP camera cost in Dubai?', a: 'Most cameras we install are IP cameras, so the ranges above apply: about AED 200 – 400 for 2MP up to AED 600 – 1,200 for 4K, before installation. PTZ IP cameras for car parks run AED 1,500 – 4,000.' },
    ],
    relatedBlog: { href: '/blog/cctv-installation-cost-dubai-2025', label: 'Read the full CCTV installation cost breakdown' },
    related: [
      { href: '/services/cctv-installation-dubai', label: 'CCTV installation Dubai' },
      { href: '/home-cctv-dubai', label: 'Home & villa CCTV' },
      { href: '/commercial-cctv-dubai', label: 'Commercial CCTV' },
      { href: '/wifi-camera-installation-dubai', label: 'WiFi camera installation' },
    ],
    ctaTitle: 'Get a fixed price for your property',
    ctaSubtitle: 'Free site survey, then an itemised quote you can compare line by line.',
    formTitle: 'Get my CCTV price',
  },

  // ─────────────────────────────────────────────────────────────── 13
  // Keyword gap (Dec 2026): "wifi camera dubai", "wireless cctv camera price in dubai",
  // "wifi camera installation dubai", 4G / solar cameras.
  {
    slug: 'wifi-camera-installation-dubai',
    title: 'WiFi Camera Installation Dubai – Wireless CCTV',
    description:
      'WiFi and wireless CCTV camera installation in Dubai for apartments, villas and sites with no cabling. EZVIZ, Imou and Tapo, plus 4G and solar cameras.',
    keywords: [
      'WiFi camera installation Dubai', 'wireless CCTV Dubai', 'WiFi CCTV camera Dubai',
      'wireless CCTV camera price Dubai', 'EZVIZ camera Dubai', '4G camera Dubai',
      'solar CCTV camera Dubai', 'home WiFi camera Dubai',
    ],
    h1: 'WiFi Camera Installation in Dubai',
    intro:
      'WiFi cameras suit rented apartments, quick villa add-ons and places where running cable is not practical. Most problems with them (dropped connections, missed clips, blurry night images) come from poor placement and a weak network, not the camera. We install them so they actually stay online.',
    serviceName: 'WiFi Camera Installation Dubai',
    features: [
      { icon: 'wifi', title: 'Signal checked first', desc: 'We test WiFi strength at each camera position and add an access point or mesh node where the signal is too weak.' },
      { icon: 'phone', title: 'Set up on your phone', desc: 'The brand app installed on every family phone, with live view, playback and sharing set up before we leave.' },
      { icon: 'disk', title: 'SD card, NVR or cloud', desc: 'Local SD recording, a small NVR for several cameras, or the brand cloud plan, chosen for how much footage you want to keep.' },
      { icon: 'cloud', title: '4G cameras', desc: 'For sites, farms and construction areas without internet: a SIM-based camera with alerts to your phone.' },
      { icon: 'bell', title: 'Smart alerts', desc: 'Person detection and activity zones set so you get alerts for people at the door, not every passing car.' },
      { icon: 'lock', title: 'Secured accounts', desc: 'Strong passwords, two-factor login and firmware updates so the camera does not become a way into your network.' },
    ],
    covered: [
      { title: 'Brands we fit', desc: 'EZVIZ (by Hikvision), Imou (by Dahua) and TP-Link Tapo, or wired Hikvision and Dahua systems where WiFi is not reliable enough.' },
      { title: 'Rented apartments', desc: 'Minimal-drilling mounts and plug-in power, so the setup comes down cleanly when you move out.' },
      { title: 'Solar for no-power spots', desc: 'Solar-powered cameras for gates, boundaries and sites where there is no power socket nearby.' },
      { title: 'Honest about limits', desc: 'For large villas and businesses, wired IP cameras are more reliable and SIRA-friendly. We will say so if WiFi is the wrong choice.' },
    ],
    faqs: [
      { q: 'Do wireless CCTV cameras need WiFi?', a: 'Most do. "Wireless" usually means the video travels over WiFi while the camera still needs power. Battery and solar cameras remove the power cable, and 4G cameras use a SIM instead of WiFi.' },
      { q: 'Is it legal to install a home camera in Dubai?', a: 'Yes, for your own property. Point cameras only at areas you control: recording neighbours, shared corridors or public areas without consent can breach UAE privacy law. We position cameras with that in mind.' },
      { q: 'WiFi camera or wired CCTV: which is better?', a: 'WiFi suits one to four cameras in an apartment or small villa. Wired IP cameras are more reliable for larger homes and businesses, and are what SIRA-regulated premises normally require.' },
      { q: 'Why does my WiFi camera keep going offline?', a: 'Usually weak signal at the camera position, the router changing channel, or a 5 GHz network the camera cannot join. We check signal at each position and fix the network side.' },
      { q: 'How much does a WiFi camera installation cost?', a: 'It depends on the number of cameras, the brand and whether your network needs an extra access point. We confirm a fixed price after a quick survey, or a call with photos of the property.' },
    ],
    related: [
      { href: '/home-cctv-dubai', label: 'Home & villa CCTV' },
      { href: '/remote-cctv-monitoring-dubai', label: 'View your cameras on your phone' },
      { href: '/nanny-monitoring-camera-dubai', label: 'Nanny monitoring cameras' },
      { href: '/cctv-installation-price-dubai', label: 'CCTV installation prices' },
    ],
    ctaTitle: 'Want cameras without the cabling?',
    ctaSubtitle: 'Tell us the property and how many cameras, and we will say if WiFi is the right choice.',
    formTitle: 'Get a WiFi camera quote',
  },

  // ─────────────────────────────────────────────────────────────── 14
  // Keyword gap (Dec 2026): "biometric attendance system dubai", "time attendance dubai",
  // "fingerprint attendance dubai", "face recognition attendance system dubai",
  // "biometric access control dubai". /services/access-control-systems keeps the
  // broad "access control Dubai" term; this page owns the biometric/attendance intent.
  {
    slug: 'biometric-attendance-system-dubai',
    title: 'Biometric Attendance System Dubai',
    description:
      'Biometric time attendance and access control in Dubai. Face recognition and fingerprint terminals from ZKTeco, Suprema and Hikvision. Payroll-ready reports.',
    keywords: [
      'biometric attendance system Dubai', 'time attendance system Dubai', 'fingerprint attendance Dubai',
      'face recognition attendance system Dubai', 'biometric access control Dubai',
      'biometric attendance machine Dubai', 'cloud attendance system Dubai', 'ZKTeco Dubai',
    ],
    h1: 'Biometric Attendance & Access Control in Dubai',
    intro:
      'Paper timesheets and shared cards let staff clock in for each other. A biometric terminal records who actually arrived, when, and through which door, and hands HR a clean report at month end. We supply, install and set up face and fingerprint systems for offices, shops, warehouses and sites across Dubai.',
    serviceName: 'Biometric Attendance and Access Control Dubai',
    features: [
      { icon: 'eye', title: 'Face recognition terminals', desc: 'Touch-free clock-in that works with masks and in bright entrance light. No cards to lose, no fingers to scan.' },
      { icon: 'check', title: 'Fingerprint & card options', desc: 'Fingerprint readers with card or PIN fallback for staff whose fingerprints read poorly, common in manual and site work.' },
      { icon: 'clock', title: 'Time attendance reports', desc: 'Shifts, late arrivals, overtime and absences, exported to Excel or your payroll system.' },
      { icon: 'lock', title: 'Door access control', desc: 'The same terminal can unlock the door it sits on, with zones so staff only enter the areas they need.' },
      { icon: 'cloud', title: 'Multi-site & cloud', desc: 'Branches, shops or sites reporting into one dashboard, so HR sees every location without visiting it.' },
      { icon: 'video', title: 'Linked to CCTV', desc: 'Door events matched to camera footage, so a disputed clock-in or entry can be checked against video.' },
    ],
    priceTable: {
      heading: 'Biometric access control cost in Dubai',
      intro: 'Indicative supply-and-install ranges for door access, as published in our access control cost guide.',
      columns: ['Setup', 'Indicative cost (AED)'],
      rows: [
        ['Single door, card / PIN (all-in)', '1,500 – 3,500'],
        ['Single door, biometric / fingerprint', '2,500 – 5,000'],
        ['Biometric or face upgrade per door (hardware)', '+1,000 – 3,500'],
      ],
      note: 'Attendance-only terminals, software licences and multi-door systems are quoted after a short survey. AMC from AED 800 / year for a single-door system.',
    },
    covered: [
      { title: 'Brands we install', desc: 'ZKTeco, Suprema, Hikvision and HID Global, chosen by headcount, the number of doors and whether you need attendance, access or both.' },
      { title: 'Set up for your shifts', desc: 'We configure departments, shift patterns, weekends and holidays so the report matches how your business actually runs.' },
      { title: 'Staff enrolled on day one', desc: 'Faces or fingerprints enrolled for every employee during handover, and your HR admin trained to add and remove staff.' },
      { title: 'Data kept on your side', desc: 'Biometric templates stored on the device or your own server, with admin access limited to the people who need it.' },
    ],
    faqs: [
      { q: 'Face recognition or fingerprint: which is better for attendance?', a: 'Face recognition is faster, touch-free and works well for most offices. Fingerprint is cheaper per terminal but can struggle with staff in manual work. Many sites use face terminals with a card or PIN fallback.' },
      { q: 'Can the attendance system connect to our payroll?', a: 'Yes. Reports export to Excel or CSV, and most systems we install can feed common HR and payroll software. We confirm compatibility with your payroll before installation.' },
      { q: 'Can one terminal do attendance and open the door?', a: 'Yes. A terminal mounted at the entrance can record attendance and release the door lock at the same time, with access rules per employee.' },
      { q: 'We have several branches. Can we see all of them in one place?', a: 'Yes. Cloud or centralised software collects data from every branch, so attendance for all locations appears in one dashboard.' },
      { q: 'Do you maintain the system after installation?', a: 'Yes. Annual maintenance covers firmware updates, enrolment support and fault response. AMC starts from AED 800 a year for a single-door system.' },
    ],
    relatedBlog: { href: '/blog/access-control-system-cost-dubai-2026', label: 'Read the full access control cost guide for Dubai' },
    related: [
      { href: '/services/access-control-systems', label: 'Access control systems Dubai' },
      { href: '/office-cctv-installation-dubai', label: 'Office CCTV installation' },
      { href: '/services/intercom-systems', label: 'Video intercom systems' },
      { href: '/contact', label: 'Book a free survey' },
    ],
    ctaTitle: 'Stop buddy-punching and paper timesheets',
    ctaSubtitle: 'Free survey, then a fixed quote for terminals, doors and software.',
    formTitle: 'Get a biometric system quote',
  },

  // ─────────────────────────────────────────────────────────────── 15
  // Keyword gap (Dec 2026): "cctv installation sharjah", "cctv camera installation
  // company in sharjah", "security camera installation sharjah".
  // Sharjah is NOT under Dubai's SIRA. Mideatek holds a Sharjah Police certificate
  // (confirmed by the owner 2026-12-04), which is the relevant local approval.
  {
    slug: 'cctv-installation-sharjah',
    area: 'Sharjah',
    heroTag: 'SHARJAH POLICE CERTIFIED',
    badges: ['Sharjah Police certified', 'Free site survey', '10+ years in the UAE', '2-year warranty'],
    title: 'CCTV Installation Sharjah – Police Certified',
    description:
      'Sharjah Police certified CCTV installation for villas, apartments, shops, offices and warehouses in Sharjah. HD and 4K cameras, phone viewing. Free survey.',
    keywords: [
      'CCTV installation Sharjah', 'CCTV camera installation Sharjah', 'CCTV company Sharjah',
      'security camera installation Sharjah', 'CCTV camera Sharjah', 'CCTV installation companies in Sharjah',
      'CCTV maintenance Sharjah', 'Sharjah Police approved CCTV company',
    ],
    h1: 'Sharjah Police Certified CCTV Installation in Sharjah',
    intro:
      'We install and maintain CCTV across Sharjah as well as Dubai: villas in Al Rahmaniya and Al Tay, apartments in Al Nahda and Al Majaz, shops and offices in Al Taawun and Muwaileh, and warehouses in the industrial areas. We hold a Sharjah Police certificate, so commercial systems are designed to Sharjah requirements from the start, with a fixed quote after a free survey.',
    serviceName: 'CCTV Installation Sharjah',
    features: [
      { icon: 'camera', title: 'HD & 4K cameras', desc: 'Hikvision, Dahua and Uniview cameras chosen for each position: faces at the door, wide views of yards, plates at the gate.' },
      { icon: 'disk', title: 'Recording sized to your needs', desc: 'NVR and surveillance-grade drives sized for the number of days you need to keep, verified at handover.' },
      { icon: 'phone', title: 'View on your phone', desc: 'Live and recorded footage on every family or manager phone, set up before we leave.' },
      { icon: 'store', title: 'Shops & offices', desc: 'Till, entrance and stock-room coverage, installed outside trading hours.' },
      { icon: 'warehouse', title: 'Warehouses & industrial', desc: 'Long-range and low-light cameras for yards, loading bays and racking aisles.' },
      { icon: 'wrench', title: 'Maintenance & repair', desc: 'Service visits and fault repair for systems in Sharjah, including ones another company installed.' },
    ],
    covered: [
      { title: 'Sharjah Police certified', desc: 'Commercial CCTV in Sharjah follows Sharjah Police requirements, not Dubai SIRA rules. We are Sharjah Police certified and design camera positions, recording and retention to meet them.' },
      { title: 'Homes and villas', desc: 'Gate, driveway, entrances and garden coverage, positioned to cover your property only, not neighbours or the street.' },
      { title: 'One contractor for both emirates', desc: 'Businesses with branches in Dubai and Sharjah can use one installer, one equipment standard and one maintenance contract.' },
      { title: 'Fixed, itemised quote', desc: 'Every camera, cable run and recorder listed with its price after a free site survey.' },
    ],
    faqs: [
      { q: 'Do you install CCTV in Sharjah or only in Dubai?', a: 'Both. We install and maintain CCTV in Sharjah for homes, shops, offices and warehouses, with the same engineers and equipment we use in Dubai.' },
      { q: 'Are you approved to install CCTV in Sharjah?', a: 'Yes. We hold a Sharjah Police certificate. SIRA regulates security systems in Dubai, while commercial CCTV in Sharjah follows Sharjah Police requirements, and we are certified for both.' },
      { q: 'How much does CCTV installation cost in Sharjah?', a: 'Pricing is in line with Dubai: a small apartment system typically starts around AED 1,500, and a 4–8 camera villa system is usually AED 3,500 – 8,000. You get a fixed quote after the survey.' },
      { q: 'Can I view my Sharjah cameras from Dubai or abroad?', a: 'Yes. We set up the mobile app so you can watch live and recorded footage from anywhere with an internet connection.' },
      { q: 'Do you repair CCTV systems in Sharjah that someone else installed?', a: 'Yes. We service and repair all common brands in Sharjah, whoever installed them.' },
    ],
    relatedBlog: { href: '/blog/sharjah-police-cctv-guidelines', label: 'Read the Sharjah Police CCTV guidelines' },
    related: [
      { href: '/cctv-installation-price-dubai', label: 'CCTV installation prices' },
      { href: '/cctv-repair-dubai', label: 'CCTV repair' },
      { href: '/cctv-maintenance-dubai', label: 'CCTV maintenance & AMC' },
      { href: '/wifi-camera-installation-dubai', label: 'WiFi camera installation' },
    ],
    ctaTitle: 'CCTV for your Sharjah property',
    ctaSubtitle: 'Free site survey in Sharjah, then a fixed, itemised quote.',
    formTitle: 'Get a Sharjah CCTV quote',
  },

  // ─────────────────────────────────────────────────────────────── 16
  // Owner confirmed 2026-12-05 that Mideatek installs burglar / intruder alarms
  // (GBP keeps the "Burglar alarm shop" category). Targets "burglar alarm Dubai",
  // "intruder alarm system Dubai", "home alarm system Dubai". No alarm prices have
  // been published on this site, so there is deliberately no priceTable, and no
  // brand list or monitoring-centre claim until the owner confirms them.
  {
    slug: 'burglar-alarm-system-dubai',
    title: 'Burglar Alarm System Dubai – Intruder Alarms',
    description:
      'Burglar and intruder alarm installation in Dubai and Sharjah for villas, apartments, shops and offices. Sensors, sirens, app alerts, CCTV-linked. Free survey.',
    keywords: [
      'burglar alarm Dubai', 'burglar alarm system Dubai', 'intruder alarm system Dubai',
      'home alarm system Dubai', 'security alarm system Dubai', 'villa alarm system Dubai',
      'shop alarm system Dubai', 'wireless alarm system Dubai', 'intruder alarm Sharjah',
    ],
    h1: 'Burglar & Intruder Alarm Systems in Dubai',
    intro:
      'Cameras record a break-in; an alarm stops it. A properly zoned intruder alarm sounds the moment a door, window or room is breached, scares the intruder off and sends an alert to your phone. We design, install and maintain burglar alarm systems for villas, apartments, shops, offices and warehouses across Dubai and Sharjah, and link them to your CCTV so every alarm can be checked on video.',
    serviceName: 'Burglar and Intruder Alarm Installation Dubai',
    features: [
      { icon: 'eye', title: 'Motion sensors', desc: 'Indoor PIR and dual-technology detectors placed to cover entry routes, with pet-tolerant options for homes with cats or dogs.' },
      { icon: 'lock', title: 'Door & window contacts', desc: 'Magnetic contacts on doors, sliding doors and windows, so the system triggers before an intruder is inside.' },
      { icon: 'bell', title: 'Sirens', desc: 'Indoor and outdoor sirens loud enough to make an intruder leave and warn neighbours or the building guard.' },
      { icon: 'phone', title: 'App alerts & remote arming', desc: 'Arm, disarm and get alarm notifications on your phone, with separate user codes for family or staff.' },
      { icon: 'video', title: 'Linked to CCTV', desc: 'Alarm events tied to camera footage, so you can see on your phone what set the alarm off before you react.' },
      { icon: 'wifi', title: 'Wired or wireless', desc: 'Wired systems for new fit-outs, wireless systems for finished villas and apartments where you do not want new cabling.' },
    ],
    covered: [
      { title: 'Zoned for how you live or work', desc: 'Perimeter-only arming at night for homes, full arming when you travel, and separate zones for stock rooms, offices or the majlis.' },
      { title: 'Homes, shops and offices', desc: 'Villas and apartments, retail units, offices and warehouses, each designed around their own entry points and opening hours.' },
      { title: 'One contractor for alarm and CCTV', desc: 'We are a SIRA approved security systems contractor in Dubai and Sharjah Police certified, so alarm, cameras and access control come from one team and one maintenance contract.' },
      { title: 'Tested at handover', desc: 'Every sensor, contact and siren walk-tested in front of you, phones set up for alerts, and users trained on arming and codes.' },
    ],
    faqs: [
      { q: 'Do I need a burglar alarm if I already have CCTV?', a: 'CCTV records what happened; an alarm reacts while it is happening. The alarm sounds and alerts your phone the moment someone gets in, and the linked cameras let you see straight away whether it is a real break-in.' },
      { q: 'Wired or wireless alarm: which is better?', a: 'Wired alarms are ideal when walls are open during a fit-out. Wireless alarms install in a day in a finished villa or apartment with no chasing of walls. Both can send alerts to your phone.' },
      { q: 'Will pets set the alarm off?', a: 'Not if the system is designed for them. We use pet-tolerant motion sensors and place them so cats and dogs do not trigger the alarm while the perimeter stays armed.' },
      { q: 'Can I arm and disarm the alarm from my phone?', a: 'Yes. Most systems we install can be armed, disarmed and checked from a mobile app, and send a notification as soon as a zone is triggered.' },
      { q: 'Do you install intruder alarms for shops and offices?', a: 'Yes. We install alarms for shops, offices and warehouses in Dubai and Sharjah, zoned around entrances, stock rooms and cash areas, and linked to the CCTV system.' },
      { q: 'How much does a burglar alarm cost in Dubai?', a: 'It depends on the number of doors, windows and rooms to protect and whether the system is wired or wireless. After a free site survey you get a fixed, itemised quote.' },
    ],
    related: [
      { href: '/services/cctv-installation-dubai', label: 'CCTV installation Dubai' },
      { href: '/services/access-control-systems', label: 'Access control systems' },
      { href: '/services/smart-home-automation', label: 'Smart home automation' },
      { href: '/cctv-maintenance-dubai', label: 'Security system maintenance & AMC' },
    ],
    ctaTitle: 'Stop a break-in before it happens',
    ctaSubtitle: 'Free site survey, then a fixed quote for sensors, sirens and app alerts.',
    formTitle: 'Get a burglar alarm quote',
  },
  // ─────────────────────────────────────────────────────────────── 17
  // Owner (2026-12-11): CCTV installed on 10 Dec 2026 at a Ford stand in Liwa
  // (Al Dhafra, Abu Dhabi), at the Liwa International Festival, and asked for a page saying we install in Liwa.
  // Scope from the job's quotation/invoice: 5 Hikvision 4MP dome cameras with
  // built-in mic, 8-channel Hikvision NVR, 4 TB surveillance drive, 600x400
  // network cabinet with PDU, Cat-6 cabling, termination and patch panel.
  // Photos are the owner's originals. Client company is not named on purpose.
  // No Abu Dhabi regulator claims and no prices until the owner confirms them.
  {
    slug: 'cctv-installation-liwa',
    area: 'Liwa, Abu Dhabi',
    heroTag: 'NOW INSTALLING IN LIWA',
    badges: ['Recent project in Liwa', 'Hikvision Technology Partner', 'In the UAE since 2014', 'Fixed, itemised quote'],
    title: 'CCTV Installation in Liwa, Abu Dhabi',
    description:
      'CCTV installation in Liwa and Al Dhafra, including the Liwa International Festival at Tal Moreeb. Event stands, farms, villas and shops. Hikvision IP.',
    keywords: [
      'CCTV installation Liwa', 'CCTV Liwa', 'security camera installation Liwa', 'CCTV company Liwa',
      'CCTV installation Al Dhafra', 'CCTV Madinat Zayed', 'farm CCTV Abu Dhabi', 'event CCTV installation UAE', 'Liwa International Festival CCTV',
    ],
    h1: 'CCTV Installation in Liwa, Abu Dhabi',
    intro:
      'Our team travels to Liwa and the wider Al Dhafra region to install CCTV. In December 2026 we installed a five-camera Hikvision IP system at the Ford stand of the Liwa International Festival at Tal Moreeb (Moreeb Dune): cabling, cameras, recorder and network cabinet, all done overnight before the festival opened and handed over with live view working on site and on the phone. The same team can cover your farm, villa, shop, camp or event stand.',
    serviceName: 'CCTV Installation Liwa',
    features: [
      { icon: 'camera', title: '4MP Hikvision IP cameras', desc: 'Dome cameras with night vision and a built-in microphone, positioned to cover entrances, displays and walkways.' },
      { icon: 'disk', title: 'NVR recording', desc: 'Hikvision network video recorder with a surveillance-grade hard drive, sized for the number of cameras and days you need.' },
      { icon: 'settings', title: 'Neat network cabinet', desc: 'Wall-mounted cabinet with PDU, patch panel and terminated Cat-6 runs, so the system is tidy and easy to service.' },
      { icon: 'phone', title: 'View on your phone', desc: 'Live and recorded footage on your phone from Liwa, Abu Dhabi, Dubai or abroad, set up before we leave.' },
      { icon: 'moon', title: 'Night work when needed', desc: 'For stands and venues that are busy by day, we install and test after hours so you open on time.' },
      { icon: 'truck', title: 'Temporary and permanent sites', desc: 'Event stands and camps for the season, or permanent systems for farms, villas and shops.' },
    ],
    gallery: {
      heading: 'Our CCTV installation at the Ford stand, Liwa International Festival',
      intro: 'Photos from the Liwa International Festival, December 2026: five 4MP Hikvision dome cameras, an 8-channel NVR with a 4 TB drive, and a wall cabinet with full Cat-6 cabling.',
      photos: [
        { src: '/images/projects/liwa/liwa-ford-stand-camera-installation.jpg', alt: 'Technician installing a CCTV dome camera above the Ford display wall in Liwa' },
        { src: '/images/projects/liwa/liwa-technicians-installing-camera.jpg', alt: 'Two technicians mounting a CCTV camera at the Ford stand in Liwa' },
        { src: '/images/projects/liwa/liwa-nvr-network-cabinet.jpg', alt: 'Engineer wiring the NVR network cabinet for the Liwa CCTV system' },
        { src: '/images/projects/liwa/liwa-night-installation.jpg', alt: 'Night-time CCTV camera installation at the Ford stand in Liwa' },
        { src: '/images/projects/liwa/liwa-ceiling-dome-cameras-night.jpg', alt: 'Ceiling-mounted dome cameras covering the Ford stand in Liwa at night' },
        { src: '/images/projects/liwa/liwa-ford-stand-cctv-coverage.jpg', alt: 'Finished CCTV coverage across the Ford stand in Liwa' },
        { src: '/images/projects/liwa/liwa-ford-stand-dome-camera.jpg', alt: 'Dome camera installed above the Ford Premier Motors wall in Liwa' },
        { src: '/images/projects/liwa/liwa-cctv-monitor-live-view.jpg', alt: 'Monitor showing live view from the Liwa CCTV cameras at handover' },
      ],
    },
    covered: [
      { title: 'We come to Liwa', desc: 'Survey, installation and handover in Liwa and the Al Dhafra region, with all equipment brought from our Dubai office.' },
      { title: 'Built for the desert', desc: 'Cameras, housings and cable routes chosen for heat, dust and long distances between buildings.' },
      { title: 'Event stands and seasonal sites', desc: 'Fast installs for stands, pavilions and camps, with clean cabling that suits a public display area.' },
      { title: 'Fixed, itemised quote', desc: 'Every camera, cable run, recorder and cabinet listed with its price before work starts.' },
    ],
    faqs: [
      { q: 'Do you install CCTV in Liwa?', a: 'Yes. We installed a five-camera Hikvision IP system at the Ford stand at the Liwa International Festival in December 2026, and we take CCTV jobs across Liwa and the Al Dhafra region.' },
      { q: 'Can you install CCTV for an event stand or exhibition?', a: 'Yes. For the Ford stand at the Liwa International Festival we ran Cat-6 cabling, mounted five dome cameras, set up an 8-channel recorder in a wall cabinet and handed over with live view working, working overnight so the stand was not disturbed.' },
      { q: 'Can I watch my Liwa cameras from Dubai or abroad?', a: 'Yes. We set up the Hikvision mobile app so you can view live and recorded footage from anywhere with an internet connection.' },
      { q: 'Do you cover farms and villas in Liwa?', a: 'Yes. We install CCTV for farms, villas, shops and camps in Liwa. Long distances between buildings are planned for with the right cabling or wireless links.' },
      { q: 'How much does CCTV installation cost in Liwa?', a: 'It depends on the number of cameras, distances and recording days. Tell us about the site and you get a fixed, itemised quote.' },
    ],
    relatedBlog: { href: '/blog/liwa-international-festival-cctv-event-stands', label: 'Read about our Liwa festival install and the 2027 checklist' },
    related: [
      { href: '/projects', label: 'More of our projects' },
      { href: '/hikvision-cctv-dubai', label: 'Hikvision CCTV' },
      { href: '/cctv-installation-price-dubai', label: 'CCTV installation prices' },
      { href: '/cctv-maintenance-dubai', label: 'CCTV maintenance & AMC' },
    ],
    ctaTitle: 'CCTV for your site in Liwa',
    ctaSubtitle: 'Tell us about your stand, farm, villa or shop and get a fixed, itemised quote.',
    formTitle: 'Get a Liwa CCTV quote',
  },
]

export const getLandingPage = (slug: string) => LANDING_PAGES.find((p) => p.slug === slug)
