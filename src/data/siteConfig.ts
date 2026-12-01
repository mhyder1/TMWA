/**
 * Central site configuration: brand, contact, links, and navigation.
 *
 * Editing values here updates the site everywhere the data is used
 * (header nav, footer, contact, CTA, scholarship).
 */
export const siteConfig = {
  brand: "TMWA",
  fullName: "Triad Muslim Women of Alliance",
  contactEmail: "triadmwa@gmail.com",
  links: {
    donate: "https://form.jotform.com/252273354573156",
    join: "https://pci.jotform.com/form/251694076213154",
    scholarship: "https://form.jotform.com/262326194320148",
    eventRsvp: "https://pci.jotform.com/form/252273410627149",
  },
};

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

/** Header primary navigation (the DONATE button is rendered separately). */
export const navLinks: NavLink[] = [
  { label: "Home", href: "#hero", active: true },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Join", href: "#join" },
  { label: "Team", href: "#team" },
  { label: "Scholarship", href: "#scholarship" },
  { label: "Contact", href: "#contact" },
];

export interface SocialLink {
  icon: string;
  href: string;
}

/** Footer social links. */
export const socialLinks: SocialLink[] = [
  { icon: "bi bi-facebook", href: "https://www.facebook.com/profile.php?id=61572938665325" },
  { icon: "bi bi-instagram", href: "https://www.instagram.com/triadmwa" },
  { icon: "bi bi-tiktok", href: "https://www.tiktok.com/@triadmuslimwomenalliance" },
  { icon: "bi bi-linkedin", href: "https://www.linkedin.com/in/triad-muslim-women-alliance-590849383/" },
];