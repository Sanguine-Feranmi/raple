export const profileUser = {
  name:   'Kevin Gilbert',
  title:  'Software Engineer',
  avatar: '/avatars/kevin.jpg',
  stats: [
    { value: '$95,400', label: 'Total Balance'    },
    { value: '3,475',   label: 'Board Card'       },
    { value: '63,867',  label: 'Calender Events'  },
  ],
  email:    'kevin.gilbert@example.com',
  phone:    '+1 (555) 000-0000',
  location: 'New York, USA',
  bio: 'In lobortis fermentum venenatis. Phasellus orci libero, feugiat et velit non, sagittis feugiat eros. In placerat risus vitae est faucibus, in laoreet enim rutrum.',
  details: [
    { label: 'Full Name',   value: 'Kevin Gilbert'       },
    { label: 'Nick Name',   value: 'Kevin'               },
    { label: 'Birthday',    value: '24 July, 1995'       },
    { label: 'Age',         value: '26 Years'            },
    { label: 'Address',     value: 'New York, USA'       },
    { label: 'Language',    value: 'English'             },
  ],
  socials: [
    { name: 'Facebook',  color: '#1D4ED8' },
    { name: 'LinkedIn',  color: '#1E40AF' },
    { name: 'Twitter',   color: '#38BDF8' },
    { name: 'Instagram', color: '#EC4899' },
  ],
};

export const chartData = [
  { month: 'Jan', value: 30  },
  { month: 'Feb', value: 55  },
  { month: 'Mar', value: 40  },
  { month: 'Apr', value: 70  },
  { month: 'May', value: 45  },
  { month: 'Jun', value: 80  },
  { month: 'Jul', value: 60  },
  { month: 'Aug', value: 90  },
  { month: 'Sep', value: 75  },
  { month: 'Oct', value: 100 },
  { month: 'Nov', value: 85  },
  { month: 'Dec', value: 95  },
];

export const activityFeed = [
  {
    id: 1,
    avatar: '/avatars/kevin.jpg',
    text: 'Kevin Gilbert created 3 new events in Calendar with Urgent Label.',
    time: 'Just now',
    taskCards: [
      { label: 'Urgents', title: 'Meeting with UI/UX Team to manage our upcoming projects & task.',   assignee: 'Kevin Gilbert', time: '14 Nov, 2021, 9:30 PM to 11:00 PM', members: ['/avatars/1.jpg', '/avatars/2.jpg'] },
      { label: 'Urgents', title: 'Relik - Project UX Research & Plans',                               assignee: 'Kevin Gilbert', time: '14 Nov, 2021, 9:30 PM to 11:00 PM', members: [] },
      { label: 'Urgents', title: 'Relik - Project User Interview, User Flow and User Persona.',        assignee: 'Kevin Gilbert', time: '',                                   members: ['/avatars/3.jpg'] },
    ],
  },
  {
    id: 2,
    avatar: '/avatars/kevin.jpg',
    text: 'Kevin Gilbert created new card in Kanban Board with High Priority Label.',
    time: '10 min ago',
    meta: '9+ Sub-task · 3 Attach file',
    taskCards: [],
  },
];
