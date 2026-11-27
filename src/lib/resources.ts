export const resourcesChecked = "November 2026";

export type ResourceTag = "shelter" | "work" | "county";

export type ResourcePhone = {
  label: string;
  display: string;
  tel: string;
};

export type Resource = {
  id: string;
  name: string;
  tags: ResourceTag[];
  area: string;
  forWhom: string;
  summary: string;
  say: string;
  phones: ResourcePhone[];
  email?: string;
  address?: string[];
  hours?: string;
  web: { href: string; label: string };
  note?: string;
};

export const tagLabels: Record<ResourceTag, string> = {
  shelter: "A place to stay",
  work: "Work",
  county: "County help",
};

export const resources: Resource[] = [
  {
    id: "211",
    name: "211 LA",
    tags: ["shelter"],
    area: "All of Los Angeles County",
    forWhom: "Anyone who needs a door tonight: a bed, food, a ride to help, or someone to sort the options.",
    summary:
      "211 LA is the county switchboard. They do not run a shelter themselves. A person answers, in many languages, and connects you to a bed or another program that has room.",
    say: "I need a shelter bed in Los Angeles County. I am a woman, and I may be coming out of jail or prison.",
    phones: [
      { label: "Dial", display: "2-1-1", tel: "211" },
      { label: "Toll-free", display: "(800) 339-6993", tel: "+18003396993" },
    ],
    hours: "24 hours a day, 7 days a week. TTY is available. Many languages.",
    web: { href: "https://211la.org", label: "211la.org" },
    note: "If you are in danger right now, call 911.",
  },
  {
    id: "anwol",
    name: "A New Way of Life Reentry Project",
    tags: ["shelter"],
    area: "Los Angeles County",
    forWhom:
      "Women who have been incarcerated, including mothers. Ask them directly. A bed is not guaranteed.",
    summary:
      "Safe homes for women coming back to Los Angeles County, plus help with work, legal papers, health, and family. They have housed women across the county since 1998.",
    say: "I am a woman who was incarcerated. I need a safe home. Can I be considered, and what should I send you?",
    phones: [{ label: "Office", display: "(323) 563-3575", tel: "+13235633575" }],
    email: "info@anewwayoflife.org",
    address: ["A New Way of Life Re-entry Project", "PO Box 875288", "Los Angeles, CA 90087"],
    hours: "Call the office on a weekday and ask when someone can talk.",
    web: { href: "https://anewwayoflife.org", label: "anewwayoflife.org" },
    note: "Their public contact is a phone, an email, and a post office box. Call before you travel.",
  },
  {
    id: "crossroads",
    name: "Crossroads, Inc.",
    tags: ["shelter"],
    area: "Claremont, Los Angeles County",
    forWhom:
      "Women who have been incarcerated, including women on parole or probation. Women still inside can write and ask about a bed before release.",
    summary:
      "A homelike program in Claremont since 1974. Housing, meals, clothing, counseling, and job readiness. Two homes: Harvard House and San Jose House. Their site says the six-month residential program is at no cost to the women. Ask them to confirm before you count on that.",
    say: "I was incarcerated and I need the Crossroads program in Claremont. I am inside / I am out. How do I apply?",
    phones: [{ label: "Office", display: "(909) 626-7847", tel: "+19096267847" }],
    email: "info@crossroadswomen.org",
    address: ["Crossroads, Inc.", "P.O. Box 15", "Claremont, CA 91711"],
    web: { href: "https://www.crossroadswomen.org", label: "crossroadswomen.org" },
    note: "Write them if you cannot call. Women inside have written for years asking for a place after release.",
  },
  {
    id: "dwc",
    name: "Downtown Women's Center",
    tags: ["shelter", "work"],
    area: "Skid Row and greater Los Angeles",
    forWhom:
      "Women. You do not have to be coming out of custody. If you are a woman without a stable place, or you need a job, this is a public door.",
    summary:
      "Housing help and a workforce program in downtown Los Angeles: paid training, résumé help, a computer, interview clothes, and a health clinic on site. The day center is at 442 S. San Pedro Street.",
    say: "I am a woman and I need housing. I can also ask for the jobs line if work is the urgent piece.",
    phones: [
      { label: "If you need help now", display: "(213) 680-0600", tel: "+12136800600" },
      { label: "Jobs", display: "(213) 223-2902", tel: "+12132232902" },
    ],
    email: "Info@DowntownWomensCenter.org",
    address: ["442 S. San Pedro Street", "Los Angeles, CA 90013"],
    web: { href: "https://downtownwomenscenter.org", label: "downtownwomenscenter.org" },
    note: "They ask you to call (213) 680-0600 first when you need help right away.",
  },
  {
    id: "powr",
    name: "POWR — Providing Opportunities for Women in Reentry",
    tags: ["county", "shelter", "work"],
    area: "Los Angeles County. Doors in Lynwood and Van Nuys.",
    forWhom: "Women and women-identified people, 18 and over, who have been in the justice system.",
    summary:
      "A Los Angeles County program. A peer mentor, a case manager, rides to court, and interim housing for single women and women with children. They also link work, family reunification, mental health, and treatment.",
    say: "I am a woman over 18. I have been in the justice system. I want the POWR program.",
    phones: [
      {
        label: "County line, 6 a.m. to 11 p.m.",
        display: "(833) 522-5263",
        tel: "+18335225263",
      },
      {
        label: "South L.A. / Lynwood, Shields for Families",
        display: "(323) 242-5000, ext. 3300",
        tel: "+13232425000",
      },
      {
        label: "San Fernando Valley, Center for Living and Learning",
        display: "(818) 310-1626",
        tel: "+18183101626",
      },
    ],
    email: "clozano@shieldsforfamilies.org",
    address: [
      "South L.A.: Shields for Families, 11705 Deputy Yamamoto Place, Lynwood, CA 90262",
      "Valley: Center for Living and Learning, 14549 Archwood Street, Suite 221, Van Nuys, CA 91405",
    ],
    hours: "County support center: 6 a.m. to 11 p.m. Spanish spoken. Ask for POWR.",
    web: {
      href: "https://jcod.lacounty.gov/program/providing-opportunities-for-women-in-reentry-powr/",
      label: "jcod.lacounty.gov",
    },
    note: "Valley email on the county page: trisha@center4living.org. County questions: carreola@jcod.lacounty.gov.",
  },
  {
    id: "chrysalis",
    name: "Chrysalis",
    tags: ["work"],
    area: "Downtown, South L.A., Pacoima, and Santa Monica",
    forWhom:
      "Anyone looking for work, including people with a record, a gap in work history, or no recent job. Services are free.",
    summary:
      "They help you write a résumé, practice an interview, use a computer, and talk about a conviction with an employer. Sometimes there is a short paid job while you look. Orientation downtown is Monday through Thursday at 8 a.m.",
    say: "I need help finding a job. I can come to orientation. I have a record, and I want help talking about it.",
    phones: [
      { label: "Downtown front desk", display: "(213) 806-6300", tel: "+12138066300" },
      { label: "New clients", display: "(213) 394-2390", tel: "+12133942390" },
      {
        label: "Reentry center at DOORS",
        display: "(323) 730-4471",
        tel: "+13237304471",
      },
    ],
    email: "CS@changelives.org",
    address: [
      "Downtown: 522 S. Main St., Los Angeles, CA 90013",
      "Just out: Chrysalis at DOORS, 3965 S. Vermont Ave., 3rd floor, Los Angeles, CA 90037",
      "Valley: 13545 Van Nuys Blvd., Pacoima, CA 91331, (818) 794-4200",
      "Westside: 1853 Lincoln Blvd., Santa Monica, CA 90404, (310) 401-9400",
    ],
    hours:
      "Downtown: Monday–Thursday 8 a.m.–12 p.m. and 1–4 p.m., Friday 8 a.m.–12 p.m. DOORS: Monday–Thursday 9 a.m.–12 p.m. and 1–4 p.m. Closed Friday.",
    web: { href: "https://www.changelives.org", label: "changelives.org" },
  },
  {
    id: "homeboy",
    name: "Homeboy Industries",
    tags: ["work"],
    area: "Chinatown, Los Angeles",
    forWhom:
      "People who have been incarcerated or gang-involved. Women and men both walk in. If you want a women-only room, use Downtown Women's Center, Crossroads, A New Way of Life, or POWR.",
    summary:
      "Job training, classes, legal help, tattoo removal, and a workforce desk that will sit with you on a résumé and a real interview. Ask for employment services.",
    say: "I need employment services. I was incarcerated. Can I talk with someone in workforce development?",
    phones: [{ label: "Main", display: "(323) 526-1254", tel: "+13235261254" }],
    email: "info@homeboyindustries.org",
    address: ["130 W. Bruno St.", "Los Angeles, CA 90012"],
    hours: "Call before you go. Hours change.",
    web: { href: "https://homeboyindustries.org", label: "homeboyindustries.org" },
    note: "Employment desk email: employmentservices@homeboyindustries.org. You can also ask for extension 333.",
  },
];
