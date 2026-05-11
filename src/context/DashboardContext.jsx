import { createContext, useContext, useState, useCallback } from 'react';

const DashboardContext = createContext();

const toPoints = (arr) => arr.map((v, i) => ({ i, v }));
const zeroPts  = () => toPoints(Array(12).fill(0));

const STAT_SCHEMA = [
  { title: 'Active Visitors',    chartType: 'bar',  chartColor: '#3B82F6', chartColor2: null },
  { title: 'Visitor Per Minute', chartType: 'dual', chartColor: '#10B981', chartColor2: { color: '#EF4444', data: zeroPts() } },
  { title: 'Conversion Rate',    chartType: 'bar',  chartColor: '#F59E0B', chartColor2: null },
  { title: 'Bounce Rate',        chartType: 'area', chartColor: '#10B981', chartColor2: null },
];

const SOCIAL_SCHEMA = [
  { name: 'Facebook',  color: '#1877F2', abbr: 'f'  },
  { name: 'Twitter',   color: '#1DA1F2', abbr: 't'  },
  { name: 'LinkedIn',  color: '#0A66C2', abbr: 'in' },
  { name: 'Instagram', color: '#E1306C', abbr: 'ig' },
  { name: 'Dribbble',  color: '#EA4C89', abbr: 'db' },
  { name: 'Behance',   color: '#1769FF', abbr: 'be' },
  { name: 'Pinterest', color: '#E60023', abbr: 'p'  },
];

const OS_SCHEMA = [
  { name: 'Windows', category: 'Computer & Laptop', bg: '#0078D4', abbr: 'W' },
  { name: 'macOS',   category: 'Computer & Laptop', bg: '#555555', abbr: 'M' },
  { name: 'iOS',     category: 'Mobile & Tablet',   bg: '#1C9BEF', abbr: 'i' },
  { name: 'Android', category: 'Mobile & Tablet',   bg: '#3DDC84', abbr: 'A' },
  { name: 'Ubuntu',  category: 'Computer & Laptop', bg: '#E95420', abbr: 'U' },
  { name: 'Linux',   category: 'Computer & Laptop', bg: '#FCC624', abbr: 'L' },
];

const BROWSER_SCHEMA = [
  { name: 'Chrome',  color: '#4285F4', init: 'C' },
  { name: 'Firefox', color: '#FF7139', init: 'F' },
  { name: 'Edge',    color: '#0078D7', init: 'E' },
  { name: 'Brave',   color: '#FB542B', init: 'B' },
  { name: 'Safari',  color: '#1C9BEF', init: 'S' },
  { name: 'Opera',   color: '#FF1B2D', init: 'O' },
];

const LOCATION_SCHEMA = [
  { flag: '🇺🇸', name: 'USA'   },
  { flag: '🇨🇳', name: 'China' },
  { flag: '🇷🇺', name: 'Russia'},
];

const DEVICE_SCHEMA = [
  { name: 'Computer',     up: true  },
  { name: 'Laptop',       up: false },
  { name: 'Tablet',       up: true  },
  { name: 'Mobile Phone', up: true  },
];

const PAGE_COLORS = ['#3B82F6', '#F97316', '#EF4444'];

function makeZeroStats() {
  return STAT_SCHEMA.map(s => ({
    ...s,
    value:     '0',
    trend:     '+0.0%',
    trendDir:  'up',
    chartData: zeroPts(),
    chartColor2: s.chartColor2
      ? { ...s.chartColor2, data: zeroPts() }
      : null,
  }));
}

function makeZeroOverview() {
  return Array.from({ length: 30 }, (_, i) => ({
    date: `Day ${i + 1}`,
    users: 0,
  }));
}

function makeZeroPages() {
  return [
    { name: 'Request a Quote', color: PAGE_COLORS[0], value: 0, users: '0', bounce: '0%' },
    { name: 'Career',          color: PAGE_COLORS[1], value: 0, users: '0', bounce: '0%' },
    { name: 'Work',            color: PAGE_COLORS[2], value: 0, users: '0', bounce: '0%' },
  ];
}

function makeZeroSocial() {
  return SOCIAL_SCHEMA.map(s => ({ ...s, visitors: '0', followers: '0' }));
}

function makeZeroBrowsers() {
  return BROWSER_SCHEMA.map(b => ({ ...b, pct: '0%' }));
}

function makeZeroLocations() {
  return LOCATION_SCHEMA.map(l => ({ ...l, pct: '0%', users: '0' }));
}

function makeZeroDevices() {
  return DEVICE_SCHEMA.map(d => ({ ...d, info: '0% · 0 Users', trend: '↑0.0%' }));
}

function makeZeroOS() {
  return OS_SCHEMA.map(o => ({ ...o, usage: '0% · 0 Users' }));
}

export function DashboardProvider({ children }) {
  const [statCards,       setStatCards]       = useState(makeZeroStats);
  const [userOverview,    setUserOverview]     = useState(makeZeroOverview);
  const [mostVisited,     setMostVisited]      = useState(makeZeroPages);
  const [socialMedia,     setSocialMedia]      = useState(makeZeroSocial);
  const [browsers,        setBrowsers]         = useState(makeZeroBrowsers);
  const [locations,       setLocations]        = useState(makeZeroLocations);
  const [devices,         setDevices]          = useState(makeZeroDevices);
  const [osData,          setOsData]           = useState(makeZeroOS);
  const [notifications,   setNotifications]    = useState([]);
  const [pageViews,       setPageViews]        = useState(0);
  const [activeVisitors,  setActiveVisitors]   = useState(0);

  // Track a page view — increments active visitors stat and overview
  const trackPageView = useCallback(() => {
    setPageViews(n => n + 1);
    setActiveVisitors(n => {
      const next = n + 1;
      setStatCards(prev => prev.map((c, i) =>
        i === 0
          ? { ...c, value: next.toLocaleString(), chartData: [...c.chartData.slice(1), { i: c.chartData.length, v: next % 20 }] }
          : c
      ));
      setUserOverview(prev => {
        const copy = [...prev];
        copy[copy.length - 1] = { ...copy[copy.length - 1], users: copy[copy.length - 1].users + 1 };
        return copy;
      });
      return next;
    });
  }, []);

  // Push a new notification
  const pushNotification = useCallback((notif) => {
    setNotifications(prev => [{ id: Date.now(), ...notif }, ...prev]);
  }, []);

  // Dismiss one notification
  const dismissNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  // Clear all notifications
  const clearNotifications = useCallback(() => setNotifications([]), []);

  return (
    <DashboardContext.Provider value={{
      statCards,       setStatCards,
      userOverview,    setUserOverview,
      mostVisited,     setMostVisited,
      socialMedia,     setSocialMedia,
      browsers,        setBrowsers,
      locations,       setLocations,
      devices,         setDevices,
      osData,          setOsData,
      notifications,   pushNotification, dismissNotification, clearNotifications,
      pageViews,       activeVisitors,   trackPageView,
    }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  return useContext(DashboardContext);
}
