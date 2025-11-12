export const site = {
  name: 'Dental Smile Pattaya',
  tagline: 'Full‑service dental clinic in Pattaya — veneers, implants, crowns & bridges, whitening — with strict infection control and modern tech.',
  phone: '038-723460',
  phoneHref: '+6638723460',
  email: 'contact@dentalsmilepattaya.com',
  addressNew: '313/42-43 Pattaya 3rd. Road, near South Pattaya, Banglamung, Chonburi 20150',
  addressOld: '313/5 Pattaya 3rd. Road, near South Pattaya, Banglamung, Chonburi 20150',
  movedSince: 'April 2025',
  coords: { lat: 12.924242, lng: 100.882485 },
  serviceOptions: [
    'Cleaning & Polishing', 'Dental Filling', 'Tooth Extraction', 'Teeth Whitening',
    'Crown/Bridge', 'Veneers', 'Inlay/Onlay',
    'Dental Implant', 'Removable Denture', 'Root Canal', 'Deep Cleaning', 'Orthodontics'
  ],
  whyUs: [
    'Save up to ~50–70% vs. local prices (international patients)',
    '~5,000+ satisfied cases/year',
    'Treatment warranty (T&Cs apply)',
    'English‑speaking team with modern technology'
  ],
}

export const priceCategories = [
  {
    title: 'Dental Cleaning & Scaling',
    items: [
      { name: 'Cleaning & Scaling', price: '900–1500', unit: '/person' },
      { name: 'Cleaning & Scaling + Airflow', price: '1700–2200', unit: '/person' },
    ]
  },
  {
    title: 'Dental Filling',
    items: [
      { name: 'Amalgam', price: '800–1700', unit: '/tooth' },
      { name: 'White Composite', price: '900–1800', unit: '/tooth' },
    ]
  },
  {
    title: 'Tooth Extraction',
    items: [
      { name: 'Simple extraction', price: '900–1700', unit: '/tooth' },
      { name: 'Impacted wisdom tooth', price: '2000–5000', unit: '/tooth' },
    ]
  },
  {
    title: 'Teeth Whitening',
    items: [
      { name: 'LED Cool Light', price: '3900', unit: '/person' },
      { name: 'Laser + Cleaning', price: '5500', unit: '/person' },
      { name: 'Zoom2 + Cleaning', price: '9500', unit: '/person' },
      { name: 'At‑home Whitening Kit', price: '4500', unit: '/person' },
    ]
  },
  {
    title: 'Crown / Cap',
    items: [
      { name: 'PFM (Porcelain fused to standard metal)', price: '9000', unit: '/tooth' },
      { name: 'All‑ceramic (Empress E.max)', price: '12500', unit: '/tooth' },
      { name: 'Zirconia Crown', price: '15000', unit: '/tooth' },
      { name: 'PFM to Palladium (≈2% Gold)', price: '11000–15000', unit: '/tooth' },
      { name: 'PFM to 54–87% Gold', price: 'By Report', unit: '/tooth' },
    ]
  },
  {
    title: 'Bridge',
    items: [
      { name: 'PFM (3 units)', price: '27000', unit: '/set' },
      { name: 'Palladium (3 units)', price: '33000–45000', unit: '/set' },
      { name: 'All‑ceramic E.max (3 units)', price: '37500', unit: '/set' },
      { name: 'Zirconia Bridge (3 units)', price: '45000', unit: '/set' },
      { name: 'Maryland Bridge', price: 'By Report', unit: '/set' },
    ]
  },
  {
    title: 'Veneer',
    items: [
      { name: 'Porcelain Veneer (Empress Esthetic)', price: 'By Report', unit: '/tooth' },
      { name: 'Porcelain Veneer (Empress E.max)', price: '12500', unit: '/tooth' },
    ]
  },
  {
    title: 'Inlay / Onlay',
    items: [
      { name: 'Composite Inlay/Onlay', price: '3000–4000', unit: '/tooth' },
      { name: 'Porcelain Inlay/Onlay', price: 'By Report', unit: '/tooth' },
      { name: 'Metal Inlay/Onlay', price: 'By Report', unit: '/tooth' },
    ]
  },
  {
    title: 'Dental Implant',
    items: [
      { name: 'Single implant + zirconia crown', price: '45000', unit: '/tooth' },
      { name: 'All‑on‑4 (one‑trip implant)', price: 'By Report', unit: '/jaw' },
    ]
  },
  {
    title: 'Removable Denture',
    items: [
      { name: 'Full denture', price: '18000–20000', unit: '/jaw' },
      { name: 'Partial denture', price: '10000–18000', unit: '/jaw' },
    ]
  },
  {
    title: 'Root Canal Therapy',
    items: [
      { name: 'Incisor/Canine', price: '6000–7000', unit: '/tooth' },
      { name: 'Premolar', price: '7000–9000', unit: '/tooth' },
      { name: 'Molar', price: '9000–12000', unit: '/tooth' },
    ]
  },
  {
    title: 'Root Planing / Deep Cleaning',
    items: [
      { name: 'Deep cleaning (quadrant)', price: 'By Report', unit: '/quadrant' },
    ]
  },
  {
    title: 'Orthodontics',
    items: [
      { name: 'Metal braces', price: '35000–40000', unit: '/case' },
    ]
  }
]

export const warranty = [
  { name: 'Crowns / Bridges', years: 3 },
  { name: 'Veneers', years: 3 },
  { name: 'Composite Fillings', years: 2 },
  { name: 'Removable Dentures (repair if tooth/flange breaks)', years: 3 },
  { name: 'Implant screw (fixture)', years: 5 },
  { name: 'Crown on implant', years: 3 },
]

export const warrantyNotes = [
  'Attend check‑up & cleaning at least every 6 months (here or your regular dentist).',
  'Covers dentist time and materials; travel/accommodation not included.',
  'Not covered: missed recalls, not following instructions, accidents/sports, smoking, oral/systemic conditions affecting dental health, unforeseen gum disease/root canal needs, adjustments by other clinics, and no refund policy.',
]

export const team = [
  { name: 'Dr. Patcharin Nanthaekaphong (Dr. Cherry)', role: 'Prosthodontist & Implant', bio: 'DDS (Hons), Mahidol; M.Sc. Prosthodontics, Mahidol; Certificates: Bern/AIC/ITI/3i/Osstem' },
  { name: 'Dr. Pabhinvitch Vipatbovonwong (Dr. Tob)', role: 'Orthodontist', bio: 'DDS, Khon Kaen; M.Sc. Orthodontics, Khon Kaen' },
  { name: 'Dr. Assawinee Thimsang (Dr. Ae)', role: 'Periodontist', bio: 'DDS (Hons), Mahidol; M.Sc. Periodontics, Mahidol; Thai Board' },
  { name: 'Dr. Surpun Srikume (Dr. Nung)', role: 'Endodontist', bio: 'DDS (Hons), Srinakharinwirot; M.Sc. Endodontics' },
  { name: 'Dr. Woradet Phichaiutkrit (Dr. Boy)', role: 'Advanced General Dentistry', bio: 'DDS, Mahidol; M.Sc. General Dentistry, Khon Kaen' },
  { name: 'Dr. Chaichan Sangsirinakagul (Dr. Gui)', role: 'Advanced General Dentistry', bio: 'DDS, Khon Kaen; M.Sc. General Dentistry' },
  { name: 'Dr. Jureeporn Piladist (Dr. Numaoi)', role: 'General Dentistry', bio: 'DDS, Chulalongkorn' },
  { name: 'Dr. Lalita Rutchakitprakarn (Dr. Ann)', role: 'General Dentistry', bio: 'DDS, Thammasat' },
  { name: 'Dr. Chatchai Tharanont (Dr. Chai)', role: 'General Dentistry', bio: 'DDS, Mahidol' },
]
