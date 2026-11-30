import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/content/portfolio";

const socialLinks = [
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "Correo", href: `mailto:${profile.email}`, Icon: Mail },
];

export function SocialLinks() {
  return (
    <ul className="flex gap-3 sm:gap-4" aria-label="Redes y correo">
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} aria-label={label} title={label} className="icon-action sm:size-14">
            <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
