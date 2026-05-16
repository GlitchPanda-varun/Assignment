export const siteConfig = {
  name: "MMMUT",
  fullName: "Madan Mohan Malaviya University of Technology",
  tagline: "Shaping Future Engineers Since 1962",
  location: "Gorakhpur, Uttar Pradesh, India",
  established: 1962,
  universityYear: 2013,
  website: "https://www.mmmut.ac.in",
  address: "Deoria Road, Gorakhpur - 273010, Uttar Pradesh, India",
  phone: "+91-551-2273958",
  email: "registrar@mmmut.ac.in",
  socials: {
    facebook: "https://www.facebook.com/maborgo",
    twitter: "https://twitter.com/maborgo",
    linkedin: "https://www.linkedin.com/school/mmmut-gorakhpur/",
    youtube: "https://www.youtube.com/@mmmutgorakhpur",
  },
};

export const stats = [
  { label: "NIRF Engineering", value: 60, prefix: "#" },
  { label: "NIRF Overall", value: 99, prefix: "#" },
  { label: "Total Offers", value: 1100, suffix: "+" },
  { label: "Highest Package", value: 59, prefix: "₹", suffix: " LPA" },
  { label: "Departments", value: 13 },
  { label: "Established", value: 1962 },
];

export const departments = [
  {
    name: "Computer Science & Engineering",
    shortName: "CSE",
    description:
      "Cutting-edge research in AI, ML, Data Science, and Software Engineering.",
    icon: "Monitor",
    color: "from-blue-500/20 to-blue-600/5",
    borderColor: "border-blue-500/30",
  },
  {
    name: "Information Technology & Computer Application",
    shortName: "IT&CA",
    description:
      "Modern IT infrastructure, cloud computing, and application development.",
    icon: "Globe",
    color: "from-cyan-500/20 to-cyan-600/5",
    borderColor: "border-cyan-500/30",
  },
  {
    name: "Electronics & Communication Engineering",
    shortName: "ECE",
    description:
      "VLSI design, embedded systems, signal processing, and IoT.",
    icon: "Cpu",
    color: "from-purple-500/20 to-purple-600/5",
    borderColor: "border-purple-500/30",
  },
  {
    name: "Electrical Engineering",
    shortName: "EE",
    description:
      "Power systems, control systems, renewable energy, and drives.",
    icon: "Zap",
    color: "from-yellow-500/20 to-yellow-600/5",
    borderColor: "border-yellow-500/30",
  },
  {
    name: "Mechanical Engineering",
    shortName: "ME",
    description:
      "Thermal engineering, manufacturing, robotics, and design.",
    icon: "Cog",
    color: "from-orange-500/20 to-orange-600/5",
    borderColor: "border-orange-500/30",
  },
  {
    name: "Civil Engineering",
    shortName: "CE",
    description:
      "Structural, environmental, geotechnical, and transportation engineering.",
    icon: "Building2",
    color: "from-emerald-500/20 to-emerald-600/5",
    borderColor: "border-emerald-500/30",
  },
  {
    name: "Chemical Engineering",
    shortName: "ChE",
    description:
      "Process design, petrochemicals, and sustainable chemical processes.",
    icon: "FlaskConical",
    color: "from-pink-500/20 to-pink-600/5",
    borderColor: "border-pink-500/30",
  },
  {
    name: "Physics & Material Science",
    shortName: "Physics",
    description:
      "Condensed matter, optics, nanomaterials, and applied physics.",
    icon: "Atom",
    color: "from-indigo-500/20 to-indigo-600/5",
    borderColor: "border-indigo-500/30",
  },
  {
    name: "Chemistry & Environmental Science",
    shortName: "Chemistry",
    description:
      "Environmental science, organic chemistry, and green technologies.",
    icon: "Beaker",
    color: "from-teal-500/20 to-teal-600/5",
    borderColor: "border-teal-500/30",
  },
  {
    name: "Mathematics & Scientific Computing",
    shortName: "Maths",
    description:
      "Applied mathematics, numerical methods, and computational science.",
    icon: "Pi",
    color: "from-rose-500/20 to-rose-600/5",
    borderColor: "border-rose-500/30",
  },
  {
    name: "Management Studies",
    shortName: "MS",
    description:
      "MBA programmes with focus on finance, marketing, and operations.",
    icon: "BarChart3",
    color: "from-amber-500/20 to-amber-600/5",
    borderColor: "border-amber-500/30",
  },
  {
    name: "Humanities & Social Science",
    shortName: "HSS",
    description:
      "English, economics, psychology, and social science foundations.",
    icon: "BookOpen",
    color: "from-violet-500/20 to-violet-600/5",
    borderColor: "border-violet-500/30",
  },
  {
    name: "Pharmaceutical Science & Technology",
    shortName: "Pharma",
    description:
      "Drug design, pharmacology, and pharmaceutical technology.",
    icon: "Pill",
    color: "from-lime-500/20 to-lime-600/5",
    borderColor: "border-lime-500/30",
  },
];

export const programmes = {
  ug: [
    {
      name: "B.Tech - Computer Science & Engineering",
      duration: "4 Years",
      seats: 180,
    },
    {
      name: "B.Tech - Information Technology",
      duration: "4 Years",
      seats: 90,
    },
    {
      name: "B.Tech - Electronics & Communication Engineering",
      duration: "4 Years",
      seats: 150,
    },
    {
      name: "B.Tech - ECE (Internet of Things)",
      duration: "4 Years",
      seats: 60,
    },
    {
      name: "B.Tech - Electrical Engineering",
      duration: "4 Years",
      seats: 120,
    },
    {
      name: "B.Tech - Mechanical Engineering",
      duration: "4 Years",
      seats: 180,
    },
    {
      name: "B.Tech - Civil Engineering",
      duration: "4 Years",
      seats: 120,
    },
    {
      name: "B.Tech - Chemical Engineering",
      duration: "4 Years",
      seats: 60,
    },
    { name: "BBA", duration: "3 Years", seats: 60 },
    { name: "B.Pharm", duration: "4 Years", seats: 60 },
  ],
  pg: [
    { name: "M.Tech - Structural Engineering", duration: "2 Years" },
    { name: "M.Tech - Environmental Engineering", duration: "2 Years" },
    { name: "M.Tech - Power Electronics & Drives", duration: "2 Years" },
    { name: "M.Tech - Digital Systems", duration: "2 Years" },
    { name: "M.Tech - Computer Science & Engineering", duration: "2 Years" },
    { name: "M.Tech - Thermal Engineering", duration: "2 Years" },
    { name: "M.Tech - Production Engineering", duration: "2 Years" },
    { name: "M.Tech - Chemical Engineering", duration: "2 Years" },
    { name: "MBA", duration: "2 Years" },
    { name: "MCA", duration: "2 Years" },
    { name: "M.Sc - Physics", duration: "2 Years" },
    { name: "M.Sc - Chemistry", duration: "2 Years" },
    { name: "M.Sc - Mathematics", duration: "2 Years" },
  ],
  phd: [
    { name: "Ph.D. - Engineering Disciplines", duration: "3-5 Years" },
    { name: "Ph.D. - Sciences (Physics, Chemistry, Maths)", duration: "3-5 Years" },
    { name: "Ph.D. - Management Studies", duration: "3-5 Years" },
    { name: "Ph.D. - Humanities & Social Science", duration: "3-5 Years" },
    { name: "Ph.D. - Pharmaceutical Science", duration: "3-5 Years" },
  ],
};

export const campusHighlights = [
  {
    title: "Central Library",
    description: "60,000+ books, e-journals, DELNET membership, and digital resources",
    icon: "Library",
    span: "col-span-1 md:col-span-2",
  },
  {
    title: "Hostels",
    description: "Separate boys & girls hostels with modern amenities",
    icon: "Home",
    span: "col-span-1",
  },
  {
    title: "Advanced Labs",
    description: "State-of-the-art research and computing laboratories",
    icon: "FlaskConical",
    span: "col-span-1",
  },
  {
    title: "Sports Complex",
    description: "Cricket, football, basketball, tennis courts, and indoor games",
    icon: "Dumbbell",
    span: "col-span-1 md:col-span-2",
  },
  {
    title: "Wi-Fi Campus",
    description: "High-speed internet connectivity across the 250+ acre campus",
    icon: "Wifi",
    span: "col-span-1",
  },
  {
    title: "Incubation Centre",
    description: "Design Innovation & Incubation Centre for student startups",
    icon: "Rocket",
    span: "col-span-1",
  },
  {
    title: "IT Resource Center",
    description: "Centralized computing facility with 24/7 access",
    icon: "Server",
    span: "col-span-1",
  },
  {
    title: "Health Centre",
    description: "On-campus hospital with medical staff and ambulance service",
    icon: "HeartPulse",
    span: "col-span-1",
  },
];

export const placementStats = [
  { label: "Highest Package", value: 59, prefix: "₹", suffix: " LPA" },
  { label: "Average Package", value: 7, prefix: "₹", suffix: " LPA" },
  { label: "Total Offers", value: 1100, suffix: "+" },
  { label: "Recruiters", value: 100, suffix: "+" },
];

export const recruiters = [
  "Amazon",
  "Google",
  "Microsoft",
  "IBM",
  "TCS",
  "Infosys",
  "Wipro",
  "Accenture",
  "Cognizant",
  "HCL",
  "Capgemini",
  "Deloitte",
  "BEL",
  "DRDO",
  "ISRO",
  "L&T",
  "Samsung",
  "Qualcomm",
  "Oracle",
  "Adobe",
  "Flipkart",
  "Paytm",
  "Zomato",
  "Byju's",
];

export const leadership = [
  {
    name: "Hon'ble Chancellor",
    title: "Governor of Uttar Pradesh",
    description:
      "The Chancellor is the Head of the University and presides over convocations.",
  },
  {
    name: "Vice Chancellor",
    title: "MMMUT, Gorakhpur",
    description:
      "The Vice-Chancellor is the principal executive and academic officer of the University, responsible for its overall administration and academic governance.",
  },
];

export const latestNews = [
  {
    title: "Summer Internship on VLSI Devices to Systems Design",
    date: "June-July 2026",
    tag: "Internship",
  },
  {
    title: "International Conference on Emerging & Sustainable Practices in Management (ICESPM-2026)",
    date: "August 21-22, 2026",
    tag: "Conference",
  },
  {
    title: "One-Week International FDP on AI Applications in Electrical Engineering",
    date: "2026",
    tag: "FDP",
  },
  {
    title: "PhD Admission Notice for Session 2026-2027 Odd Semester",
    date: "April 2026",
    tag: "Admission",
  },
  {
    title: "Six-Week Summer Internship Training on Cyber Security & Digital Forensics",
    date: "2026",
    tag: "Training",
  },
];

export const events = [
  {
    title: "TechSrijan",
    description: "Annual technical festival showcasing innovation and technology",
    tag: "Technical",
  },
  {
    title: "Abhyudaya",
    description: "Cultural extravaganza celebrating art, music, and dance",
    tag: "Cultural",
  },
  {
    title: "Robomania",
    description: "Robotics competition by the Robotics Club of MMMUT",
    tag: "Robotics",
  },
  {
    title: "Innovision",
    description: "Inter-college innovation and project exhibition",
    tag: "Innovation",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Departments", href: "#departments" },
  { label: "Programmes", href: "#programmes" },
  { label: "Campus", href: "#campus" },
  { label: "Placements", href: "#placements" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#footer" },
];
