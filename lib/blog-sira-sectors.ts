import type { BlogPost } from './blog'

// SIRA guides by business type. Every rule here comes from SIRA's Preventive Systems
// Manual (Administrative Resolution No. 13 of 2025); page numbers are noted per guide.
// Do not add rules from vendor blogs.

const MANUAL_URL =
  'https://dlp.dubai.gov.ae/Legislation%20Reference/2025/Administrative%20Resolution%20No.%20%2813%29%20of%202025%20Approving%20the%20Preventive.html'

const PHONE = '<a href="tel:+971545566456">+971 54 556 6456</a>'

type Faq = { q: string; a: string }

const table = (head: string[], rows: string[][]) => `
<table>
  <thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
  <tbody>
${rows.map((r) => `    <tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('\n')}
  </tbody>
</table>`

const views = (rows: string[][]) => table(['Area', 'View SIRA asks for'], rows)

// The page template outputs FAQ schema but not the text, so the text is added here.
const faqHtml = (faqs: Faq[]) =>
  `<h2>Common questions</h2>\n${faqs.map(({ q, a }) => `<h3>${q}</h3>\n<p>${a}</p>`).join('\n')}`

// Manual pages 24-25.
const viewMeaning = `
<h3>What the views mean</h3>
<p>Each view sets how large a person (1.6 m tall) must appear on the screen. A camera in the right place can still fail if the person looks too small.</p>
<ul>
  <li><strong>Identification:</strong> at least 120% of the screen, with the face clear enough to identify a stranger</li>
  <li><strong>Recognition:</strong> at least 50%</li>
  <li><strong>Observation:</strong> at least 25%</li>
  <li><strong>Detection:</strong> at least 10%</li>
  <li><strong>Monitoring:</strong> at least 5%, for a wide view of an area</li>
</ul>`

// Manual pages 8-14, 27 and 31.
const systemRules = `
<h2>Rules for the CCTV system itself</h2>
<ul>
  <li>Cameras and recordings of at least 1080p Full HD</li>
  <li>Recordings kept for at least 31 days, at 10 frames per second or more</li>
  <li>A UPS (battery backup) that runs the system for at least 30 minutes</li>
  <li>A separate network used only for security systems, and no wireless links without approval</li>
  <li>SIRA-approved CCTV warning signs at the main entrances and inside lifts</li>
  <li>A yearly maintenance contract with a SIRA-registered company, with at least four visits a year</li>
</ul>`

const scope = (chapter: string, pages: string) =>
  `<p><em>Source: <a href="${MANUAL_URL}" target="_blank" rel="noopener">SIRA Preventive Systems Manual</a> (Administrative Resolution No. 13 of 2025), ${chapter}, ${pages}. The manual applies to the establishments named in SIRA's bylaw, and SIRA can ask for more than the minimum. Confirm the requirements for your licensed activity before you buy equipment.</em></p>`

const pharmacyFaqs: Faq[] = [
  { q: 'Where does a pharmacy in Dubai need CCTV cameras?', a: 'SIRA\'s manual lists five areas: the entrances, the cashier and reception desks, the inside of the pharmacy, the entrance to medicine storage rooms, and the restricted medicine cabinet.' },
  { q: 'How long must a pharmacy keep CCTV recordings?', a: 'At least 31 days, at 10 frames per second or more. This is the general minimum in SIRA\'s manual.' },
  { q: 'Does a pharmacy inside a clinic or hospital follow the same list?', a: 'Not only this list. The healthcare chapter has its own camera and access control requirements for pharmacy areas. If a place has more than one activity, the stricter requirements apply to shared areas.' },
]

const clinicFaqs: Faq[] = [
  { q: 'Do clinics in Dubai need CCTV?', a: 'SIRA\'s manual has a chapter for healthcare facilities, covering a wide range of medical services. It lists camera areas, rooms that need access control, security guards and system health monitoring. Confirm with SIRA how it applies to your licensed activity and size.' },
  { q: 'Does SIRA ask for cameras in treatment or consultation rooms?', a: 'General consultation and treatment rooms are not in the healthcare camera list. The list covers places such as entrances, corridors, reception, waiting areas, and medicine storage.' },
  { q: 'Which clinic rooms need access control?', a: 'The list includes staff and doctor entrances, medicine and medical equipment stores, server rooms, patient file rooms, radiology imaging room entrances, staff meeting rooms, and electrical, air conditioning and mechanical rooms. Hospitals have more areas to cover.' },
]

const gymFaqs: Faq[] = [
  { q: 'Where does a gym in Dubai need CCTV cameras?', a: 'For sports and recreational halls and clubs, SIRA\'s manual lists entrances, internal areas, corridors, cashier and reception desks, sports areas and storage rooms. Drop-off areas, parking, car entrances and the outside of a standalone building are also listed.' },
  { q: 'Can a gym put cameras in changing rooms?', a: 'Changing rooms are not in SIRA\'s camera list for sports clubs, and people expect privacy there. Keep cameras out of changing rooms, showers and toilets, and check that no nearby camera can see inside when a door opens.' },
  { q: 'Does a gym need a CCTV maintenance contract?', a: 'Yes, if it is an establishment covered by SIRA\'s manual. The manual requires a yearly contract with a SIRA-registered company and at least four preventive visits a year.' },
]

const buildingFaqs: Faq[] = [
  { q: 'Where does a residential building in Dubai need CCTV cameras?', a: 'SIRA\'s manual lists entrances, reception desks, lift lobbies and stairs, inside the lifts, corridors, health club entrances, swimming pools, parking lanes and the outside of the building.' },
  { q: 'Does a residential building need a 24-hour security guard?', a: 'A guard or watchman around the clock is mandatory for buildings with 50 or more residential units. It is optional for buildings with fewer than 50 units.' },
  { q: 'Is access control mandatory in a residential building?', a: 'It is mandatory for buildings with fewer than 50 residential units and optional for buildings with 50 or more. The system must stop visitors entering until the resident gives permission.' },
  { q: 'Does the car park need number plate recognition?', a: 'If only residents use the parking, SIRA asks for cameras that show number plates clearly at the entrances and exits. If visitors use it, or units are used as holiday homes, a SIRA-approved automatic number plate recognition (ANPR) system is required.' },
]

const holidayFaqs: Faq[] = [
  { q: 'Do holiday homes in Dubai need a SIRA-approved smart lock?', a: 'SIRA\'s manual lists a SIRA-approved secure lock and the use of a SIRA-approved smart lock app for holiday homes. Ask for proof of approval for the exact model before you buy it.' },
  { q: 'Is CCTV required inside a holiday home?', a: 'The holiday homes chapter of SIRA\'s manual does not list cameras inside the unit. It lists a lock, a lock app and a safe. We advise against cameras inside guest areas.' },
  { q: 'Do holiday homes affect the rules for the building?', a: 'Yes. If units in a residential building are used as holiday homes, SIRA\'s manual requires an approved automatic number plate recognition (ANPR) system at the car park entrances and exits.' },
]

export const siraSectorPosts: BlogPost[] = [
  {
    // Manual page 122; locks on restricted medicine safes, page 15.
    slug: 'sira-cctv-requirements-pharmacies-dubai',
    title: 'SIRA CCTV Requirements for Pharmacies in Dubai',
    excerpt: 'The five areas where SIRA asks pharmacies for cameras, the view each one needs, and the rules for recording, backup power and maintenance.',
    category: 'SIRA Compliance',
    date: '2026-12-07',
    readTime: '3 min read',
    keywords: ['SIRA CCTV requirements pharmacy', 'pharmacy CCTV Dubai', 'CCTV for pharmacy Dubai', 'pharmacy security requirements Dubai'],
    faqs: pharmacyFaqs,
    content: `
<h2>What SIRA asks pharmacies for</h2>
<p><strong>SIRA's manual lists five camera areas for pharmacies, plus a SIRA-approved system health monitoring service, which checks that the CCTV is working.</strong></p>
${views([
  ['Entrances', 'Identification'],
  ['Cashier and reception desks', 'Recognition'],
  ['Inside the pharmacy', 'Detection'],
  ['Entrance to medicine storage rooms', 'Recognition'],
  ['Restricted medicine cabinet', 'Recognition'],
])}
${viewMeaning}

<h2>Points to check in your pharmacy</h2>
<ul>
  <li><strong>Glass entrance:</strong> sunlight behind a customer can turn the face dark. SIRA requires wide dynamic range (WDR) of at least 110 dB on identification cameras.</li>
  <li><strong>Restricted medicine cabinet:</strong> it needs its own clear view. A wide shop camera may not show a person large enough for Recognition.</li>
  <li><strong>Shelves and displays:</strong> new shelving can block a camera. SIRA must be told about changes that affect the system, including new obstructions.</li>
  <li><strong>Electronic lock on a restricted medicine safe:</strong> the manual calls for an electromechanical lock that stays locked in an emergency.</li>
</ul>
${systemRules}

<h2>Pharmacy CCTV checklist</h2>
<ol>
  <li>Can you identify a stranger's face at every entrance?</li>
  <li>Are the cashier, medicine store entrance and restricted cabinet each clearly covered?</li>
  <li>Can you play back a recording from 31 days ago?</li>
  <li>Does recording continue for 30 minutes when the power is off?</li>
  <li>Is there a current maintenance contract and a record of the visits?</li>
</ol>
<p>If any answer is no, we can check the system on site. Mideatek is a SIRA-approved installer. Call ${PHONE} or <a href="/contact">request a free site survey</a>. See also our <a href="/cctv-maintenance-dubai">CCTV maintenance contracts</a>.</p>

${faqHtml(pharmacyFaqs)}
${scope('Chapter Thirty', 'page 122')}
    `,
  },
  {
    // Manual pages 66-68.
    slug: 'sira-cctv-requirements-clinics-dubai',
    title: 'SIRA CCTV Requirements for Clinics and Hospitals in Dubai',
    excerpt: 'Where SIRA asks healthcare facilities for cameras and access control, which items matter most to a clinic, and a checklist to use before an inspection.',
    category: 'SIRA Compliance',
    date: '2026-12-07',
    readTime: '5 min read',
    keywords: ['SIRA CCTV requirements clinic', 'clinic CCTV Dubai', 'hospital CCTV requirements Dubai', 'medical centre CCTV Dubai', 'clinic access control Dubai'],
    faqs: clinicFaqs,
    content: `
<h2>What SIRA asks healthcare facilities for</h2>
<p><strong>SIRA's manual has one chapter for all healthcare facilities. It lists 30 camera and vehicle areas, 12 access control areas, 24-hour security guards and a SIRA-approved system health monitoring service.</strong></p>
<p>Many of the areas exist only in hospitals. We split the list below to make it easier to use; the manual itself does not separate clinics from hospitals.</p>

<h3>Areas many clinics have</h3>
${views([
  ['Entrances', 'Identification'],
  ['Cashier and reception desks', 'Recognition'],
  ['Laboratory entrances', 'Recognition'],
  ['Entrances to electrical and mechanical rooms and medical gas stores', 'Recognition'],
  ['Emergency exit doors between floors', 'Observation'],
  ['Lift lobbies and stairs', 'Observation'],
  ['Inside lifts (wide-angle, showing the floor number)', 'Observation'],
  ['Main lobby', 'Detection'],
  ['Corridors', 'Detection'],
  ['Seating and waiting areas', 'Detection'],
  ['Main entrances to washrooms', 'Detection'],
  ['Pharmacy and medicine dispensing area', 'Detection'],
  ['Medicine shelves in the pharmacy', 'Detection'],
  ['Inside medicine storage rooms', 'Detection'],
  ['Inside other storage rooms', 'Detection'],
  ['Nursing stations', 'Detection'],
  ['Parking lanes', 'Detection'],
  ['Outside perimeter', 'Detection'],
  ['Loading and unloading areas', 'Monitoring'],
  ['Passenger drop-off and pick-up area', 'Monitoring'],
  ['Vehicle number plates', 'SIRA-approved ANPR system'],
])}

<h3>Areas found mainly in hospitals and surgical centres</h3>
${views([
  ['Operating room entrances', 'Recognition'],
  ['Anaesthesia room entrances', 'Recognition'],
  ['Intensive care unit entrances', 'Recognition'],
  ['Sterile supply unit entrances', 'Detection'],
  ['Inside blood storage rooms', 'Detection'],
  ['Inside newborn nursery rooms', 'Detection'],
  ['Ambulance patient drop-off', 'Detection'],
  ['Ambulance parking', 'Detection'],
  ['Helipads', 'Detection'],
])}
${viewMeaning}

<h2>Rooms that need access control</h2>
<ul>
  <li>Staff and doctor entrances</li>
  <li>Medicine and medical equipment stores</li>
  <li>Pharmacy department entrances and exits for staff</li>
  <li>Radiology, including entrances to imaging rooms</li>
  <li>File rooms for patient and staff records</li>
  <li>Data centres and server rooms</li>
  <li>Electrical, air conditioning and mechanical rooms</li>
  <li>Medical gas stores</li>
  <li>Staff and doctor meeting rooms</li>
  <li>Intensive care, quarantine, and newborn and maternity departments, including their internal rooms</li>
</ul>
<p>The access control system must keep entry and exit records for at least one year. Our <a href="/services/access-control-systems">access control page</a> explains the options.</p>

<h2>Guards in a small clinic</h2>
<p>The chapter lists 24-hour security guards and gives no separate rule for small clinics. If you run a small clinic, or rent space in a building that already has guards, ask SIRA how this applies to you.</p>
${systemRules}

<h2>Clinic CCTV checklist</h2>
<ol>
  <li>Mark every area from the tables that exists in your clinic.</li>
  <li>Check that each one has a camera with the right view.</li>
  <li>Check access control on medicine stores, file rooms, the server room and staff entrances.</li>
  <li>Keep cameras away from places where patients undress or are examined.</li>
  <li>Test playback from 31 days ago and the battery backup.</li>
  <li>Keep the maintenance contract and visit records ready.</li>
</ol>
<p>Mideatek is a SIRA-approved installer. We can walk through the list with you on site. Call ${PHONE} or <a href="/contact">request a free site survey</a>.</p>

${faqHtml(clinicFaqs)}
${scope('Chapter Nine', 'pages 66 to 68')}
    `,
  },
  {
    // Manual page 88.
    slug: 'sira-cctv-requirements-gyms-dubai',
    title: 'SIRA CCTV Requirements for Gyms and Sports Clubs in Dubai',
    excerpt: 'Where SIRA asks sports halls and clubs for cameras, how to protect privacy near changing rooms, and a short checklist for gym owners.',
    category: 'SIRA Compliance',
    date: '2026-12-07',
    readTime: '3 min read',
    keywords: ['SIRA CCTV requirements gym', 'gym CCTV Dubai', 'CCTV for gym Dubai', 'fitness centre CCTV Dubai', 'sports club CCTV requirements'],
    faqs: gymFaqs,
    content: `
<h2>What SIRA asks gyms and sports clubs for</h2>
<p><strong>SIRA's manual lists 10 camera areas for "sports and recreational halls and clubs", plus a SIRA-approved system health monitoring service.</strong> If you run a gym or studio, confirm that your licensed activity falls under this chapter.</p>
${views([
  ['Entrances', 'Identification'],
  ['Cashier and reception desks', 'Recognition'],
  ['Internal areas', 'Detection'],
  ['Corridors', 'Detection'],
  ['Recreational areas and sports arenas', 'Detection'],
  ['Inside storage rooms', 'Detection'],
  ['Parking lanes', 'Detection'],
  ['Around the outside, if you have your own building', 'Detection'],
  ['Passenger drop-off and pick-up area', 'Monitoring'],
  ['Car entrances', 'Number plate view'],
])}
<p>A gym inside a tower or mall may not have its own parking or car entrance. The building is often responsible for those areas, so ask the building management what its cameras already cover.</p>
${viewMeaning}

<h2>Privacy in a gym</h2>
<ul>
  <li>Keep cameras out of changing rooms, showers and toilets.</li>
  <li>Check corridor cameras with the changing room door open. If the camera sees inside, move it.</li>
  <li>Hidden cameras are not allowed without SIRA approval.</li>
  <li>Give access to recordings only to named staff, and log every copy. SIRA requires a record of each copy made.</li>
</ul>

<h2>Mirrors, lights and tall equipment</h2>
<p>Mirrors and bright windows can spoil the picture, and tall machines can hide part of the floor. Check the camera view after the equipment is in place, and again whenever you change the layout.</p>
${systemRules}

<h2>Gym CCTV checklist</h2>
<ol>
  <li>Can you identify every person who walks in?</li>
  <li>Are reception, the training floor, corridors and store rooms covered?</li>
  <li>Are changing rooms fully out of view?</li>
  <li>Can you play back a recording from 31 days ago?</li>
  <li>Is there a maintenance contract with four visits a year?</li>
</ol>
<p>Mideatek is a SIRA-approved installer of <a href="/commercial-cctv-dubai">commercial CCTV</a> and <a href="/services/access-control-systems">access control</a>. Call ${PHONE} or <a href="/contact">request a free site survey</a>.</p>

${faqHtml(gymFaqs)}
${scope('Chapter Thirteen', 'page 88')}
    `,
  },
  {
    // Manual pages 44-45; villa and building complexes, pages 47-51.
    slug: 'sira-cctv-requirements-residential-buildings-dubai',
    title: 'SIRA CCTV Requirements for Residential Buildings in Dubai',
    excerpt: 'Camera areas, car park number plate rules, and what changes at 50 units for guards and access control. For owners and building managers in Dubai.',
    category: 'SIRA Compliance',
    date: '2026-12-07',
    readTime: '4 min read',
    keywords: ['SIRA requirements residential building', 'residential building CCTV Dubai', 'apartment building CCTV requirements Dubai', 'ANPR residential building Dubai', 'building access control Dubai'],
    faqs: buildingFaqs,
    content: `
<h2>What SIRA asks residential buildings for</h2>
<p><strong>A multi-storey residential building needs cameras in nine areas, number plate cameras at the car park, and a SIRA-approved system health monitoring service. Guards and access control depend on whether the building has 50 units.</strong></p>
${views([
  ['Entrances', 'Identification'],
  ['Reception desks', 'Recognition'],
  ['Health club entrances', 'Recognition'],
  ['Lift lobbies and stairs', 'Observation'],
  ['Inside lifts (showing the floor number)', 'Observation'],
  ['Corridors', 'Detection'],
  ['Parking lanes', 'Detection'],
  ['Swimming pools', 'Monitoring'],
  ['Outside of the building, with cameras on its walls', 'Monitoring'],
])}
<p>If there are gardens, the manual also lists their entrances, vehicle entrances and exits, corridors, seating areas and outdoor gathering areas.</p>

<h2>What changes at 50 units</h2>
${table(['Requirement', 'Fewer than 50 units', '50 units or more'], [
  ['24-hour guard or watchman', 'Optional', 'Mandatory'],
  ['Access control for residents and visitors', 'Mandatory', 'Optional'],
])}
<p>The access control system must keep visitors out until the resident allows them in. A <a href="/services/intercom-systems">video intercom</a> linked to the door lock is a common way to do this.</p>

<h2>Car park number plates</h2>
${table(['Who uses the parking', 'What SIRA asks for at entrances and exits'], [
  ['Residents only, with no holiday homes', 'Cameras that show number plates clearly'],
  ['Visitors too, or units used as holiday homes', 'A SIRA-approved automatic number plate recognition (ANPR) system'],
])}
<p>This is easy to miss when owners start renting units to short-stay guests. One change in use can change what the car park needs.</p>
${viewMeaning}
${systemRules}

<h2>Villa communities and mixed complexes</h2>
<p>Villa complexes and groups of buildings have their own lists in the same chapter. They include 24-hour guards, internal street intersections and a SIRA-approved ANPR system at parking entrances and exits. A single private villa is not a villa complex; see our <a href="/blog/villa-cctv-installation-dubai-guide-2026">villa CCTV guide</a>.</p>

<h2>Checklist for building managers</h2>
<ol>
  <li>Count the residential units, then check the guard and access control rules above.</li>
  <li>Ask whether any units are used as holiday homes.</li>
  <li>Check that the lift cameras show the floor number.</li>
  <li>Test playback from 31 days ago on several cameras.</li>
  <li>Confirm the yearly maintenance contract and its four visits.</li>
  <li>Tell SIRA when you change entrances, cameras or the building layout.</li>
</ol>
<p>Mideatek is a SIRA-approved installer. We handle CCTV, access control, intercoms and <a href="/services/parking-gate-barrier">parking barriers</a>. Call ${PHONE} or <a href="/contact">request a free site survey</a>.</p>

${faqHtml(buildingFaqs)}
${scope('Chapter Four', 'pages 44 to 51')}
    `,
  },
  {
    // Manual page 112; building ANPR note, page 45; hidden cameras, page 32.
    slug: 'sira-requirements-holiday-homes-dubai',
    title: 'SIRA Requirements for Holiday Homes in Dubai: Locks, Safes and Cameras',
    excerpt: 'SIRA\'s manual lists three things for holiday homes: an approved lock, an approved lock app and an approved safe. What to check before you buy, and where cameras fit.',
    category: 'SIRA Compliance',
    date: '2026-12-07',
    readTime: '3 min read',
    keywords: ['SIRA requirements holiday homes', 'SIRA approved smart lock Dubai', 'holiday home smart lock Dubai', 'holiday home CCTV Dubai', 'Airbnb security requirements Dubai'],
    faqs: holidayFaqs,
    content: `
<h2>What SIRA asks holiday homes for</h2>
<p><strong>SIRA's manual lists three items for holiday homes: an approved secure lock, an approved smart lock app, and an approved safe. It does not list cameras inside the unit.</strong></p>
${table(['Item', 'What the manual says'], [
  ['Lock', 'Install SIRA-approved secure locks'],
  ['Lock app', 'Use the SIRA-approved smart lock app'],
  ['Safe', 'Install a SIRA-approved safe, fixed so that it is difficult to remove'],
])}
<p>The manual calls them "vacation homes": individually owned places rented by the day, week or month. Your holiday home permit comes from Dubai's Department of Economy and Tourism (DET), which has its own requirements. Check both.</p>

<h2>Before you buy a smart lock</h2>
<ol>
  <li>Ask the seller for proof of SIRA approval for that exact model, not only the brand.</li>
  <li>Ask which app it uses and whether that app is approved.</li>
  <li>Check that it fits your door. On a fire-rated door, ask the building management before anyone drills.</li>
  <li>Ask what happens when the battery runs out or a guest is locked out.</li>
</ol>

<h2>Cameras and guest privacy</h2>
<p>We advise against cameras inside the unit. If you want a camera, the entrance is the sensible place:</p>
<ul>
  <li>In an apartment building, the corridor is a shared area. Ask the building management before fitting anything there.</li>
  <li>For a villa, cover your own gate, door and parking, not the neighbours or the street.</li>
  <li>Tell guests about every camera before they book.</li>
  <li>Never use a hidden camera. SIRA's manual prohibits them without its approval.</li>
</ul>

<h2>If you manage the building</h2>
<p>When units in a residential building are used as holiday homes, the car park entrances and exits need a SIRA-approved automatic number plate recognition (ANPR) system. Our guide to <a href="/blog/sira-cctv-requirements-residential-buildings-dubai">SIRA requirements for residential buildings</a> covers the rest.</p>

<h2>How we can help</h2>
<p>Mideatek is a SIRA-approved installer. We can advise on entrance cameras for villas, and on CCTV, access control and number plate systems for buildings with holiday homes. Call ${PHONE} or <a href="/contact">request a free site survey</a>.</p>

${faqHtml(holidayFaqs)}
${scope('Chapter Twenty-Three', 'page 112')}
    `,
  },
]
