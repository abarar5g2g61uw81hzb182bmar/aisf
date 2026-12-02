export type NavItem = { to: string; label: string };
export type NavGroup = { label: string; items: NavItem[] };

export const nav: NavGroup[] = [
  {
    label: "ସଂଗଠନ",
    items: [
      { to: "/about", label: "About AISF" },
      { to: "/kendrapara", label: "AISF Kendrapara" },
      { to: "/history", label: "History" },
      { to: "/vision", label: "Vision ଓ Mission" },
      { to: "/objectives", label: "Objectives" },
      { to: "/structure", label: "Organisational Structure" },
    ],
  },
  {
    label: "Committee",
    items: [
      { to: "/committee", label: "District Committee" },
      { to: "/leadership", label: "Leadership" },
      { to: "/blocks", label: "Block Committees" },
      { to: "/units", label: "College Units" },
    ],
  },
  {
    label: "କାର୍ଯ୍ୟ",
    items: [
      { to: "/activities", label: "Activities" },
      { to: "/movements", label: "Movements" },
      { to: "/achievements", label: "Achievements" },
      { to: "/events", label: "Events" },
      { to: "/calendar", label: "Event Calendar" },
    ],
  },
  {
    label: "Notice",
    items: [
      { to: "/notices", label: "Notices" },
      { to: "/news", label: "News" },
      { to: "/press", label: "Press Releases" },
      { to: "/statements", label: "Official Statements" },
    ],
  },
  {
    label: "Media",
    items: [
      { to: "/gallery", label: "Photo Gallery" },
      { to: "/videos", label: "Video Gallery" },
      { to: "/archives", label: "Historical Archives" },
      { to: "/publications", label: "Publications" },
      { to: "/media", label: "Press Coverage" },
      { to: "/downloads", label: "Download Centre" },
    ],
  },
  {
    label: "ଛାତ୍ର",
    items: [
      { to: "/resources", label: "Student Resources" },
      { to: "/scholarships", label: "Scholarships" },
      { to: "/opportunities", label: "Educational Opportunities" },
      { to: "/rights", label: "Student Rights" },
      { to: "/links", label: "Important Links" },
      { to: "/faq", label: "FAQs" },
    ],
  },
];

export const joinLinks: NavItem[] = [
  { to: "/join", label: "Join AISF" },
  { to: "/enquiry", label: "Membership Enquiry" },
  { to: "/volunteer", label: "Volunteer Registration" },
  { to: "/contact", label: "Contact" },
  { to: "/feedback", label: "Feedback" },
];
