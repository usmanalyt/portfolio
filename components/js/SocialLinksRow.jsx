import React from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

/**
 * React.js (.jsx) Social & Direct Contact Icon Row for Hero and Footer.
 */
export function SocialLinksRow({
  githubUrl,
  linkedinUrl,
  email,
  phone = "",
  label = "Connect:",
  showPhone = true,
}) {
  const items = [
    {
      name: "GitHub",
      href: githubUrl,
      external: true,
      Icon: Github,
    },
    {
      name: "LinkedIn",
      href: linkedinUrl,
      external: true,
      Icon: Linkedin,
    },
    {
      name: "Email",
      href: `mailto:${email}`,
      external: false,
      Icon: Mail,
    },
    ...(showPhone && phone
      ? [
          {
            name: "Phone",
            href: `tel:${phone.replace(/\s+/g, "")}`,
            external: false,
            Icon: Phone,
          },
        ]
      : []),
  ];

  return (
    <div className="flex items-center gap-3">
      {label && (
        <span className="text-xs font-medium text-[var(--text-color-light)]">
          {label}
        </span>
      )}
      {items.map(({ name, href, external, Icon }) => (
        <a
          key={name}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={name}
          title={name}
          className="kai-icon-btn"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
