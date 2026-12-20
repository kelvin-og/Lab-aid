import type { SVGProps } from "react";

interface SocialIconProps extends SVGProps<SVGSVGElement> {
  className?: string;
  variant?: "color" | "monochrome";
}

/**
 * Official WhatsApp Brand Logo
 * Recognisable green circular speech bubble with lower-left tail and white telephone handset.
 */
export function WhatsAppIcon({
  className = "h-5 w-5",
  variant = "color",
  ...props
}: SocialIconProps) {
  if (variant === "monochrome") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.41a8.204 8.204 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.43 1.03 2.6.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.17 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      {/* Official WhatsApp green speech bubble badge */}
      <path
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2z"
        fill="#25D366"
      />
      {/* Official white telephone handset */}
      <path
        d="M17.52 14.33c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.43 1.03 2.6.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.17 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/**
 * Official Facebook Brand Logo
 * Recognisable Facebook blue badge with authentic offset white 'f'.
 */
export function FacebookIcon({
  className = "h-5 w-5",
  variant = "color",
  ...props
}: SocialIconProps) {
  if (variant === "monochrome") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
      <path
        d="M13.5 12.5H15.5L15.8 10H13.5V8.5C13.5 7.8 13.8 7.2 14.8 7.2H15.9V5.1C15.5 5 14.6 4.9 13.7 4.9C11.5 4.9 10.1 6.2 10.1 8.7V10H8V12.5H10.1V19.8C10.7 19.9 11.3 20 12 20C12.5 20 13 19.9 13.5 19.8V12.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/**
 * Official Instagram Brand Logo
 * Recognisable rounded camera icon with official sunset radial gradient and white glyph.
 */
export function InstagramIcon({
  className = "h-5 w-5",
  variant = "color",
  ...props
}: SocialIconProps) {
  if (variant === "monochrome") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <radialGradient id="labAidIgGrad" cx="20%" cy="105%" r="130%">
          <stop offset="0%" stopColor="#ffda77" />
          <stop offset="10%" stopColor="#fcae4c" />
          <stop offset="35%" stopColor="#ff4669" />
          <stop offset="60%" stopColor="#d12280" />
          <stop offset="100%" stopColor="#8f20bb" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#labAidIgGrad)" />
      <rect
        x="6"
        y="6"
        width="12"
        height="12"
        rx="3.5"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        fill="none"
      />
      <circle cx="12" cy="12" r="3" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
      <circle cx="15.5" cy="8.5" r="0.9" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Official LinkedIn Brand Logo
 * Recognisable LinkedIn professional blue badge with authentic white 'in'.
 */
export function LinkedInIcon({
  className = "h-5 w-5",
  variant = "color",
  ...props
}: SocialIconProps) {
  if (variant === "monochrome") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0A66C2" />
      <path
        d="M7.1 9.5H9.5V17H7.1V9.5ZM8.3 6.2C7.5 6.2 6.9 6.8 6.9 7.6C6.9 8.4 7.5 9 8.3 9C9.1 9 9.7 8.4 9.7 7.6C9.7 6.8 9.1 6.2 8.3 6.2ZM14.3 9.3C13.2 9.3 12.5 9.9 12.2 10.4V9.5H9.9V17H12.3V13.1C12.3 12.1 12.5 11.1 13.8 11.1C15 11.1 15.1 12.2 15.1 13.2V17H17.5V12.7C17.5 10.6 17 9.3 14.3 9.3Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/**
 * Official YouTube Brand Logo
 * Recognisable YouTube red rounded rectangle with authentic white play triangle.
 */
export function YouTubeIcon({
  className = "h-5 w-5",
  variant = "color",
  ...props
}: SocialIconProps) {
  if (variant === "monochrome") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
        {...props}
      >
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
        fill="#FF0000"
      />
      <path d="M9.75 15.5V8.5L15.75 12L9.75 15.5Z" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Official X Brand Logo (formerly Twitter)
 * Authentic angular modern X geometry.
 */
export function XIcon({ className = "h-5 w-5", variant = "color", ...props }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
