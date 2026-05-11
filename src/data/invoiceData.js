const names = [
  'Wade Warren','Cameron Williamson','Annette Black','Brooklyn Simmons',
  'Albert Flores','Guy Hawkins','Esther Howard','Dianne Russell',
  'Bessie Cooper','Ronald Richards','Leslie Alexander','Kristin Watson',
];
const flags = ['🇬🇧','🇩🇪','🇵🇱','🇦🇺','🇭🇺','🇦🇹','🇸🇪','🇵🇹','🇨🇿','🇳🇱','🇷🇴','🇫🇷'];

export const invoiceData = Array.from({ length: 12 }, (_, i) => ({
  id:       i + 1,
  no:       'EKG464SJFN17',
  subject:  'Design Works',
  client:   { name: names[i], flag: flags[i] },
  vatNo:    '87956621',
  date:     '15 Dec, 2017',
  status:   i < 2 ? 'Pending' : 'Paid',
  price:    '$887.00',
  selected: i === 3,
}));

export const lineItems = [
  { name: 'Logo Creation', description: 'Logo and business cards design', qty: 1, unit: '$1,800.00', amount: '$1,800.00' },
  { name: 'Logo Creation', description: 'Logo and business cards design', qty: 1, unit: '$1,800.00', amount: '$1,800.00' },
];
