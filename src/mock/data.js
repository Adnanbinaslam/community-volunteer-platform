// Mock data for design showcase only — no backend.

export const STATS = {
  totalTasks: 1284,
  totalVolunteers: 4317,
  hoursContributed: 18920,
  citiesActive: 27,
};

export const TASKS = [
  {
    id: 101,
    name: "Sunday Beach Cleanup Drive",
    description:
      "Join us to clean Marina Beach. We'll cover a 2km stretch picking microplastics, glass and discarded fishing nets. Gloves and bags provided.",
    image:
      "https://images.unsplash.com/photo-1598335624134-5bceb5de202d?auto=format&fit=crop&w=800&q=60",
    location: {
      address: "Marina Beach, near Lighthouse, Chennai",
      meetingPoint: "Lighthouse gate, 8:45 AM",
      lat: 13.0499,
      lng: 80.2824,
    },
    dateTime: "2026-06-15T09:00:00",
    durationHours: 3,
    totalSlots: 50,
    currentSignups: 32,
    contactPerson: {
      name: "Rajesh Kumar",
      phone: "+91 98765 43210",
      email: "rajesh@example.com",
    },
    approvalStatus: "APPROVED",
    creator: "Rajesh Kumar",
    distanceKm: 4.2,
    rating: 4.7,
  },
  {
    id: 102,
    name: "Weekend Food Bank Sorting",
    description:
      "Help us sort and pack donated groceries into family kits for distribution to 200+ households across north Chennai.",
    image:
      "https://images.pexels.com/photos/6591147/pexels-photo-6591147.jpeg?auto=compress&cs=tinysrgb&w=800",
    location: {
      address: "Anna Nagar Community Hall, Chennai",
      meetingPoint: "Main Hall — Block C",
      lat: 13.0878,
      lng: 80.2105,
    },
    dateTime: "2026-06-22T10:00:00",
    durationHours: 4,
    totalSlots: 30,
    currentSignups: 18,
    contactPerson: {
      name: "Priya Sundar",
      phone: "+91 98441 22311",
      email: "priya@example.com",
    },
    approvalStatus: "APPROVED",
    creator: "Priya Sundar",
    distanceKm: 8.6,
    rating: 4.9,
  },
  {
    id: 103,
    name: "Urban Tree Plantation — IIT Campus",
    description:
      "Native species plantation drive. Tools, saplings, and refreshments provided. Children above 12 welcome with a parent.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=60",
    location: {
      address: "IIT Madras Campus, Gate 1",
      meetingPoint: "Velachery Gate parking",
      lat: 12.9915,
      lng: 80.2336,
    },
    dateTime: "2026-07-02T07:30:00",
    durationHours: 2.5,
    totalSlots: 80,
    currentSignups: 64,
    contactPerson: {
      name: "Anil Verma",
      phone: "+91 99001 12233",
      email: "anil@example.com",
    },
    approvalStatus: "APPROVED",
    creator: "Anil Verma",
    distanceKm: 11.2,
    rating: 4.6,
  },
  {
    id: 104,
    name: "Animal Shelter Care Day",
    description:
      "Walk, bathe and play with rescue dogs. Light kennel cleaning included. Closed footwear required.",
    image:
      "https://images.unsplash.com/photo-1601758174039-1d1b7c4d9b73?auto=format&fit=crop&w=800&q=60",
    location: {
      address: "Blue Cross Shelter, Velachery",
      meetingPoint: "Reception desk",
      lat: 12.9759,
      lng: 80.2201,
    },
    dateTime: "2026-06-29T08:00:00",
    durationHours: 3,
    totalSlots: 20,
    currentSignups: 12,
    contactPerson: {
      name: "Meera Iyer",
      phone: "+91 90001 88822",
      email: "meera@example.com",
    },
    approvalStatus: "PENDING",
    creator: "Meera Iyer",
    distanceKm: 13.4,
    rating: 4.8,
  },
  {
    id: 105,
    name: "After-School Reading Circle",
    description:
      "Read English storybooks with grade 3–5 students at a government school. Books provided.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=60",
    location: {
      address: "Govt. Hr. Sec. School, T. Nagar",
      meetingPoint: "Library Block",
      lat: 13.0418,
      lng: 80.2341,
    },
    dateTime: "2026-06-18T15:30:00",
    durationHours: 1.5,
    totalSlots: 15,
    currentSignups: 7,
    contactPerson: {
      name: "Lakshmi Rao",
      phone: "+91 98765 11122",
      email: "lakshmi@example.com",
    },
    approvalStatus: "APPROVED",
    creator: "Lakshmi Rao",
    distanceKm: 2.1,
    rating: 4.5,
  },
  {
    id: 106,
    name: "Lake Restoration — Pallikaranai",
    description:
      "Remove invasive water hyacinth and clear plastic debris along the lake shoreline. Boats provided.",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=60",
    location: {
      address: "Pallikaranai Marshland",
      meetingPoint: "South Boardwalk",
      lat: 12.9418,
      lng: 80.2128,
    },
    dateTime: "2026-07-10T07:00:00",
    durationHours: 4,
    totalSlots: 40,
    currentSignups: 22,
    contactPerson: {
      name: "Karthik N.",
      phone: "+91 99008 22112",
      email: "karthik@example.com",
    },
    approvalStatus: "DRAFT",
    creator: "You",
    distanceKm: 16.7,
    rating: null,
  },
];

export const FEATURED_TASK_IDS = [101, 102, 103];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Discover causes near you",
    body: "Browse or map-search verified, admin-approved community tasks within 5–50 km.",
  },
  {
    step: "02",
    title: "Sign up in one tap",
    body: "Reserve a slot, get the meeting point and contact details, receive a 24h reminder.",
  },
  {
    step: "03",
    title: "Show up. Make impact.",
    body: "Rate the experience after completion. Track hours, badges, and your impact history.",
  },
];

export const USER = {
  id: "u_001",
  name: "Aarav Mehta",
  email: "aarav@example.com",
  phone: "+91 98765 00001",
  role: "VOLUNTEER",
  joinedAt: "2025-09-14",
  avatar:
    "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=200&q=60",
  hoursContributed: 47,
  tasksCompleted: 12,
  rating: 4.8,
};

export const MY_SIGNUPS_UPCOMING = [
  { taskId: 101, status: "CONFIRMED" },
  { taskId: 105, status: "CONFIRMED" },
];
export const MY_SIGNUPS_PAST = [
  { taskId: 103, status: "COMPLETED", myRating: 5 },
  { taskId: 102, status: "COMPLETED", myRating: 4 },
];

export const ADMIN_STATS = {
  totalTasks: 1284,
  totalUsers: 4317,
  completed: 902,
  pendingApprovals: 17,
  avgRating: 4.7,
};

export const PENDING_APPROVALS = [
  { id: 104, name: "Animal Shelter Care Day", creator: "Meera Iyer", createdAt: "2026-06-01" },
  { id: 201, name: "Sr. Citizen Tech Help", creator: "Vikram S.", createdAt: "2026-06-02" },
  { id: 202, name: "Blood Donation Camp", creator: "Red Cross Vol.", createdAt: "2026-06-02" },
  { id: 203, name: "Riverbank Cleanup — Adyar", creator: "Sneha P.", createdAt: "2026-06-03" },
];

export const ADMIN_USERS = [
  { id: "u_001", name: "Aarav Mehta", email: "aarav@example.com", role: "VOLUNTEER", joinedAt: "2025-09-14", status: "ACTIVE" },
  { id: "u_002", name: "Rajesh Kumar", email: "rajesh@example.com", role: "USER", joinedAt: "2025-05-22", status: "ACTIVE" },
  { id: "u_003", name: "Meera Iyer", email: "meera@example.com", role: "USER", joinedAt: "2025-11-02", status: "ACTIVE" },
  { id: "u_004", name: "Karthik N.", email: "karthik@example.com", role: "VOLUNTEER", joinedAt: "2026-01-18", status: "SUSPENDED" },
  { id: "u_005", name: "Priya Sundar", email: "priya@example.com", role: "USER", joinedAt: "2024-12-01", status: "ACTIVE" },
];

export const LEADERBOARD = [
  { name: "Priya Sundar", hours: 142, tasks: 38 },
  { name: "Aarav Mehta", hours: 118, tasks: 31 },
  { name: "Karthik N.", hours: 96, tasks: 24 },
  { name: "Meera Iyer", hours: 84, tasks: 21 },
  { name: "Lakshmi Rao", hours: 71, tasks: 19 },
];

export const HOURS_BY_DAY = [
  { day: "Mon", hours: 220 },
  { day: "Tue", hours: 180 },
  { day: "Wed", hours: 260 },
  { day: "Thu", hours: 210 },
  { day: "Fri", hours: 290 },
  { day: "Sat", hours: 540 },
  { day: "Sun", hours: 610 },
];

export const ANNOUNCEMENTS = [
  {
    id: "a1",
    title: "Monsoon Safety Briefing",
    body: "All outdoor tasks scheduled between June 20–30 will include a mandatory 10-min safety briefing.",
    sentAt: "2026-06-05",
    audience: "All volunteers",
  },
  {
    id: "a2",
    title: "New Badge: Lake Guardian",
    body: "Complete 3 water-body restoration tasks to earn the Lake Guardian badge.",
    sentAt: "2026-05-28",
    audience: "All volunteers",
  },
];

export const RATINGS = [
  { taskId: 103, taskName: "Urban Tree Plantation — IIT Campus", stars: 5, review: "Brilliantly organised. Saplings were healthy.", date: "2026-05-15" },
  { taskId: 102, taskName: "Weekend Food Bank Sorting", stars: 4, review: "Loved the energy. Could use more sorting tables.", date: "2026-04-30" },
];

export const taskById = (id) => TASKS.find((t) => String(t.id) === String(id));
