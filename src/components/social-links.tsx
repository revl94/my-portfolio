import { Github, Linkedin, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { profile } from "@/content/portfolio";

const socialLinks = [
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: null, href: `mailto:${profile.email}`, Icon: Mail },
];

export function SocialLinks() {
  const t = useTranslations("Home");

  return (
    <ul className="flex gap-3 sm:gap-4" aria-label={t("socialLinks")}>
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={href}>
          <a href={href} aria-label={label ?? t("email")} title={label ?? t("email")} className="icon-action sm:size-14">
            <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
