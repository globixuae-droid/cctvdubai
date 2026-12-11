import type { BlogPost } from './blog'

// Event / festival posts written from our own jobs. Facts about each job come from
// its quotation, invoice and the owner's photos; festival dates come from published
// listings (checked 2026-12-11). Client company is not named.

const P = '/images/projects/liwa/'
const fig = (file: string, alt: string, caption: string) =>
  `<figure><img src="${P}${file}" alt="${alt}" width="1600" height="720" loading="lazy" decoding="async" /><figcaption>${caption}</figcaption></figure>`

type Faq = { q: string; a: string }
const faqHtml = (faqs: Faq[]) =>
  `<h2>Common questions</h2>\n${faqs.map(({ q, a }) => `<h3>${q}</h3>\n<p>${a}</p>`).join('\n')}`

const liwaFaqs: Faq[] = [
  {
    q: 'Do you install CCTV at the Liwa International Festival?',
    a: 'Yes. For the 2026–27 festival we installed a five-camera Hikvision IP system at the Ford stand at Tal Moreeb, Liwa, the night before the festival opened. We take stand, pavilion and camp jobs across Liwa and the Al Dhafra region.',
  },
  {
    q: 'When should I book CCTV for the 2027 Liwa festival?',
    a: 'As soon as your stand layout is fixed, and at least two to three weeks before build-up starts. Stands are built and handed over in the last few days before opening, so a booked installation slot and equipment ordered in advance avoid a rushed or missed install.',
  },
  {
    q: 'Can I watch the stand cameras from Dubai or Abu Dhabi?',
    a: 'Yes, if the stand has an internet connection. We set up the Hikvision app on your phones so you can check the stand live and play back recordings from anywhere.',
  },
  {
    q: 'What else can you install on a festival stand?',
    a: 'Besides CCTV we run structured Cat-6 and fibre cabling, network cabinets, access control, intercom and background music, so one team can handle the low-current systems on your stand.',
  },
  {
    q: 'How much does CCTV for an event stand cost?',
    a: 'It depends on the number of cameras, cable distances, recording days and whether you need remote viewing. Send us your stand drawing and we return a fixed, itemised quote.',
  },
]

export const eventPosts: BlogPost[] = [
  {
    slug: 'liwa-international-festival-cctv-event-stands',
    title: 'CCTV at the Liwa International Festival 2026: Our Ford Stand Install, and How to Plan for 2027',
    excerpt:
      'Photos and details from our CCTV installation at the Ford stand at the Liwa International Festival, Tal Moreeb, and a practical checklist for exhibitors planning security cameras for the 2027 festival.',
    category: 'CCTV',
    date: '2026-12-11',
    readTime: '5 min read',
    keywords: [
      'Liwa International Festival CCTV', 'Liwa festival 2026', 'Liwa festival 2027', 'event CCTV installation UAE',
      'exhibition stand CCTV', 'CCTV installation Liwa', 'Tal Moreeb', 'Al Dhafra CCTV',
    ],
    author: { name: 'Syed Hammad Rehman', role: 'Founder & CEO, Mideatek' },
    faqs: liwaFaqs,
    content: `
<p><strong>Short answer:</strong> we installed a complete five-camera Hikvision IP CCTV system at the <strong>Ford stand at the Liwa International Festival</strong> at Tal Moreeb (Moreeb Dune), Liwa, working overnight on 10 December 2026 so the stand opened with live view running. If you are exhibiting at the 2027 festival, book your <a href="/cctv-installation-liwa">CCTV installation in Liwa</a> as soon as your stand layout is fixed.</p>

${fig('liwa-ford-stand-camera-installation.jpg', 'Technician installing a CCTV dome camera above the Ford display wall at the Liwa International Festival', 'Mounting a 4MP dome camera above the Ford display wall.')}

<h2>About the Liwa International Festival</h2>
<p>The Liwa International Festival is held every winter at Tal Moreeb, one of the tallest dunes in the UAE, in Liwa in the Al Dhafra region of Abu Dhabi. Published listings give the 2026–27 edition as running from <strong>11 December 2026 to 2 January 2027</strong>, with motorsport, dune events, entertainment and brand stands. Dates for the 2027–28 edition will be announced by the organisers; check the <a href="https://liwainternationalfestival.ae/en" rel="noopener" target="_blank">official festival website</a>.</p>
<p>For exhibitors, that means a stand full of vehicles, screens and display stock in an open desert site, busy for three weeks and often left overnight. Cameras protect the stand, record what happens around high-value displays and let managers check in from Dubai or Abu Dhabi.</p>

<h2>What we installed at the Ford stand</h2>
<ul>
  <li><strong>Five 4MP Hikvision dome cameras</strong> (DS-2CD1143G2-LIU) with night vision and a built-in microphone, covering the display walls, vehicles and walkways.</li>
  <li><strong>An 8-channel Hikvision NVR</strong> with a <strong>4 TB surveillance hard drive</strong> for continuous recording.</li>
  <li><strong>A 600×400 wall-mounted network cabinet with PDU</strong>, patch panel and keystones, so the system is tidy and easy to service.</li>
  <li><strong>Cat-6 cabling</strong> pulled, terminated and tested to every camera.</li>
  <li><strong>Live view</strong> on a monitor on site and on the stand team's phones at handover.</li>
</ul>

${fig('liwa-technicians-installing-camera.jpg', 'Two technicians mounting a CCTV camera at the Ford stand, Liwa International Festival', 'Two-man team fixing a camera beside the vehicle display banner.')}
${fig('liwa-nvr-network-cabinet.jpg', 'Engineer wiring the NVR network cabinet for the Liwa festival CCTV system', 'Terminating the Cat-6 runs in the network cabinet.')}

<h2>Working overnight before opening</h2>
<p>Festival stands are finished in the last days before the gates open, so the installation window is short. Our team travelled from Dubai, installed and tested through the night, and handed over a working system before opening day. Night work also keeps ladders and cabling out of the way of the stand builders and the client's own team.</p>

${fig('liwa-night-installation.jpg', 'Night-time CCTV installation at the Ford stand in Liwa', 'Installing at night, after the stand builders had finished for the day.')}
${fig('liwa-ceiling-dome-cameras-night.jpg', 'Ceiling-mounted dome cameras covering the Ford stand at night', 'Dome cameras on the canopy, covering the stand after dark.')}

<h2>Checklist: planning CCTV for your stand at the 2027 festival</h2>
<ol>
  <li><strong>Book early.</strong> Send your stand drawing as soon as it is fixed, ideally two to three weeks before build-up, so equipment is ready and an installation slot is reserved.</li>
  <li><strong>Mark what matters.</strong> Vehicles, display products, screens, entrances, the stock or back-of-house room and any cash point.</li>
  <li><strong>Plan power.</strong> A protected socket for the recorder cabinet that stays on overnight, agreed with your stand builder.</li>
  <li><strong>Plan internet for remote viewing.</strong> A 4G/5G router or the venue connection lets you watch from Dubai or Abu Dhabi. Without it, the system still records on site.</li>
  <li><strong>Hide the cables.</strong> Agree routes with the stand builder before panels are closed, so cabling runs inside the structure, not across the floor.</li>
  <li><strong>Think about heat and dust.</strong> Keep the recorder in a ventilated cabinet out of direct sun, and use cameras rated for outdoor use where they face the open site.</li>
  <li><strong>Decide how long to keep footage.</strong> Tell us how many days you need to keep, and we size the hard drive for the full festival plus a margin.</li>
  <li><strong>Plan after the festival.</strong> Decide whether the cameras and recorder go back to your Dubai office, to your next event, or to a permanent site.</li>
</ol>

${fig('liwa-cctv-monitor-live-view.jpg', 'Monitor showing live view from the Liwa festival CCTV cameras at handover', 'Handover: all cameras live on the monitor and on the team’s phones.')}

<h2>Our services for festival and event stands</h2>
<ul>
  <li><a href="/services/cctv-installation-dubai">CCTV installation</a>: Hikvision and Dahua IP cameras, NVR recording and phone viewing.</li>
  <li><a href="/services/structured-cabling-uae">Structured cabling</a>: Cat-6 and fibre runs, network cabinets and patch panels.</li>
  <li><a href="/services/access-control-systems">Access control</a> and <a href="/services/intercom-systems">intercom</a> for back-of-house rooms and staff areas.</li>
  <li><a href="/services/audio-visual-systems">Audio visual</a>: background music and display screens for the stand.</li>
  <li><a href="/cctv-maintenance-dubai">Maintenance</a> visits during the event if anything needs adjusting.</li>
</ul>
<p>We are a SIRA approved, Sharjah Police certified installer based in Dubai, and a Hikvision Technology Partner, working across the UAE since 2014. See all our <a href="/projects">projects</a>.</p>

${faqHtml(liwaFaqs)}

<h2>Exhibiting at the Liwa festival in 2027?</h2>
<p>Send us your stand drawing for a fixed, itemised quote. Call or WhatsApp <a href="tel:+971545566456">+971 54 556 6456</a>, or <a href="/cctv-installation-liwa">request a Liwa quote</a>.</p>
    `,
  },
]
