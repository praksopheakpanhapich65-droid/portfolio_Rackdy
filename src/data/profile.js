export const PROFILE = {
  eyebrow: "HELLO, I'M",
  firstName: 'SY',
  lastName: 'RACKDY.',
  fullName: 'Sy Rackdy',
  role: 'Content Creator & Digital Marketer',
  tagline: 'Turning creative ideas into content that connects, engages and inspires.',
  location: 'Phnom Penh, Cambodia',
  email: 'syrackdy@gmail.com',
  phone: '+855 95 626 280',
  cvUrl: '/images/CV/Sy_Rackdy_CV.pdf',
  heroImage: '/images/hero-selfie.png',
  avatarIcon: '/images/Icon_logo.png',

  navLinks: [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Work', href: '#work', id: 'work' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Skills', href: '#skills', id: 'skills' },
  ],

  heroStats: [
    {
      value: '6+',
      label: 'Months of experience',
      icon: 'briefcase',
    },
    {
      value: '98K',
      label: 'Highest video views',
      icon: 'eye',
    },
    {
      value: '02',
      label: 'Social platforms',
      sublabel: '(TikTok & Facebook)',
      icon: 'platforms',
    },
  ],

  aboutParagraphs: [
    "I'm Sy Rackdy, a Content Creator and Digital Marketer based in Phnom Penh, Cambodia, with over 6 months of hands-on experience in social media content creation.",
    'I specialize in content planning, scriptwriting, short-form video production, video editing, and visual design for TikTok and Facebook.',
    "I'm passionate about transforming creative ideas into engaging content that connects with audiences and supports brand growth.",
  ],

  workFilters: ['All', 'Video', 'Design', 'Campaign'],

  selectedWorks: [
    {
      id: 'edu-content',
      title: 'Educational Content',
      subtitle: 'UX/UI, Design, AI, Tips, etc.',
      category: 'Video',
      badge: '98K',
      videoSrc: '/images/video1.mp4',
      accent: 'cobalt',
      summary:
        'Short-form educational reels crafted with strong 3-second Khmer hooks, clear visual pacing, and actionable takeaways for students and aspiring designers.',
      deliverables: ['Khmer Script', 'On-Camera Host', 'CapCut Motion Edit'],
    },
    {
      id: 'promo-campaign',
      title: 'Promotional Campaign',
      subtitle: 'Course & Class Announcement',
      category: 'Campaign',
      badge: 'Promo',
      videoSrc: '/images/video2.mp4',
      accent: 'blue-card',
      summary:
        'End-to-end course launch assets pairing high-contrast announcement visuals with short-form teaser reels across TikTok and Facebook.',
      deliverables: ['Campaign Plan', 'Launch Reel', 'CTA Copywriting'],
    },
    {
      id: 'entertainment-skit',
      title: 'Entertainment Content',
      subtitle: 'Workplace & Relatable Skits',
      category: 'Video',
      badge: 'Reel',
      videoSrc: '/images/video3.mp4',
      accent: 'warm',
      summary:
        'Relatable workplace and student-life skits scripted and coordinated with teammates to drive organic shares and community engagement.',
      deliverables: ['Storyboarding', 'Shoot Coordination', 'Sound & Pacing'],
    },
    {
      id: 'graphic-design',
      title: 'Graphic Design',
      subtitle: 'Social Media Poster & Announcement',
      category: 'Design',
      badge: 'Design',
      videoSrc: '/images/video4.mp4',
      accent: 'yellow',
      summary:
        'Clean, scroll-stopping social posters and announcement layouts created in Canva and Adobe Photoshop for consistent brand identity.',
      deliverables: ['Canva & Photoshop', 'Poster Series', 'Typography Hierarchy'],
    },
    {
      id: 'content-planning',
      title: 'Content Planning',
      subtitle: 'Weekly & Monthly Content Plan',
      category: 'Campaign',
      badge: 'Plan',
      isCalendarPreview: true,
      accent: 'emerald',
      summary:
        'Structured weekly and monthly content calendars balancing educational, tips-sharing, prompt, and promotional formats with clear posting statuses.',
      deliverables: ['Google Sheets', 'Content Pillars', 'Publishing Schedule'],
    },
    {
      id: 'video-editing',
      title: 'Video Editing',
      subtitle: 'Cut · Motion · Subtitle · Sound',
      category: 'Video',
      badge: 'Edit',
      videoSrc: '/images/video5.mp4',
      accent: 'dark',
      summary:
        'Dynamic vertical video editing combining rhythmic cuts, animated Khmer/English subtitles, b-roll overlays, and SFX timing.',
      deliverables: ['CapCut', 'Clipchamp', 'DaVinci (Basic)'],
    },
  ],

  experiences: [
    {
      organization: 'Future.bit Academy',
      shortBadge: 'future.bit',
      role: 'Content Creator & Digital Marketing',
      duration: '6+ months',
      period: 'Jul – Present · 2026',
      highlights: [
        'Developed weekly and monthly social media content plans across educational, branding, Q&A, and promotional pillars.',
        'Researched content trends and generated creative video concepts tailored for TikTok and Facebook.',
        'Wrote Khmer scripts and captions including opening hooks, key messages, and calls to action.',
        'Created storyboards, shot plans, moodboards, and coordinated video production with the team.',
        'Presented on-camera and edited short-form vertical videos in CapCut.',
        'Designed promotional posters and social media graphics in Canva and Adobe Photoshop.',
        'Managed content scheduling, publishing, and production task tracking.',
      ],
    },
  ],

  education: [
    {
      institution: 'BELTEI International University',
      degrees: [
        { title: 'Associate Degree', detail: 'Information Technology & Science · 2024 – 2026' },
        { title: "Bachelor's Degree", detail: 'Ongoing' },
      ],
    },
    {
      institution: 'Samdech Techo Hun Sen Soung High School',
      degrees: [{ title: 'High School Diploma', detail: 'Completed 2024' }],
    },
  ],

  toolsStrip: [
    { name: 'CapCut', abbr: 'CC', color: '#111111', bg: '#F4F4F5' },
    { name: 'Photoshop', abbr: 'Ps', color: '#31A8FF', bg: '#001E36' },
    { name: 'Canva', abbr: 'Canva', color: '#FFFFFF', bg: '#00C4CC' },
    { name: 'DaVinci', abbr: 'DR', color: '#F4C414', bg: '#1E293B' },
    { name: 'Google Sheets', abbr: 'Sheets', color: '#FFFFFF', bg: '#0F9D58' },
    { name: 'AI Tools', abbr: 'AI', color: '#111111', bg: '#E6F4EA' },
  ],

  skillGroups: [
    {
      category: 'Content Creation',
      icon: 'pen',
      items: ['Scriptwriting', 'Storytelling', 'Storyboarding', 'On-camera'],
    },
    {
      category: 'Digital Marketing',
      icon: 'chart',
      items: ['Content Strategy', 'Trend Research', 'Campaign Planning'],
    },
    {
      category: 'Video Editing',
      icon: 'video',
      items: ['CapCut', 'Clipchamp', 'DaVinci (Basic)'],
    },
    {
      category: 'Graphic Design',
      icon: 'palette',
      items: ['Canva', 'Photoshop'],
    },
    {
      category: 'Social Media',
      icon: 'share',
      items: ['TikTok', 'Facebook'],
    },
    {
      category: 'Productivity',
      icon: 'grid',
      items: ['Google Sheets', 'Content Calendar', 'AI Tools'],
    },
  ],

  workflowCards: [
    {
      title: 'On-Camera Filming',
      subtitle: 'Studio lighting, framing & confident delivery',
      tag: 'Production',
      videoSrc: '/images/video1.mp4',
    },
    {
      title: 'Timeline & Motion Edit',
      subtitle: 'Cut, keyframe motion, captions & SFX',
      tag: 'Post-Production',
      videoSrc: '/images/video4.mp4',
    },
    {
      title: 'Content Plan Checklist',
      subtitle: 'Idea → Script → Shoot → Edit → Publish',
      tag: 'Workflow',
      isChecklist: true,
    },
  ],

  achievements: [
    {
      target: 98,
      suffix: 'K',
      label: 'Highest video views',
      icon: 'trophy',
    },
    {
      target: 116,
      suffix: '+',
      label: 'TikTok followers (Early stage)',
      icon: 'trend',
    },
    {
      target: 50,
      suffix: '+',
      label: 'Videos produced (Educational, Promo, Entertainment)',
      icon: 'play',
    },
  ],

  contentCalendar: [
    {
      day: 'Mon',
      type: 'Educational',
      topic: 'Good vs Bad UX/UI Design',
      format: 'Reel',
      status: 'Posted',
    },
    {
      day: 'Tue',
      type: 'Tips Sharing',
      topic: '4 Tips Poster Design Professional',
      format: 'Image',
      status: 'Posted',
    },
    {
      day: 'Wed',
      type: 'Prompt Sharing',
      topic: '3 Prompts for Content Calendar',
      format: 'Image',
      status: 'Posted',
    },
  ],
};
