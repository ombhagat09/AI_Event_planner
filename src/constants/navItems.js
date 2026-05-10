// src/constants/navItems.js
export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'events', label: 'My Events', icon: 'CalendarDays' },
  { id: 'ai-planner', label: 'AI Planner', icon: 'Sparkles' },
  { id: 'timeline', label: 'Timeline', icon: 'Clock' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'tasks', label: 'Tasks', icon: 'CheckSquare' },
  { id: 'schedule', label: 'Schedule', icon: 'CalendarClock' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
]

export const upcomingEvents = [
  {
    id: 1,
    title: 'Tech Summit 2026',
    date: 'May 15, 2026',
    time: '09:00 AM',
    location: 'Grand Ballroom A',
    status: 'confirmed',
    capacity: 85,
    color: 'emerald',
  },
  {
    id: 2,
    title: 'Product Launch Gala',
    date: 'May 22, 2026',
    time: '06:00 PM',
    location: 'Rooftop Venue',
    status: 'planning',
    capacity: 62,
    color: 'sky',
  },
  {
    id: 3,
    title: 'Annual Board Meeting',
    date: 'Jun 1, 2026',
    time: '10:00 AM',
    location: 'Conference Hall B',
    status: 'pending',
    capacity: 40,
    color: 'violet',
  },
]

export const analyticsData = [
  { label: 'Total Events', value: '48', change: '+12%', icon: 'CalendarDays', trend: 'up' },
  { label: 'Attendees', value: '3,240', change: '+8.5%', icon: 'Users', trend: 'up' },
  { label: 'AI Suggestions Used', value: '126', change: '+24%', icon: 'Sparkles', trend: 'up' },
  { label: 'Tasks Completed', value: '91%', change: '+3%', icon: 'CheckCircle2', trend: 'up' },
]

export const tasks = [
  { id: 1, label: 'Book venue for Tech Summit', done: true, priority: 'high' },
  { id: 2, label: 'Send invitations to speakers', done: true, priority: 'high' },
  { id: 3, label: 'Finalize catering menu', done: false, priority: 'medium' },
  { id: 4, label: 'Set up registration portal', done: false, priority: 'high' },
  { id: 5, label: 'Coordinate AV equipment', done: false, priority: 'low' },
  { id: 6, label: 'Prepare event run sheet', done: false, priority: 'medium' },
]

export const timelineItems = [
  { time: '08:00 AM', title: 'Venue Setup & Registration', team: 'Logistics Team', status: 'done' },
  { time: '09:00 AM', title: 'Welcome Address & Keynote', team: 'Content Team', status: 'done' },
  { time: '10:30 AM', title: 'Panel Discussion: AI in Events', team: 'Program Team', status: 'active' },
  { time: '12:00 PM', title: 'Networking Lunch', team: 'Catering Team', status: 'upcoming' },
  { time: '01:30 PM', title: 'Breakout Sessions', team: 'Program Team', status: 'upcoming' },
  { time: '03:30 PM', title: 'Product Demo Showcase', team: 'Tech Team', status: 'upcoming' },
  { time: '05:00 PM', title: 'Closing Remarks & Awards', team: 'Executive Team', status: 'upcoming' },
]

export const aiSuggestions = [
  'Consider adding a live Q&A session after the keynote to boost engagement by ~34%',
  'Based on similar events, a 15-minute buffer between sessions reduces overruns by 60%',
  'Rooftop venue historically peaks at 180 capacity — current booking is within safe limits',
  'Adding hybrid streaming could expand reach to 2,400+ remote attendees',
]
