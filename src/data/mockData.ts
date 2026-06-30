export interface Comment {
  id: string;
  author: string;
  avatarUrl: string;
  content: string;
  timestamp: string;
  role?: string;
}

export interface TimelineEvent {
  status: 'Reported' | 'Verified' | 'Assigned' | 'In Progress' | 'Resolved';
  title: string;
  description: string;
  timestamp: string;
  active: boolean;
}

export interface Issue {
  id: string;
  title: string;
  category: string;
  description: string;
  status: 'Reported' | 'Verified' | 'Assigned' | 'In Progress' | 'Resolved';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  confidence: number;
  location: {
    lat: number;
    lng: number;
    address: string;
    neighborhood: string;
  };
  imageUrl: string;
  reportedBy: string;
  reportedByAvatar: string;
  reportedAt: string;
  upvotes: number;
  verifications: number;
  comments: Comment[];
  timeline: TimelineEvent[];
}

export interface LeaderboardUser {
  id: string;
  rank: number;
  name: string;
  avatarUrl: string;
  points: number;
  badges: ('Community Hero' | 'Local Guardian' | 'Civic Champion')[];
  reportsCount: number;
  verificationsCount: number;
}

export const mockIssues: Issue[] = [
  {
    id: 'issue-101',
    title: 'Severe Pothole on Pine Street',
    category: 'Roads & Infrastructure',
    description: 'A deep pothole has opened up in the middle lane of Pine Street, near the 4th Avenue intersection. It is causing cars to swerve dangerously into the bike lane and has already damaged at least two wheel rims this morning.',
    status: 'In Progress',
    severity: 'High',
    confidence: 0.96,
    location: {
      lat: 37.7749,
      lng: -122.4194,
      address: '425 Pine St, San Francisco, CA 94104',
      neighborhood: 'Financial District'
    },
    imageUrl: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=800&q=80',
    reportedBy: 'Alex Rivera',
    reportedByAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    reportedAt: '2026-06-23T08:30:00Z',
    upvotes: 42,
    verifications: 15,
    timeline: [
      { status: 'Reported', title: 'Issue Reported', description: 'Report submitted via Mobile App by Alex Rivera.', timestamp: 'June 23, 2026 - 08:30 AM', active: true },
      { status: 'Verified', title: 'AI & Community Verified', description: 'AI verified image confidence 96%. 15 neighbors confirmed.', timestamp: 'June 23, 2026 - 09:15 AM', active: true },
      { status: 'Assigned', title: 'Assigned to Public Works', description: 'Assigned to City Maintenance Crew Bravo.', timestamp: 'June 24, 2026 - 10:00 AM', active: true },
      { status: 'In Progress', title: 'Work Order Dispatched', description: 'Crew is scheduled for temporary patching followed by complete resurfacing.', timestamp: 'June 25, 2026 - 02:00 PM', active: true },
      { status: 'Resolved', title: 'Resolution Pending', description: 'Crew is on-site performing repairs.', timestamp: 'Pending', active: false },
    ],
    comments: [
      {
        id: 'c1',
        author: 'Sarah Jenkins',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
        content: 'Almost hit this on my way to work today. Thanks for reporting!',
        timestamp: '2 hours ago'
      },
      {
        id: 'c2',
        author: 'Officer Marcus Vance',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
        content: 'Reported to dispatch. We have placed a warning cone near the pothole for now.',
        timestamp: 'Yesterday',
        role: 'City Official'
      }
    ]
  },
  {
    id: 'issue-102',
    title: 'Broken Streetlight - Oak & Elm',
    category: 'Street Lighting',
    description: 'The street lamp at the corner of Oak St. and Elm St. has been completely dead for three nights. The corner is completely pitch black, making it unsafe for pedestrians and residents walking at night.',
    status: 'Assigned',
    severity: 'Medium',
    confidence: 0.98,
    location: {
      lat: 37.7833,
      lng: -122.4167,
      address: '802 Oak St, San Francisco, CA 94117',
      neighborhood: 'Haight-Ashbury'
    },
    imageUrl: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=800&q=80',
    reportedBy: 'Devon Carter',
    reportedByAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    reportedAt: '2026-06-24T10:15:00Z',
    upvotes: 18,
    verifications: 8,
    timeline: [
      { status: 'Reported', title: 'Issue Reported', description: 'Report submitted by Devon Carter.', timestamp: 'June 24, 2026 - 10:15 AM', active: true },
      { status: 'Verified', title: 'Verified by Community', description: 'Confirmed by 8 local residents.', timestamp: 'June 24, 2026 - 12:00 PM', active: true },
      { status: 'Assigned', title: 'Assigned to Grid Authority', description: 'Assigned to Municipal Light and Power department.', timestamp: 'June 25, 2026 - 09:00 AM', active: true },
      { status: 'In Progress', title: 'Technician Dispatched', description: 'Scheduled for bulb and fixture replacement.', timestamp: 'Pending', active: false },
      { status: 'Resolved', title: 'Resolved', description: 'Fixture replaced.', timestamp: 'Pending', active: false }
    ],
    comments: [
      {
        id: 'c3',
        author: 'Elena Rostova',
        avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
        content: 'This block feels very insecure after 8 PM. Hoping this gets fixed before the weekend.',
        timestamp: '1 day ago'
      }
    ]
  },
  {
    id: 'issue-103',
    title: 'Illegal Trash Dumping in Park Alley',
    category: 'Sanitation & Waste',
    description: 'Large pile of construction debris, old furniture, and several mattresses dumped in the public alleyway behind Jefferson Park. Blocking wheelchair access and attracting rodents.',
    status: 'Reported',
    severity: 'High',
    confidence: 0.92,
    location: {
      lat: 37.7599,
      lng: -122.4368,
      address: '1210 Jefferson Alley, San Francisco, CA 94123',
      neighborhood: 'Marina District'
    },
    imageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=800&q=80',
    reportedBy: 'Marcus Sterling',
    reportedByAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    reportedAt: '2026-06-25T14:20:00Z',
    upvotes: 29,
    verifications: 12,
    timeline: [
      { status: 'Reported', title: 'Issue Reported', description: 'Reported with photos by Marcus Sterling.', timestamp: 'June 25, 2026 - 02:20 PM', active: true },
      { status: 'Verified', title: 'Community Verifying', description: 'Awaiting secondary confirmation.', timestamp: 'Pending', active: false },
      { status: 'Assigned', title: 'Pending Assignment', description: 'Awaiting triage by Sanitation Dept.', timestamp: 'Pending', active: false },
      { status: 'In Progress', title: 'Cleanup Pending', description: 'Will schedule heavy loader truck.', timestamp: 'Pending', active: false },
      { status: 'Resolved', title: 'Resolved', description: 'Debris removed.', timestamp: 'Pending', active: false }
    ],
    comments: []
  },
  {
    id: 'issue-104',
    title: 'Graffiti on Historical Library Wall',
    category: 'Vandalism & Property',
    description: 'Vandalism on the north-facing brick wall of the Historic Carnegie Library. Green spray paint covers about 15 feet of the facade.',
    status: 'Resolved',
    severity: 'Low',
    confidence: 0.89,
    location: {
      lat: 37.7892,
      lng: -122.4018,
      address: '300 Library Way, San Francisco, CA 94102',
      neighborhood: 'Downtown'
    },
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    reportedBy: 'Chloe Zhao',
    reportedByAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    reportedAt: '2026-06-20T09:00:00Z',
    upvotes: 35,
    verifications: 22,
    timeline: [
      { status: 'Reported', title: 'Reported', description: 'Reported by Chloe Zhao.', timestamp: 'June 20, 2026 - 09:00 AM', active: true },
      { status: 'Verified', title: 'Verified', description: 'Verified by AI & 22 users.', timestamp: 'June 20, 2026 - 10:15 AM', active: true },
      { status: 'Assigned', title: 'Assigned to Graffiti Abatement', description: 'Work order sent to Special Projects team.', timestamp: 'June 21, 2026 - 08:00 AM', active: true },
      { status: 'In Progress', title: 'Cleaning Active', description: 'Pressure washing and brick safe chemical removal.', timestamp: 'June 22, 2026 - 11:00 AM', active: true },
      { status: 'Resolved', title: 'Resolved', description: 'Wall restored to original condition. Protective anti-graffiti sealant applied.', timestamp: 'June 23, 2026 - 04:00 PM', active: true }
    ],
    comments: [
      {
        id: 'c4',
        author: 'Director Arthur Pendelton',
        avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
        content: 'Deeply appreciate the swift response. The pressure washing team did a fantastic job preserving the masonry.',
        timestamp: '2 days ago',
        role: 'City Official'
      }
    ]
  },
  {
    id: 'issue-105',
    title: 'Flooded Pedestrian Underpass',
    category: 'Water & Drainage',
    description: 'Blocked drain has caused significant accumulation of water (about 8 inches deep) in the pedestrian underpass below the freeway, rendering the path completely unusable for commuters.',
    status: 'In Progress',
    severity: 'Critical',
    confidence: 0.97,
    location: {
      lat: 37.7654,
      lng: -122.4215,
      address: '1400 Division St, San Francisco, CA 94103',
      neighborhood: 'Mission District'
    },
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    reportedBy: 'Jordan Miller',
    reportedByAvatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=150&q=80',
    reportedAt: '2026-06-25T07:10:00Z',
    upvotes: 56,
    verifications: 28,
    timeline: [
      { status: 'Reported', title: 'Critical Issue Logged', description: 'Water build-up blocking vital walking path.', timestamp: 'June 25, 2026 - 07:10 AM', active: true },
      { status: 'Verified', title: 'Verified High Priority', description: 'Confirmed by multiple commuter scans.', timestamp: 'June 25, 2026 - 07:45 AM', active: true },
      { status: 'Assigned', title: 'Emergency Dispatch', description: 'Emergency pump truck sent from Sewer & Water Dept.', timestamp: 'June 25, 2026 - 08:30 AM', active: true },
      { status: 'In Progress', title: 'Pumping & Clearing Drains', description: 'Crews are on-site pumping water and clearing storm drain debris.', timestamp: 'June 25, 2026 - 11:30 AM', active: true },
      { status: 'Resolved', title: 'Resolved', description: 'Drain cleared and fully dried.', timestamp: 'Pending', active: false }
    ],
    comments: [
      {
        id: 'c5',
        author: 'Jordan Miller',
        avatarUrl: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=150&q=80',
        content: 'Thanks for rushing out. People were literally walking on the freeway shoulder to bypass this!',
        timestamp: '4 hours ago'
      }
    ]
  }
];

export const mockLeaderboard: LeaderboardUser[] = [
  {
    id: 'u1',
    rank: 1,
    name: 'Sarah Jenkins',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    points: 1250,
    badges: ['Community Hero', 'Civic Champion'],
    reportsCount: 38,
    verificationsCount: 245
  },
  {
    id: 'u2',
    rank: 2,
    name: 'Marcus Sterling',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    points: 980,
    badges: ['Local Guardian', 'Civic Champion'],
    reportsCount: 22,
    verificationsCount: 184
  },
  {
    id: 'u3',
    rank: 3,
    name: 'Elena Rostova',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    points: 840,
    badges: ['Community Hero'],
    reportsCount: 15,
    verificationsCount: 156
  },
  {
    id: 'u4',
    rank: 4,
    name: 'Devon Carter',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    points: 790,
    badges: ['Local Guardian'],
    reportsCount: 19,
    verificationsCount: 120
  },
  {
    id: 'u5',
    rank: 5,
    name: 'Chloe Zhao',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    points: 620,
    badges: ['Civic Champion'],
    reportsCount: 14,
    verificationsCount: 88
  }
];

export const mockCategories = [
  { name: 'Roads & Infrastructure', icon: 'Construction', count: 18, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/30' },
  { name: 'Street Lighting', icon: 'Lightbulb', count: 12, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30' },
  { name: 'Sanitation & Waste', icon: 'Trash2', count: 25, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' },
  { name: 'Water & Drainage', icon: 'Droplets', count: 8, color: 'text-sky-500 bg-sky-50 dark:bg-sky-950/30' },
  { name: 'Vandalism & Property', icon: 'Paintbrush', count: 14, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/30' },
  { name: 'Parks & Trees', icon: 'Trees', count: 9, color: 'text-green-500 bg-green-50 dark:bg-green-950/30' },
];

export const mockAnalytics = {
  summary: {
    totalReports: 1420,
    resolutionRate: 84.5,
    avgResolutionHours: 36,
    activeIssues: 78
  },
  issueTrend: [
    { month: 'Jan', reports: 120, resolved: 95 },
    { month: 'Feb', reports: 150, resolved: 130 },
    { month: 'Mar', reports: 180, resolved: 160 },
    { month: 'Apr', reports: 220, resolved: 190 },
    { month: 'May', reports: 260, resolved: 210 },
    { month: 'Jun', reports: 310, resolved: 260 }
  ],
  categoryDistribution: [
    { name: 'Sanitation', value: 35 },
    { name: 'Roads', value: 25 },
    { name: 'Lighting', value: 15 },
    { name: 'Vandalism', value: 13 },
    { name: 'Water/Drainage', value: 12 }
  ],
  resolutionProgress: {
    reported: 12,
    verified: 20,
    assigned: 18,
    inProgress: 28,
    resolved: 1342
  }
};
