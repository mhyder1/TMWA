export interface TeamMember {
  name: string;
  role: string;
  image: string;
  delay: number;
}

/** 2025-27 Leadership Team. */
export const teamMembers: TeamMember[] = [
  { name: "Robyn Abdusamad", role: "Interim President", image: "/img/team/orange_flower.jpg", delay: 100 },
  { name: "- Open -", role: "Vice President", image: "/img/team/purple_flower.jpg", delay: 200 },
  { name: "Kimberly Harper", role: "Secretary", image: "/img/team/orange_flower.jpg", delay: 300 },
  { name: "- Open -", role: "Treasurer", image: "/img/team/purple_flower.jpg", delay: 300 },
  { name: "Kayla Walton", role: "Membership Coordinator", image: "/img/team/orange_flower.jpg", delay: 300 },
  { name: "Zaynab Abdusamad", role: "Communications Officer", image: "/img/team/purple_flower.jpg", delay: 300 },
];

export interface Committee {
  label: string;
  members?: string[];
}

/**
 * 2025-27 Committee Chairpersons.
 * `members` renders as a nested <ul> beneath the chairperson line,
 * preserving the original layout (nested list is a sibling of the <li>).
 */
export const committeeChairpersons: Committee[] = [
  {
    label: "Community Service: Mounirah Khadar - Greene",
    members: ["Members: Khadija Pierce - Norfleet"],
  },
  { label: "Education: Robyn Abdusamad" },
  { label: "Health & Wellness: Hudaa Hadiyah" },
  { label: "Mentorships: Kimberly Harper" },
  {
    label:
      "Social Engagement: Zaynab Abdusamad (teens/young adults)/Courtney Caesar (adults)",
    members: ["Members: Kayla Walton"],
  },
];