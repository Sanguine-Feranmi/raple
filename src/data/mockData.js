const toPoints = (arr) => arr.map((v, i) => ({ i, v }));

export const statCards = [
  {
    title: 'Active Visitors', value: '157,367',
    trend: '+6.7% Increase', trendDir: 'up',
    chartType: 'bar', chartColor: '#3B82F6',
    chartData: toPoints([6, 9, 5, 11, 8, 13, 7, 10, 14, 9, 12, 16]),
  },
  {
    title: 'Visitor Per Minute', value: '9,741',
    trend: '↓13.5% Decrease', trendDir: 'down',
    chartType: 'dual', chartColor: '#10B981',
    chartData: toPoints([12, 9, 14, 8, 15, 10, 13, 7, 16, 11, 14, 9]),
    chartColor2: { color: '#EF4444', data: toPoints([14, 11, 9, 13, 8, 12, 7, 10, 6, 9, 5, 8]) },
  },
  {
    title: 'Conversion Rate', value: '9.73%',
    trend: '+3.5% Increase', trendDir: 'up',
    chartType: 'bar', chartColor: '#F59E0B',
    chartData: toPoints([5, 8, 6, 10, 7, 12, 9, 11, 8, 13, 10, 14]),
  },
  {
    title: 'Bounce Rate', value: '81.94%',
    trend: '+1.1% Increase', trendDir: 'up',
    chartType: 'area', chartColor: '#10B981',
    chartData: toPoints([4, 7, 5, 9, 6, 11, 8, 13, 10, 15, 12, 17]),
  },
];

export const userOverviewData = [
  { date: 'Nov 01', users: 800 },
  { date: 'Nov 02', users: 1200 },
  { date: 'Nov 03', users: 950 },
  { date: 'Nov 04', users: 2400 },
  { date: 'Nov 05', users: 1800 },
  { date: 'Nov 06', users: 1400 },
  { date: 'Nov 07', users: 1200 },
  { date: 'Nov 08', users: 3200 },
  { date: 'Nov 09', users: 4100 },
  { date: 'Nov 10', users: 8000 },
  { date: 'Nov 11', users: 6200 },
  { date: 'Nov 12', users: 5100 },
  { date: 'Nov 13', users: 3200 },
  { date: 'Nov 14', users: 7400 },
  { date: 'Nov 15', users: 11000 },
  { date: 'Nov 16', users: 18000 },
  { date: 'Nov 17', users: 14000 },
  { date: 'Nov 18', users: 9500 },
  { date: 'Nov 19', users: 9000 },
  { date: 'Nov 20', users: 42000 },
  { date: 'Nov 21', users: 31000 },
  { date: 'Nov 22', users: 22000 },
  { date: 'Nov 23', users: 15000 },
  { date: 'Nov 24', users: 19000 },
  { date: 'Nov 25', users: 24000 },
  { date: 'Nov 26', users: 28000 },
  { date: 'Nov 27', users: 21000 },
  { date: 'Nov 28', users: 17000 },
  { date: 'Nov 29', users: 13000 },
  { date: 'Nov 30', users: 11000 },
];

export const mostVisitedPages = [
  { name: 'Request a Quote', color: '#3B82F6', value: 54, users: '547,914', bounce: '81.94%' },
  { name: 'Career',          color: '#F97316', value: 27, users: '547,914', bounce: '81.94%' },
  { name: 'Work',            color: '#EF4444', value: 19, users: '547,914', bounce: '81.94%' },
];

export const browserData = [
  { name: 'Chrome',  pct: '54%', color: '#4285F4', init: 'C' },
  { name: 'Firefox', pct: '23%', color: '#FF7139', init: 'F' },
  { name: 'Edge',    pct: '19%', color: '#0078D7', init: 'E' },
  { name: 'Brave',   pct: '11%', color: '#FB542B', init: 'B' },
  { name: 'Safari',  pct: '7%',  color: '#1C9BEF', init: 'S' },
  { name: 'Opera',   pct: '3%',  color: '#FF1B2D', init: 'O' },
];

export const locationData = [
  { flag: '🇺🇸', name: 'USA',    pct: '54%', users: '5,761,687' },
  { flag: '🇨🇳', name: 'China',  pct: '31%', users: '698,723' },
  { flag: '🇷🇺', name: 'Russia', pct: '19%', users: '68,412' },
];

export const deviceData = [
  { name: 'Computer',     info: '54% · 5,761,687 Users', trend: '↑1.2% Increase', up: true },
  { name: 'Laptop',       info: '23% · 698,723 Users',   trend: '↓2.1% Decrease', up: false },
  { name: 'Tablet',       info: '19% · 68,412 Users',    trend: '↑1.7% Increase', up: true },
  { name: 'Mobile Phone', info: '11% · 16,716 Users',    trend: '↑2.9% Increase', up: true },
];

export const socialMediaData = [
  { name: 'Facebook',  color: '#1877F2', visitors: '1,234,567', followers: '8,901,234', abbr: 'f' },
  { name: 'Twitter',   color: '#1DA1F2', visitors: '987,654',   followers: '5,678,901', abbr: 't' },
  { name: 'LinkedIn',  color: '#0A66C2', visitors: '654,321',   followers: '3,456,789', abbr: 'in' },
  { name: 'Instagram', color: '#E1306C', visitors: '543,210',   followers: '9,012,345', abbr: 'ig' },
  { name: 'Dribbble',  color: '#EA4C89', visitors: '234,567',   followers: '1,234,567', abbr: 'db' },
  { name: 'Behance',   color: '#1769FF', visitors: '123,456',   followers: '890,123',   abbr: 'be' },
  { name: 'Pinterest', color: '#E60023', visitors: '98,765',    followers: '456,789',   abbr: 'p' },
];

export const osData = [
  { name: 'Windows', category: 'Computer & Laptop', usage: '57% · 68,412 Users', bg: '#0078D4', abbr: 'W' },
  { name: 'macOS',   category: 'Computer & Laptop', usage: '23% · 27,543 Users', bg: '#555555', abbr: 'M' },
  { name: 'iOS',     category: 'Mobile & Tablet',   usage: '11% · 13,201 Users', bg: '#1C9BEF', abbr: 'i' },
  { name: 'Android', category: 'Mobile & Tablet',   usage: '19% · 22,789 Users', bg: '#3DDC84', abbr: 'A' },
  { name: 'Ubuntu',  category: 'Computer & Laptop', usage: '6% · 7,192 Users',   bg: '#E95420', abbr: 'U' },
  { name: 'Linux',   category: 'Computer & Laptop', usage: '4% · 4,794 Users',   bg: '#FCC624', abbr: 'L' },
];

export const notifications = [
  {
    id: 1,
    type: 'success',
    message: 'This is a success notification.',
    timestamp: '5 min ago',
  },
  {
    id: 2,
    type: 'avatar',
    avatarUrl: '/avatars/kevin.jpg',
    message: 'Kevin Mention you in "UX Design Proc..."',
    timestamp: '1 day ago',
  },
  {
    id: 3,
    type: 'warning',
    message: 'This is you lasst waring',
    timestamp: '2 days ago',
  },
  {
    id: 4,
    type: 'avatar',
    avatarUrl: '/avatars/janny.jpg',
    message: 'Janny invited you in events in calender',
    timestamp: '5 days ago',
  },
  {
    id: 5,
    type: 'update',
    message: 'Your pricing plan is updated',
    timestamp: '1 week ago',
  },
];
