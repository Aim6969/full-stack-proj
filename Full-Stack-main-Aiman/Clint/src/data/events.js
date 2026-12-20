// Sample data + small helpers shared by the EventHub pages.

export const CATEGORIES = ["Workshop", "Music", "Culture", "Business"];
export const CITIES = ["Muscat", "Salalah", "Sohar", "Nizwa"];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// "2025-10-20" -> "20 Oct 2025"
export function formatDate(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  return `${d} ${MONTHS[Number(m) - 1]} ${y}`;
}

// "2025-10" -> "October 2025"
export function formatMonth(ym) {
  const [y, m] = ym.split("-");
  return `${MONTHS_LONG[Number(m) - 1]} ${y}`;
}

// "16:30" -> "4:30 PM"
export function formatTime(t) {
  if (!t) return "—";
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

export const seedEvents = [
  {
    id: 1, name: "Introduction to AI Workshop", category: "Workshop", date: "2025-10-20",
    time: "10:00", endTime: "13:00", location: "Oman Convention & Exhibition Centre, Muscat", city: "Muscat",
    seats: 100, booked: 75, status: "Published", free: true,
    description: "Join us for an exciting introduction to the world of artificial intelligence. Designed for beginners and curious minds, this hands-on workshop explores the fundamentals of AI, real-world applications, and the tools shaping our future.",
    highlights: ["3-hour workshop", "Beginner friendly", "Certificate of participation"],
  },
  {
    id: 2, name: "Grand Heritage Festival", category: "Culture", date: "2025-10-22",
    time: "17:00", endTime: "22:00", location: "Old Muscat Heritage Square, Muscat", city: "Muscat",
    seats: 150, booked: 90, status: "Published", free: false,
    description: "An evening celebrating Oman's heritage with traditional music, crafts, food and storytelling from across the Sultanate.",
    highlights: ["Live performances", "Family friendly", "Traditional food stalls"],
  },
  {
    id: 3, name: "Music Night Live 2025", category: "Music", date: "2025-10-25",
    time: "20:00", endTime: "23:00", location: "Royal Opera House Muscat, Muscat", city: "Muscat",
    seats: 200, booked: 60, status: "Published", free: false,
    description: "A live music night featuring local and regional artists performing across multiple genres.",
    highlights: ["3 live acts", "Open seating", "Doors open 7:30 PM"],
  },
  {
    id: 4, name: "Acoustic Nights Concert", category: "Music", date: "2025-10-28",
    time: "19:30", endTime: "22:00", location: "Al Bustan Amphitheatre, Muscat", city: "Muscat",
    seats: 100, booked: 65, status: "Published", free: false,
    description: "An intimate acoustic concert under the stars with stripped-back sets from emerging musicians.",
    highlights: ["Acoustic sets", "Outdoor venue", "Limited seating"],
  },
  {
    id: 5, name: "Digital Marketing Masterclass", category: "Workshop", date: "2025-10-30",
    time: "10:00", endTime: "13:00", location: "Oman Convention & Exhibition Centre, Muscat", city: "Muscat",
    seats: 0, booked: 0, status: "Draft", free: true,
    description: "Learn practical strategies for growing your brand online. Join local experts for hands-on sessions in social media, content creation, and digital advertising.",
    highlights: ["Hands-on sessions", "Local experts", "Bring a laptop"],
  },
  {
    id: 6, name: "Photography at Sunset", category: "Workshop", date: "2025-11-02",
    time: "16:30", endTime: "19:00", location: "Mutrah Corniche, Muscat", city: "Muscat",
    seats: 30, booked: 12, status: "Published", free: true,
    description: "Capture the golden hour along the Mutrah Corniche with a guided photography walk. Learn composition, light and editing basics.",
    highlights: ["Guided walk", "All skill levels", "Bring your camera or phone"],
  },
  {
    id: 7, name: "Startup Networking Night", category: "Business", date: "2025-11-04",
    time: "18:00", endTime: "21:00", location: "Knowledge Oasis Muscat, Muscat", city: "Muscat",
    seats: 80, booked: 20, status: "Cancelled", free: true,
    description: "An evening for founders, investors and builders to meet and share ideas.",
    highlights: ["Networking", "Lightning talks", "Refreshments"],
  },
  {
    id: 8, name: "Muscat Craft Market", category: "Culture", date: "2025-11-08",
    time: "10:00", endTime: "18:00", location: "Qurum Natural Park, Muscat", city: "Muscat",
    seats: 120, booked: 0, status: "Pending", free: true,
    description: "A weekend market showcasing handmade crafts, art and food from local makers.",
    highlights: ["Local makers", "Free entry", "Family friendly"],
  },
];

// Recent bookings shown on the user dashboard overview.
export const recentBookings = [
  { id: 1, attendee: "Ahmed Al Balushi", event: "Introduction to AI Workshop", date: "17 Oct 2025", tickets: 1, status: "Confirmed" },
  { id: 2, attendee: "Fatma Al Harthy", event: "Grand Heritage Festival", date: "17 Oct 2025", tickets: 2, status: "Confirmed" },
  { id: 3, attendee: "Khalid Al Zadjali", event: "Music Night Live 2025", date: "18 Oct 2025", tickets: 2, status: "Confirmed" },
];

// Deterministic attendee list for an event (so the page looks the same on every load).
const FIRST = ["Ahmed", "Fatma", "Khalid", "Sara", "Mohammed", "Noor", "Salim", "Aisha", "Yusuf", "Maryam", "Hamad", "Laila"];
const LAST = ["Al Balushi", "Al Harthy", "Al Zadjali", "Al Lawati", "Al Amri", "Al Kindi", "Al Busaidi", "Al Rawahi", "Al Hinai", "Al Siyabi"];

export function buildAttendees(count) {
  const checkedIn = Math.round(count * 0.56);
  return Array.from({ length: count }, (_, i) => {
    const first = FIRST[i % FIRST.length];
    const last = LAST[(i * 3 + Math.floor(i / FIRST.length)) % LAST.length];
    const handle = `${first}.${last.replace("Al ", "al")}`.toLowerCase();
    const a = 7000 + ((i * 7919) % 2999);
    const b = 1000 + ((i * 3571) % 8999);
    return {
      id: i,
      name: `${first} ${last}`,
      email: `${handle}@email.com`,
      phone: `+968 9${String(a).slice(0, 3)} ${String(b).slice(0, 4)}`,
      bookingId: `EH-2025-${String(125 + i).padStart(5, "0")}`,
      checkedIn: i < checkedIn,
    };
  });
}

// Events listed in the admin "Manage Events" page.
export const adminEvents = [
  { id: 1, name: "Introduction to AI Workshop", organizer: "Omar Al Said", date: "2025-10-20", time: "10:00", status: "Published", category: "Workshop", location: "OCEC, Muscat", seats: 100, description: "A hands-on introduction to artificial intelligence for beginners.", note: "" },
  { id: 2, name: "Oman Tech Summit 2025", organizer: "Omar Al Said", date: "2025-11-02", time: "09:00", status: "Pending", category: "Business", location: "OCEC, Muscat", seats: 900, description: "A day of technology talks, product demos, and networking with Oman's innovators and industry leaders.", note: "" },
  { id: 3, name: "Grand Heritage Festival", organizer: "Omar Al Said", date: "2025-10-22", time: "17:00", status: "Published", category: "Culture", location: "Old Muscat Heritage Square", seats: 150, description: "An evening celebrating Oman's heritage with music, crafts and food.", note: "" },
  { id: 4, name: "Startup Networking Night", organizer: "Omar Al Said", date: "2025-11-04", time: "18:00", status: "Pending", category: "Business", location: "Knowledge Oasis Muscat", seats: 80, description: "An evening for founders, investors and builders to meet and share ideas.", note: "" },
  { id: 5, name: "Acoustic Nights Concert", organizer: "Omar Al Said", date: "2025-10-28", time: "19:30", status: "Published", category: "Music", location: "Al Bustan Amphitheatre", seats: 100, description: "An intimate acoustic concert under the stars.", note: "" },
  { id: 6, name: "Muscat Food Festival", organizer: "Fatma Al Harthy", date: "2025-11-08", time: "12:00", status: "Pending", category: "Culture", location: "Qurum Natural Park", seats: 500, description: "A weekend of street food, chefs' demos and live music.", note: "" },
  { id: 7, name: "Muscat Book Fair", organizer: "Fatma Al Harthy", date: "2025-09-15", time: "10:00", status: "Completed", category: "Culture", location: "OCEC, Muscat", seats: 600, description: "A celebration of books, authors and readers.", note: "" },
  { id: 8, name: "Old Souq Night Walk", organizer: "Omar Al Said", date: "2025-10-10", time: "19:00", status: "Removed", category: "Culture", location: "Mutrah Souq", seats: 40, description: "A guided evening walk through the souq.", note: "" },
];
