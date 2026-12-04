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
  related: RelatedLink[]
  ctaTitle: string
  ctaSubtitle: string
  formTitle: string
}

export const LANDING_PAGES: LandingPage[] = [
  // ─────────────────────────────────────────────────────────────── 1
  {
    slug: 'nanny-monitoring-camera-dubai',
    title: 'Nanny Monitoring Camera Dubai | Nanny Cam Installation | SIRA Approved',
    description:
      'Nanny monitoring camera installation in Dubai. Watch your nanny and children live on your phone, with clear audio and night vision. Legally compliant, openly installed. Free survey — +971 54 556 6456.',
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
    title: 'Baby Monitoring Camera Dubai | Nursery Cameras with Night Vision',
    description:
      'Baby monitoring camera installation in Dubai. Watch the nursery live on your phone with night vision and two-way audio. Professional install, no Wi-Fi drop-outs. Free survey — +971 54 556 6456.',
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
    title: 'Kids Monitoring Camera Dubai | Child Safety Cameras for Homes',
    description:
      'Kids monitoring camera installation in Dubai. Watch your children live on your phone — playroom, garden, pool area and front door. SIRA-approved installers. Free survey — +971 54 556 6456.',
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
    title: 'Remote CCTV Monitoring Dubai | View Your Cameras on Your Phone',
    description:
      'Remote CCTV monitoring and mobile viewing setup in Dubai. Watch your home or business live from anywhere, on any phone. App setup, remote access repair, multi-site view. +971 54 556 6456.',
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
    title: 'CCTV Maintenance & Repair Dubai | AMC Contracts | Same-Day Callout',
    description:
      'CCTV maintenance and repair in Dubai. Camera not recording, app not working, hard drive full? Same-day callout, annual maintenance contracts, all brands serviced. +971 54 556 6456.',
    keywords: [
      'CCTV maintenance Dubai', 'CCTV repair Dubai', 'CCTV AMC Dubai',
      'CCTV service Dubai', 'CCTV not recording Dubai', 'CCTV technician Dubai',
      'camera repair Dubai', 'annual maintenance contract CCTV Dubai',
    ],
    h1: 'CCTV Maintenance & Repair in Dubai',
    intro:
      'Most CCTV systems fail quietly. The hard drive fills, a camera fogs over, the app stops connecting — and nobody notices until footage is needed and it is not there. We service and repair CCTV systems across Dubai, whoever installed them, on same-day callout or an annual maintenance contract that catches these faults before they matter.',
    serviceName: 'CCTV Maintenance and Repair Dubai',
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
    related: [
      { href: '/remote-cctv-monitoring-dubai', label: 'Remote viewing setup & repair' },
      { href: '/services/cctv-installation-dubai', label: 'CCTV installation Dubai' },
      { href: '/commercial-cctv-dubai', label: 'Commercial CCTV Dubai' },
      { href: '/contact', label: 'Book a technician' },
    ],
    ctaTitle: 'CCTV not working properly?',
    ctaSubtitle: 'Same-day callout across Dubai. All brands serviced, whoever installed them.',
    formTitle: 'Book a CCTV repair',
  },

  // ─────────────────────────────────────────────────────────────── 6
  {
    slug: 'office-cctv-installation-dubai',
    title: 'Office CCTV Installation Dubai | SIRA Approved Office Security Cameras',
    description:
      'Office CCTV installation in Dubai. SIRA-approved cameras for reception, server rooms, corridors and open-plan floors. Access control integration. Free site survey — +971 54 556 6456.',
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
      { icon: 'shield', title: 'SIRA-compliant by design', desc: 'Camera positions, resolution and 31-day retention specified to pass SIRA inspection, with drawings and submission handled for you.' },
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
      { q: 'Is CCTV mandatory for offices in Dubai?', a: 'Many commercial premises fall under SIRA requirements, and most landlords in Dubai towers require a compliant system as a condition of fit-out approval. We confirm what applies to your premises during the survey.' },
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
    title: 'Shop & Retail CCTV Dubai | Retail Security Cameras | SIRA Approved',
    description:
      'Shop and retail CCTV installation in Dubai. Till-area cameras, shrinkage reduction, POS overlay, SIRA-compliant. Protect stock and staff. Free survey — +971 54 556 6456.',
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
      { title: 'SIRA compliance for retail', desc: 'Retail premises in Dubai are SIRA-regulated. We specify to standard, submit drawings and handle approval as part of the job.' },
      { title: 'Mall fit-out rules', desc: 'Work permits, night-shift installation and mall management approvals handled for Dubai Mall, Mall of the Emirates, Deira City Centre and similar.' },
      { title: 'Deterrence where it counts', desc: 'Visible cameras and monitors at the entrance reduce opportunistic theft before it starts, not just record it afterwards.' },
      { title: 'Trading hours respected', desc: 'Installation scheduled overnight or before opening so you never close the shop for our cabling.' },
    ],
    faqs: [
      { q: 'Is CCTV mandatory for shops in Dubai?', a: 'Yes. Retail premises are SIRA-regulated and require a compliant CCTV system with a minimum retention period. Trade licence renewal and inspections can be affected if the system is non-compliant.' },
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
    title: 'Warehouse CCTV Installation Dubai | Logistics & Storage Security',
    description:
      'Warehouse CCTV installation in Dubai. Long-range cameras for loading bays, racking aisles and yards. ANPR, thermal and forklift safety options. Free survey — +971 54 556 6456.',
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
    title: 'Restaurant CCTV Installation Dubai | Cafe & Kitchen Security Cameras',
    description:
      'Restaurant and cafe CCTV installation in Dubai. Kitchen hygiene monitoring, till coverage, delivery handover and SIRA compliance. Fitted outside service hours — +971 54 556 6456.',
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
      { title: 'Food-safety evidence', desc: 'Footage supporting Dubai Municipality food-safety records, and a clear answer if a customer complaint escalates.' },
      { title: 'SIRA compliant', desc: 'F&B premises are SIRA-regulated. Specification, drawings and submission are handled as part of the installation.' },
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
    title: 'School & Nursery CCTV Dubai | KHDA & SIRA Compliant Safeguarding Cameras',
    description:
      'School and nursery CCTV installation in Dubai. SIRA and KHDA compliant safeguarding cameras for classrooms, corridors, gates and play areas. Free site survey — +971 54 556 6456.',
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
]

export const getLandingPage = (slug: string) => LANDING_PAGES.find((p) => p.slug === slug)
