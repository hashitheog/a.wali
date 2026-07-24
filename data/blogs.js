export const blogs = [
  {
    id: 1,
    image: "/assets/img/blog/ev-research.jpg",
    date: "E3S Web of Conferences (2026)",
    category: "Scopus Indexed Research",
    title: "Impact and Mitigation of Uncontrolled EV Charging on Local Power Grids",
    summary: "Modeled a 100-household power distribution network in MATLAB/Simulink. Evaluated uncontrolled EV charging impacts and implemented smart charging with Solar PV & BESS, cutting losses by 50% and stabilizing voltage.",
    doi: "10.1051/e3sconf/202669202009",
    conference: "ICISPES 2025",
    icon: "/assets/img/icon/arrow-left-top.svg",
  },
  {
    id: 2,
    image: "/assets/img/blog/substation-monitoring.jpg",
    date: "Somali National University (2024)",
    category: "Final Year B.E. Project",
    title: "GSM-Based Substation Monitoring System using Arduino",
    summary: "Designed and prototyped an automated substation monitoring system measuring voltage, current, and temperature in real time with GSM fault alert notifications sent directly to utility control engineers.",
    doi: "Grade: 117/120 (Outstanding)",
    conference: "SNU Engineering Expo",
    icon: "/assets/img/icon/arrow-left-top.svg",
  },
  {
    id: 3,
    image: "/assets/img/blog/solar-pv.jpg",
    date: "ENRUN India (2025)",
    category: "Industrial R&D Project",
    title: "150kW Solar PV & DG Synchronization Panel Design",
    summary: "Engineered AGC-150 controller wiring, AGC panel integration, and grid-connected solar inverter synchronization for commercial building energy management.",
    doi: "AutoCAD Electrical & RSLogix",
    conference: "ENRUN Industrial Systems",
    icon: "/assets/img/icon/arrow-left-top.svg",
  },
];

export const blogs3 = blogs;
export const blogs2 = blogs;
export const recentPosts = blogs.map((b) => ({
  id: b.id,
  smallImageUrl: b.image,
  image: b.image,
  title: b.title,
  category: b.category,
  date: b.date,
}));
export const allBlogs = blogs;
