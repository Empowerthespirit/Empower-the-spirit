export const org = {
  name: "Empower the Spirit",
  fullName: "Empower the Spirit of a Woman",
  legalName: "Empower The Spirit Of A Women",
  ein: "88-3226543",
  founder: "Charmaine Holland",
  role: "Executive Director and Chaplain",
  /**
   * Public inbox, when Charmaine has one. Leave empty until then.
   * The forms prepare a letter to mail or hand to her. They do not send email.
   */
  contactEmail: "",
  mail: {
    careOf: "Charmaine Holland",
    line1: "1450 N Tustin Ave, Ste 150",
    city: "Santa Ana",
    state: "CA",
    zip: "92705",
  },
} as const;

export const mailLines = [
  org.mail.careOf,
  org.legalName,
  org.mail.line1,
  `${org.mail.city}, ${org.mail.state} ${org.mail.zip}`,
];

export const nav = [
  { href: "/mentorship", label: "Mentorship" },
  { href: "/partners", label: "Businesses" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
] as const;
