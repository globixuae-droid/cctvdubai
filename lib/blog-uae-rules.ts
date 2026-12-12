import type { BlogPost } from './blog'

// Sources (checked 2026-12-12):
// - Monitoring and Control Centre, Manual of Standards for Surveillance Devices v2.0 (2023),
//   storage table on page 5, read from the page image (text extraction scrambles the table).
// - SIRA Preventive Systems Manual, Administrative Resolution No. 13 of 2025.
// - Khaleej Times, 21 Feb 2016 (RAK Police, Himaya, Law No. 3 of 2015).
// - Gulf News, updated 23 July 2026 (Sharjah).
// We have no published figure for Ajman or Fujairah, so the guide says so.

export const MCC_MANUAL_URL =
  'https://www.alqasimia.ac.ae/Admin/Lists/Tenders/Attachments/20/14.%20%D8%AF%D9%84%D9%8A%D9%84%20%D8%A3%D8%AC%D9%87%D8%B2%D8%A9%20%D8%A7%D9%84%D9%85%D8%AA%D8%A7%D8%A8%D8%B9%D8%A9%20%D9%88%D8%A7%D9%84%D8%AA%D8%AD%D9%83%D9%85%20%D8%A7%D9%84%D8%A5%D8%B5%D8%AF%D8%A7%D8%B1%20%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A%20(%D8%A7%D9%84%D9%84%D8%BA%D8%A9%20%D8%A7%D9%84%D8%A5%D9%86%D8%AC%D9%84%D9%8A%D8%B2%D9%8A%D8%A9).pdf'
const SIRA_MANUAL_URL =
  'https://dlp.dubai.gov.ae/Legislation%20Reference/2025/Administrative%20Resolution%20No.%20%2813%29%20of%202025%20Approving%20the%20Preventive.html'
const ext = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`

const faqs = [
  {
    q: 'How long must CCTV footage be kept in Dubai?',
    a: 'At least 31 days for premises covered by SIRA. ATM cameras need 75 days and self-storage facilities need 90 days, under SIRA\'s 2025 Preventive Systems Manual.',
  },
  {
    q: 'How long must CCTV footage be kept in Sharjah?',
    a: 'The period depends on your activity, so confirm it with Sharjah Police or your certified installer. The UAE surveillance manual sets 30 days as the lowest period in any emirate, with 90 days for jewellery shops and 180 days for banks, hotels and malls.',
  },
  {
    q: 'How long must CCTV footage be kept in Ras Al Khaimah?',
    a: 'RAK Police announced a minimum of 90 days when the Himaya scheme started in 2016. Check with RAK Police that the figure still applies to your activity.',
  },
  {
    q: 'Do the retention rules apply to a private villa?',
    a: 'The published tables list businesses, compounds, buildings and holiday homes, not a single private home. Two to four weeks of recording is a practical choice for most villas.',
  },
  {
    q: 'Can I use motion recording to save storage?',
    a: 'Sometimes. The UAE manual allows it for most premises if the system also records the 10 seconds before the movement. Banks, hotels, malls, public transport and data centres must record 24/7. In Dubai, SIRA has its own limits.',
  },
]

export const uaeRulesPosts: BlogPost[] = [
  {
    slug: 'cctv-footage-retention-period-uae',
    title: 'How Long Must CCTV Footage Be Kept in the UAE? Retention by Emirate and Business',
    excerpt:
      'CCTV retention in the UAE: 31 days minimum in Dubai, and 30, 90 or 180 days by business type in the UAE manual. Full table, sources and storage sizes.',
    category: 'SIRA Compliance',
    date: '2026-12-12',
    readTime: '6 min read',
    keywords: [
      'CCTV retention period UAE', 'CCTV footage retention Dubai', 'how long is CCTV footage kept UAE',
      'CCTV storage days Sharjah', 'SIRA CCTV retention 31 days', 'CCTV recording 90 days', 'CCTV recording 180 days',
    ],
    author: { name: 'Syed Hammad Rehman', role: 'Founder & CEO, Mideatek' },
    faqs,
    content: `
<p><strong>Short answer:</strong> regulated premises in <strong>Dubai must keep CCTV footage for at least 31 days</strong>. Elsewhere in the UAE the period depends on the emirate and the type of business: the UAE surveillance manual lists <strong>30, 90 or 180 days</strong>, and says no emirate may set less than 30. Banks, hotels and shopping malls are in the 180-day group.</p>

<h2>CCTV retention by emirate</h2>
<table>
  <thead><tr><th>Emirate</th><th>Authority</th><th>Minimum period</th></tr></thead>
  <tbody>
    <tr><td>Dubai</td><td>SIRA</td><td>31 days. ATM cameras 75 days, self-storage 90 days (${ext(SIRA_MANUAL_URL, 'SIRA manual, 2025')})</td></tr>
    <tr><td>Sharjah</td><td>Sharjah Police</td><td>Set by activity. The UAE manual's floor is 30 days; confirm yours before buying storage</td></tr>
    <tr><td>Ras Al Khaimah</td><td>RAK Police (Himaya)</td><td>90 days, as announced by RAK Police in ${ext('https://www.khaleejtimes.com/uae/cctv-systems-mandatory-in-all-rak-entities', 'February 2016')}</td></tr>
    <tr><td>Ajman, Fujairah</td><td>The emirate's police</td><td>We found no published figure. Ask the police or your installer; the UAE manual's floor is 30 days</td></tr>
    <tr><td>Abu Dhabi</td><td>Monitoring and Control Centre</td><td>30, 90 or 180 days by business type (table below)</td></tr>
  </tbody>
</table>

<h2>CCTV retention by type of business</h2>
<p>This table comes from page 5 of the ${ext(MCC_MANUAL_URL, 'Manual of Standards for Surveillance Devices, version 2.0 (2023)')}, published by the Monitoring and Control Centre. Each emirate's authority can set a longer period. <strong>In Dubai, follow SIRA's manual instead.</strong></p>
<table>
  <thead><tr><th>Type of premises</th><th>Storage</th></tr></thead>
  <tbody>
    <tr><td>Banks</td><td>180 days</td></tr>
    <tr><td>Hotels and hotel apartments</td><td>180 days</td></tr>
    <tr><td>Shopping malls</td><td>180 days</td></tr>
    <tr><td>Data storage and video recording centres</td><td>180 days</td></tr>
    <tr><td>Money exchanges</td><td>90 days</td></tr>
    <tr><td>Gold and jewellery shops</td><td>90 days</td></tr>
    <tr><td>Schools, nurseries and universities</td><td>90 days</td></tr>
    <tr><td>Residential compounds, residential and commercial buildings</td><td>90 days</td></tr>
    <tr><td>Fuel stations</td><td>90 days</td></tr>
    <tr><td>Labour camps</td><td>90 days</td></tr>
    <tr><td>Museums and exhibition halls</td><td>90 days</td></tr>
    <tr><td>Public transport, ports and stations</td><td>90 days</td></tr>
    <tr><td>Hospitals, clinics and pharmacies</td><td>30 days</td></tr>
    <tr><td>Shops named by the authorities</td><td>30 days</td></tr>
    <tr><td>Stores for precious, hazardous or medical materials</td><td>30 days</td></tr>
    <tr><td>Parking buildings</td><td>30 days</td></tr>
    <tr><td>Sports clubs, stadiums and entertainment venues</td><td>30 days</td></tr>
    <tr><td>Holiday homes</td><td>30 days</td></tr>
    <tr><td>Wedding halls, cinemas and public parks</td><td>30 days</td></tr>
    <tr><td>Places of worship</td><td>30 days</td></tr>
    <tr><td>Government authorities, bond and cheque institutions</td><td>30 days</td></tr>
  </tbody>
</table>

<h2>How much storage do you need?</h2>
<p>One camera recording 24/7 at 4 Mbps, a typical setting for a 4MP camera, fills about <strong>43 GB a day</strong>. The manual also says recordings should not fill more than 80% of the disk space, so the sizes below include that margin.</p>
<table>
  <thead><tr><th>Cameras</th><th>31 days</th><th>90 days</th><th>180 days</th></tr></thead>
  <tbody>
    <tr><td>4</td><td>6.7 TB</td><td>19.4 TB</td><td>38.9 TB</td></tr>
    <tr><td>8</td><td>13.4 TB</td><td>38.9 TB</td><td>77.8 TB</td></tr>
    <tr><td>16</td><td>26.8 TB</td><td>77.8 TB</td><td>155.5 TB</td></tr>
    <tr><td>32</td><td>53.6 TB</td><td>155.5 TB</td><td>311 TB</td></tr>
  </tbody>
</table>
<p>To work out your own: <strong>cameras × Mbps × 10.8 × days ÷ 1,000 ÷ 0.8 = TB</strong>. The real figure changes with resolution, frame rate, compression and how busy the scene is, so treat it as a planning number.</p>

<h2>Other recording rules in the UAE manual</h2>
<ul>
  <li><strong>Resolution:</strong> at least 1920 × 1080 (Full HD).</li>
  <li><strong>Frame rate:</strong> 25 frames per second at entrances and for vehicles, 12 for general views.</li>
  <li><strong>Power backup:</strong> at least 30 minutes.</li>
  <li><strong>Signs:</strong> a visible CCTV notice in Arabic, English and Urdu.</li>
  <li><strong>Hidden cameras:</strong> strictly prohibited.</li>
  <li><strong>Wireless and cloud:</strong> only with approval from the authority.</li>
  <li><strong>Faults:</strong> tell the authority and fix them within one working day.</li>
  <li><strong>Sharing footage:</strong> not allowed without an official letter from the competent authorities.</li>
</ul>
<p>Dubai's own figures differ in places. See <a href="/blog/sira-approval-cctv-dubai-guide-2025">SIRA CCTV requirements and approval</a>. For Sharjah, see the <a href="/blog/sharjah-police-cctv-guidelines">Sharjah Police CCTV guidelines</a>.</p>

<h2>How to check your own recorder</h2>
<ol>
  <li>Open playback and search for the oldest recording on each camera, not just one.</li>
  <li>Count the days and compare them with the period for your activity.</li>
  <li>Check that the date and time on the picture are correct.</li>
  <li>If the footage is too short, add or replace hard disks before your next inspection.</li>
</ol>
<p>We check this during a <a href="/cctv-maintenance-dubai">CCTV maintenance visit</a> and can upgrade storage on systems another company installed. Mideatek is SIRA approved and Sharjah Police certified. Call <a href="tel:+971545566456">+971 54 556 6456</a> or <a href="/contact">request a free site survey</a>.</p>

<h2>Common questions</h2>
${faqs.map(({ q, a }) => `<h3>${q}</h3>\n<p>${a}</p>`).join('\n')}
<p><em>Checked on 12 December 2026. This guide is general information, not legal advice. Authorities can change the periods, and the Arabic text of each manual applies if it differs from the English.</em></p>
    `,
  },
]
