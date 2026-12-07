// Short answer and visible questions for guides that do not carry their own FAQs.
// The blog template shows both on the page and uses `faqs` for FAQPage schema.
//
// Every figure here must already be in the guide itself or in SIRA's Preventive
// Systems Manual (Administrative Resolution No. 13 of 2025). Do not add new prices.

export interface BlogAnswer {
  answer: string
  faqs: { q: string; a: string }[]
}

export const BLOG_ANSWERS: Record<string, BlogAnswer> = {
  'cctv-installation-cost-dubai-2025': {
    answer:
      'CCTV installation in Dubai usually costs from AED 1,500 for a 2-camera apartment system to AED 50,000 or more for a large commercial site. A 2–3 bedroom villa is typically AED 3,500–8,000 and a small office or shop AED 4,000–10,000. The number of cameras and the cable work change the price most.',
    faqs: [
      { q: 'How much does one CCTV camera cost to install in Dubai?', a: 'As a rough all-in guide, budget AED 600–1,500 per camera. That covers the camera, cabling, labour and setup. The recorder is usually priced separately.' },
      { q: 'Why do CCTV quotes for the same property differ so much?', a: 'Cable routes are the usual reason. In a finished building with hidden cables, cabling can be 30–40% of the total. Camera model, storage size and SIRA approval, where it applies, also change the price.' },
      { q: 'Do I have to pay for SIRA approval at home?', a: 'Not for every private home. The installer must always be licensed by SIRA, but approval of the system itself applies to the sectors and buildings SIRA covers.' },
    ],
  },
  'best-cctv-cameras-dubai-villas-homes-2025': {
    answer:
      'For most Dubai homes, choose wired 4MP cameras rated IP67 for dust and water, with wide dynamic range for strong sunlight and human and vehicle detection to cut false alerts. Hikvision and Dahua both make suitable models. The right position and lens matter more than the brand.',
    faqs: [
      { q: 'Is Hikvision or Dahua better for a home in Dubai?', a: 'Either works well. Hikvision has the slightly larger range. Dahua is often cheaper and strong in colour night vision. Choose by the model and the position, not only by the brand.' },
      { q: 'Is 4MP enough for a villa, or do I need 4K?', a: '4MP is enough for most entrances, walls and driveways. 4K helps when one camera must cover a wide area and you want to zoom in on the recording, but it needs more storage.' },
      { q: 'Can outdoor cameras survive the Dubai summer?', a: 'Yes, if they are made for it. Check the maximum operating temperature on the datasheet, choose an IP67 rating, and fit cameras in shade where possible.' },
    ],
  },
  'structured-cabling-cat6-fiber-optic-dubai-guide': {
    answer:
      'For most new offices in Dubai, use Cat6A to the desks and fiber between floors. Cat6A carries 10 Gbps over the full 100 metres. Cat6 carries 1 Gbps over 100 metres, and 10 Gbps only on short runs of up to about 55 metres, so it suits homes, shops and small offices. Use fiber when a run is longer than 100 metres.',
    faqs: [
      { q: 'How much does Cat6 cabling cost per point in Dubai?', a: 'As a guide, AED 120–200 per Cat6 point and AED 180–300 per Cat6A point, including cable, faceplate, patch panel, labour and testing. Hidden routes, high ceilings and night work increase the price.' },
      { q: 'Can Cat6 run 10 Gbps?', a: 'Yes, but only on short runs: up to about 55 metres in good conditions, and less when many cables are bundled together. For 10 Gbps over the full 100 metres, use Cat6A.' },
      { q: 'How many data points does an office need?', a: 'A common starting point is two per desk, plus points for WiFi access points, printers, meeting rooms, CCTV cameras and door access. Adding spare points during fit-out costs much less than opening the ceiling later.' },
      { q: 'Is Cat7 or Cat8 worth it for an office?', a: 'Usually not. Cat6A already carries 10 Gbps over 100 metres. Cat8 is made for short links of about 30 metres in data centres.' },
      { q: 'What should I receive when the cabling is finished?', a: 'A test report for every point, labels on both ends of each cable, and a drawing that shows where each point goes. Ask for these in the quotation.' },
    ],
  },
  'gate-barrier-systems-dubai-guide-2025': {
    answer:
      'BFT, FAAC and CAME are all proven Italian barrier brands used in Dubai. Choose by traffic first: BFT suits compounds and normal car parks, FAAC suits busy hotels and malls, and CAME suits projects that need smart building integration. A basic entry and exit pair costs about AED 8,000–15,000.',
    faqs: [
      { q: 'How much does a gate barrier cost in Dubai?', a: 'A basic entry and exit pair is about AED 8,000–15,000. With RFID card readers it is AED 12,000–25,000, and with number-plate cameras AED 20,000–40,000.' },
      { q: 'Is ANPR or RFID better for a parking barrier?', a: 'ANPR reads the number plate, so residents need no card or tag. RFID needs a tag in each car, but it does not depend on a clean, readable plate. Many sites use ANPR with a card as backup.' },
      { q: 'How often should a gate barrier be serviced?', a: 'Clean the sensors every month, check the electrical connections and the safety reversal every three months, and do a full motor inspection once a year.' },
    ],
  },
  'cctv-camera-types-dubai-guide-2025': {
    answer:
      'Use dome cameras indoors, bullet cameras for walls and car parks, PTZ cameras for large open areas that someone watches live, ANPR cameras for number plates, fisheye cameras for open-plan rooms, and thermal cameras for high-security perimeters. Most properties in Dubai need only domes and bullets.',
    faqs: [
      { q: 'What is the difference between a dome and a bullet camera?', a: 'A dome is compact and hard to turn or damage, so it suits indoor areas and low ceilings. A bullet is longer and easy to see, with more range at night, so it suits walls, gates and car parks.' },
      { q: 'Can a normal CCTV camera read number plates?', a: 'Not reliably. Headlights, speed and angle make plates hard to read. An ANPR camera is made for this, and where SIRA asks for an ANPR system it must be one SIRA has approved.' },
      { q: 'Does one PTZ camera replace several fixed cameras?', a: 'Only while someone is controlling it. A PTZ camera records just the direction it is facing, so keep fixed cameras on entrances and other important points.' },
    ],
  },
  'how-to-choose-cctv-company-dubai-2025': {
    answer:
      'Check the SIRA licence first: in Dubai, customers are not allowed to hire an unlicensed company to install security systems. Then compare a real site survey, an itemised quotation, photos of completed jobs, the written warranty and the support after installation.',
    faqs: [
      { q: 'How do I check if a CCTV company is SIRA approved?', a: 'Ask for a copy of the SIRA licence and check the expiry date, because company licences last one year. If you have any doubt, contact SIRA and ask them to confirm it.' },
      { q: 'What should a CCTV quotation include?', a: 'Camera models and quantities, the recorder and its storage, cable type, power supply, labour, any SIRA fees, VAT and the written warranty terms.' },
      { q: 'Is it safe to accept a CCTV price without a site visit?', a: 'Treat it as an estimate only. Cable routes, ceiling heights and camera positions change the price, and nobody can confirm them by phone.' },
    ],
  },
  'cctv-maintenance-dubai-amc-contract-guide-2025': {
    answer:
      'A CCTV maintenance contract (AMC) in Dubai typically costs AED 500–1,500 a year for 4–8 cameras and AED 3,500–8,000 for 16–32 cameras. Homes need about two visits a year. Establishments covered by SIRA need a yearly contract with a SIRA-registered company and at least four visits a year.',
    faqs: [
      { q: 'Is a CCTV maintenance contract mandatory in Dubai?', a: 'For the establishments SIRA covers, yes. SIRA’s 2025 manual asks for a yearly maintenance contract with a SIRA-registered company and at least four visits a year. For a private villa it is optional.' },
      { q: 'What is included in a CCTV AMC?', a: 'Cleaning the cameras, checking the recorder and hard drives, testing playback, checking cables and backup power, and confirming phone access. Parts are included only in a comprehensive contract.' },
      { q: 'How do I know if my CCTV is really recording?', a: 'Play back footage from yesterday and from about 30 days ago, for every camera. A live picture on the screen does not prove that the system is recording.' },
    ],
  },
  'cctv-installation-dubai-marina-2026': {
    answer:
      'In a Dubai Marina tower, the building looks after the cameras in shared areas, and you can add cameras inside your own apartment. Ask building management before you fit anything in the corridor or outside your door, and use a SIRA-licensed installer.',
    faqs: [
      { q: 'Can I install a camera outside my apartment door in Dubai Marina?', a: 'Ask building management first. The corridor is a shared area, and the camera may also record your neighbours. A doorbell camera usually needs the same permission.' },
      { q: 'Can tenants install CCTV in a rented apartment?', a: 'Get the landlord’s written permission before any drilling or cabling. Small plug-in cameras inside the apartment are the simplest choice for tenants.' },
    ],
  },
  'cctv-installation-jumeirah-village-circle-2026': {
    answer:
      'In JVC, the right system depends on the property: cameras on the gate, parking and garden for a villa or townhouse, one or two indoor cameras for an apartment, and entrance and till cameras for a shop. The installer must be licensed by SIRA in every case.',
    faqs: [
      { q: 'Can I point a villa camera at the street or my neighbour in JVC?', a: 'Aim cameras at your own property. Avoid views into a neighbour’s garden, windows or door. If a camera catches part of them, we can block that part of the picture with a privacy mask.' },
      { q: 'Do I need permission to install CCTV in a JVC apartment?', a: 'Inside your own apartment, check with your landlord if you rent. For anything in a corridor, parking area or other shared space, ask building management first.' },
    ],
  },
  'cctv-installation-business-bay-dubai-2026': {
    answer:
      'For an office in Business Bay, the tower manages the cameras in lobbies, lifts and parking, and you manage the cameras inside your unit. Check the tower’s fit-out rules before any cabling, and use a SIRA-licensed installer.',
    faqs: [
      { q: 'Do I need building approval for office CCTV in Business Bay?', a: 'Usually yes for work that involves cabling or ceilings. Ask building management which documents they need. We can prepare the drawings for your unit.' },
      { q: 'Can office CCTV work be done outside business hours?', a: 'Yes, if the tower allows it. Many towers limit noisy work to evenings or weekends, so agree the hours before you fix the installation date.' },
    ],
  },
  'villa-cctv-installation-dubai-guide-2026': {
    answer:
      'A 3-bedroom villa in Dubai usually needs 6–8 cameras and a 4–5 bedroom villa needs 8–14. Cover the gate, front door, outside corners, garden and parking first. As a guide, this costs AED 4,000–8,000 for a small villa and AED 7,000–16,000 for a standard one.',
    faqs: [
      { q: 'Do I need SIRA approval for CCTV in my own villa?', a: 'The company that installs the cameras must be licensed by SIRA. Approval of the system itself applies to the sectors and compounds SIRA covers, not to every private villa. If you live in a managed community, also check its rules on outdoor cameras.' },
      { q: 'Can my cameras record the street or my neighbour’s villa?', a: 'Aim cameras at your own property and avoid a neighbour’s windows, garden and door. Where a camera cannot avoid them, a privacy mask blocks that part of the picture.' },
      { q: 'Can I put a camera in the maid’s or nanny’s room?', a: 'No. Do not put cameras in bedrooms, bathrooms or changing areas. Keep indoor cameras visible, in shared rooms only, and tell the people who work in your home about them.' },
      { q: 'Should villa cameras be wired or wireless?', a: 'Wired is better for a permanent system. It keeps recording when the WiFi drops, and thick villa walls weaken a wireless signal. WiFi cameras suit one or two indoor spots.' },
      { q: 'How long does villa CCTV installation take?', a: 'It depends on the number of cameras and the cable routes. A villa with existing conduit is much faster than one where cables must be hidden in finished walls. We confirm the time after the site survey.' },
    ],
  },
  'warehouse-cctv-installation-dubai-guide-2026': {
    answer:
      'A small warehouse in Dubai (up to 500 m²) usually needs 8–16 cameras, and one of 500–2,000 m² needs 16–32. SIRA’s manual lists entrances, reception, vehicle gates, loading areas, corridors, and the inside and outside of the warehouse, with at least 31 days of recording.',
    faqs: [
      { q: 'How long must a warehouse keep CCTV recordings in Dubai?', a: 'At least 31 days under SIRA’s 2025 manual. Self-storage facilities need 90 days.' },
      { q: 'Does a warehouse need number-plate cameras?', a: 'SIRA’s warehouse chapter asks for number-plate recognition at vehicle entrances and exits. Confirm with SIRA that the chapter covers your licensed activity.' },
      { q: 'Who is responsible for cameras in a warehouse compound?', a: 'The compound owner is responsible for the compound’s cameras. Check your lease for who looks after cameras inside your own unit.' },
    ],
  },
  'restaurant-cctv-installation-dubai-guide-2026': {
    answer:
      'SIRA has published security requirements for restaurants in Dubai, and they include CCTV at entrances, emergency exits, the cash desk, reception, waiting area and seating. A small café usually needs 4–6 cameras and a mid-size restaurant 8–12, with at least 31 days of recording.',
    faqs: [
      { q: 'How many cameras does a restaurant need in Dubai?', a: 'Usually 4–6 for a small café with up to 30 seats, 8–12 for 30–100 seats, and 16–32 for a large restaurant with several sections.' },
      { q: 'Does SIRA require a camera in the kitchen?', a: 'The kitchen is not on SIRA’s list of areas for restaurants. We still recommend a camera at the kitchen pass and the delivery entrance. Tell staff about it and put up a sign.' },
      { q: 'Can a restaurant use hidden cameras at the till?', a: 'No. SIRA prohibits hidden cameras unless it has given approval. A visible camera over the till works better and also discourages theft.' },
    ],
  },
  'office-cctv-installation-dubai-guide-2026': {
    answer:
      'A small office in Dubai (up to 10 staff) usually needs 4–6 cameras, at about AED 3,500–7,000 installed. An office with 10–50 staff needs 8–16. SIRA’s camera rules cover multi-storey commercial buildings and business centres. For a private office inside a tower, confirm your licensed activity with SIRA.',
    faqs: [
      { q: 'Can an employer put CCTV over staff desks in Dubai?', a: 'Keep cameras on entrances, shared areas, stock and cash, and use wide views instead of a close view of one person’s desk or screen. Tell staff about the cameras and put up signs. For disputes or sound recording, ask a lawyer first.' },
      { q: 'Can office CCTV record sound?', a: 'Keep sound recording off unless you have legal advice. Recording private conversations without consent can break UAE law.' },
      { q: 'How long should an office keep CCTV recordings?', a: 'At least 31 days where SIRA’s requirements apply. For other offices 31 days is still a sensible target, because many problems are reported weeks later.' },
      { q: 'Who looks after the cameras in a shared office tower?', a: 'Building management normally looks after the lobby, lifts, corridors and parking. The tenant looks after the cameras inside the unit. Ask for the tower’s fit-out rules before any cabling.' },
      { q: 'Can office CCTV and door access work together?', a: 'Yes. When they are linked, you can open the video for any door event and see who used the card or fingerprint. It is cheaper to plan both at the same time.' },
    ],
  },
}
