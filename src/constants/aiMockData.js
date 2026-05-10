// src/constants/aiMockData.js

// ─── Dynamic Suggestions ─────────────────────────────────────────────────────
export const suggestionSets = {
  default: [
    'Consider adding a live Q&A session after the keynote to boost engagement by ~34%',
    'Based on similar events, a 15-min buffer between sessions reduces overruns by 60%',
    'Rooftop venue historically peaks at 180 capacity — current booking is within safe limits',
    'Adding hybrid streaming could expand reach to 2,400+ remote attendees',
    'Send personalized reminder emails 48 hrs before — open rates jump to 72%',
    'Assign a dedicated Slack channel for real-time team coordination on event day',
  ],
  venue: [
    'Grand Ballroom A has 18% cancellation rate in May — request a penalty waiver clause',
    'Rooftop Venue requires weather-contingency plan; indoor backup recommended',
    'Off-peak Tuesday/Wednesday bookings average 22% cheaper for comparable spaces',
    'Request floor plan CAD files early for AV & seating layout planning',
    "Check venue's catering exclusivity clause — external vendors can cut costs by 30%",
  ],
  speakers: [
    'Book keynote speakers 8–12 weeks out; top names fill up by week 6',
    'Offer speaker green-room access + dedicated A/V test slot to reduce day-of friction',
    'Virtual backup slot for remote speakers reduces no-show risk by 85%',
    'Speakers with LinkedIn 10k+ followers drive avg 14% more registrations when promoted',
    'Provide slide template with brand guidelines 2 weeks prior for visual consistency',
  ],
  budget: [
    'AI-optimized budgets for 200-person events average $42k — you\'re 8% below median',
    'Catering typically consumes 35% of event budget; negotiate per-head pricing early',
    'AV equipment rental vs. in-house can save $2,400 for events under 300 attendees',
    'Early-bird registration discounts historically increase ticket revenue by 19%',
    'Sponsorship tiers: Platinum $10k, Gold $5k, Silver $2.5k is the industry standard',
  ],
  hybrid: [
    'Hybrid events see 2.8× attendance vs in-person only when streaming is promoted',
    'Use a dedicated virtual host to guide remote attendees through the agenda',
    'Interactive polls & live Q&A boost remote engagement scores from 42% to 78%',
    'Stream at 1080p with 2-camera fallback; buffering > 3s causes 60% drop-off',
    'Time-zone distribution: schedule key sessions 10 AM–12 PM EST for max global reach',
  ],
  timeline: [
    '15-min session buffers reduce schedule overruns by 60% based on 500+ event data',
    'Place networking breaks after high-energy keynotes for natural conversation flow',
    'Lunch duration sweet spot: 45–60 min — shorter causes rushed networking',
    'Morning slots (9–11 AM) show 23% higher engagement scores than afternoon',
    'Final 30 min for open Q&A significantly increases post-event NPS scores',
  ],
}

// ─── Prompt-aware Response Engine ────────────────────────────────────────────
export const aiResponseMap = [
  {
    keywords: ['product launch', 'launch event', '200', 'launch'],
    response: {
      summary: 'Here\'s your AI-optimized plan for a 200-person product launch:',
      insights: [
        { icon: '🗓️', label: 'Optimal Date', value: 'Tuesday–Thursday, 10 AM–3 PM window maximizes attendance by 31%' },
        { icon: '📍', label: 'Venue', value: 'Grand Ballroom A (confirmed available May 22–28) — fits 240 comfortably' },
        { icon: '🎤', label: 'Agenda', value: '30-min keynote → 20-min demo → 15-min Q&A → 45-min networking lunch' },
        { icon: '📣', label: 'Promotion', value: 'Launch invite campaign 6 weeks prior — target 280 invites for 200 RSVPs' },
        { icon: '💡', label: 'AI Tip', value: 'Add a live product demo station — increases purchase intent by 47%' },
      ],
      actions: ['Save Plan', 'Apply to Event', 'Export PDF', 'Add to Timeline'],
      suggestionKey: 'venue',
    },
  },
  {
    keywords: ['keynote', 'speaker', 'find speaker', 'speakers', 'june'],
    response: {
      summary: 'Speaker recommendations for your June keynote:',
      insights: [
        { icon: '⭐', label: 'Top Match', value: 'Dr. Aisha Mehta — AI & Future of Work, 98% audience satisfaction score' },
        { icon: '🎙️', label: 'Tech Pick', value: 'Marco Chen — Product Strategy @ Scale, 47k LinkedIn followers' },
        { icon: '🌍', label: 'Diversity Pick', value: 'Priya Sundaram — Inclusive Leadership, TEDx speaker (2.1M views)' },
        { icon: '📅', label: 'Availability', value: 'All 3 have confirmed June 5–20 availability — book by May 18' },
        { icon: '💰', label: 'Budget', value: 'Combined speaker fees: ~$18,000. Green-room + AV test slot required' },
      ],
      actions: ['Book Speakers', 'Save to Contacts', 'Copy List', 'Share'],
      suggestionKey: 'speakers',
    },
  },
  {
    keywords: ['timeline', 'schedule', 'optimize', 'agenda', 'session'],
    response: {
      summary: 'AI-optimized event timeline recommendations:',
      insights: [
        { icon: '⏱️', label: 'Buffer Rule', value: '15-min buffers between sessions reduce overruns by 60%' },
        { icon: '🌅', label: 'Peak Slot', value: '9–11 AM morning sessions show 23% higher engagement scores' },
        { icon: '🍽️', label: 'Lunch Window', value: '45–60 min lunch is the sweet spot — shorter causes rushed networking' },
        { icon: '🔋', label: 'Energy Mapping', value: 'Place interactive workshops after lunch to combat afternoon energy dip' },
        { icon: '🏁', label: 'Closing', value: 'Reserve final 30 min for open Q&A — significantly boosts post-event NPS' },
      ],
      actions: ['Apply to Timeline', 'Save Plan', 'Export Schedule', 'Share'],
      suggestionKey: 'timeline',
    },
  },
  {
    keywords: ['hybrid', 'virtual', 'remote', 'streaming', 'online'],
    response: {
      summary: 'Hybrid event setup recommendations:',
      insights: [
        { icon: '📡', label: 'Platform', value: 'Hopin or Zoom Webinar — supports 2,400+ concurrent remote attendees' },
        { icon: '🎥', label: 'Stream Quality', value: '1080p with dual-camera failover; test 72 hrs before go-live' },
        { icon: '🌐', label: 'Reach Boost', value: 'Hybrid format increases total attendance by 2.8× vs in-person only' },
        { icon: '🤝', label: 'Engagement', value: 'Live polls + Q&A boost remote engagement from 42% → 78%' },
        { icon: '🕐', label: 'Time Zone', value: 'Schedule key sessions 10 AM–12 PM EST for maximum global coverage' },
      ],
      actions: ['Setup Hybrid Plan', 'Save Plan', 'Copy Setup Guide', 'Apply to Event'],
      suggestionKey: 'hybrid',
    },
  },
  {
    keywords: ['budget', 'cost', 'price', 'spend', 'money', 'cheap', 'expensive', 'save'],
    response: {
      summary: 'AI budget analysis and cost optimization:',
      insights: [
        { icon: '💰', label: 'Benchmark', value: 'AI-optimized 200-person events average $42k — industry median' },
        { icon: '🍽️', label: 'Catering', value: '35% of budget typically goes to F&B — negotiate per-head pricing early' },
        { icon: '🎚️', label: 'AV Savings', value: 'Rental vs in-house AV can save $2,400 for events under 300 attendees' },
        { icon: '🎟️', label: 'Revenue', value: 'Early-bird pricing increases ticket revenue by 19% on average' },
        { icon: '🤝', label: 'Sponsorship', value: 'Platinum $10k / Gold $5k / Silver $2.5k — 3 tiers fills budget gaps fast' },
      ],
      actions: ['Save Budget Plan', 'Export to Sheet', 'Apply Savings', 'Share'],
      suggestionKey: 'budget',
    },
  },
]

// ─── Fallback / Generic Response ────────────────────────────────────────────
export const fallbackResponse = {
  summary: 'Here are my AI recommendations based on your query:',
  insights: [
    { icon: '🗓️', label: 'Timing', value: 'Schedule 10 AM–2 PM on weekdays for maximum attendance rates' },
    { icon: '📍', label: 'Venue', value: 'Book 8–10 weeks in advance — prime venues fill up fast in peak season' },
    { icon: '📣', label: 'Marketing', value: 'Start promotion 6 weeks out; personalized email reminders at 48 hrs' },
    { icon: '🌐', label: 'Hybrid Option', value: 'Adding virtual streaming increases reach by ~40% with minimal extra cost' },
    { icon: '✅', label: 'Checklist', value: 'Use Lumina\'s AI task generator to auto-build your event checklist' },
  ],
  actions: ['Save Plan', 'Apply to Event', 'Export PDF', 'Add to Tasks'],
  suggestionKey: 'default',
}

// ─── Action button configs ────────────────────────────────────────────────────
export const actionConfig = {
  'Save Plan':        { icon: '💾', color: 'emerald',  toast: 'Plan saved to My Plans!' },
  'Apply to Event':   { icon: '📌', color: 'sky',      toast: 'Applied to Tech Summit 2026!' },
  'Export PDF':       { icon: '📄', color: 'violet',   toast: 'Exported as PDF!' },
  'Add to Timeline':  { icon: '🕐', color: 'amber',    toast: 'Added to event timeline!' },
  'Book Speakers':    { icon: '🎤', color: 'emerald',  toast: 'Speaker booking request sent!' },
  'Save to Contacts': { icon: '👤', color: 'sky',      toast: 'Saved to Contacts!' },
  'Copy List':        { icon: '📋', color: 'slate',    toast: 'Copied to clipboard!' },
  'Share':            { icon: '🔗', color: 'violet',   toast: 'Share link copied!' },
  'Apply to Timeline':{ icon: '📌', color: 'emerald',  toast: 'Timeline updated!' },
  'Export Schedule':  { icon: '📄', color: 'sky',      toast: 'Schedule exported!' },
  'Setup Hybrid Plan':{ icon: '📡', color: 'emerald',  toast: 'Hybrid plan saved!' },
  'Copy Setup Guide': { icon: '📋', color: 'slate',    toast: 'Copied to clipboard!' },
  'Export to Sheet':  { icon: '📊', color: 'emerald',  toast: 'Exported to spreadsheet!' },
  'Apply Savings':    { icon: '💡', color: 'amber',    toast: 'Budget tips applied!' },
  'Save Budget Plan': { icon: '💾', color: 'violet',   toast: 'Budget plan saved!' },
  'Add to Tasks':     { icon: '✅', color: 'emerald',  toast: 'Added to your task list!' },
}

// ─── Response matcher ────────────────────────────────────────────────────────
export function getAIResponse(promptText) {
  const lower = promptText.toLowerCase()
  const match = aiResponseMap.find(({ keywords }) =>
    keywords.some((kw) => lower.includes(kw))
  )
  return match ? match.response : fallbackResponse
}

// ─── Suggestion refresher ─────────────────────────────────────────────────────
export function getSuggestions(key = 'default', count = 4) {
  const pool = suggestionSets[key] ?? suggestionSets.default
  const shuffled = [...pool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
