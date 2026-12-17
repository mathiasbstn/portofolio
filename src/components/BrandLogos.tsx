interface LogoProps {
  className?: string;
}

interface LogoTileProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  imgClassName?: string;
  bgClassName?: string;
}

function LogoTile({
  src,
  alt,
  title,
  className = 'h-12 w-12',
  imgClassName = 'object-contain',
  bgClassName = 'bg-white p-1.5',
}: LogoTileProps) {
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 shadow-sm dark:border-white/15 ${bgClassName} ${className}`}
      title={title}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full ${imgClassName}`}
      />
    </div>
  );
}

export const DuniaGamesLogo = ({ className = 'h-12 w-12' }: LogoProps) => (
  <LogoTile
    src="./logos/dunia-games.jpg"
    alt="Dunia Games logo"
    title="Dunia Games (Telkomsel)"
    bgClassName="bg-[#1a2468]"
    imgClassName="object-cover"
    className={className}
  />
);

export const TemanBumilLogo = ({ className = 'h-11 w-11' }: LogoProps) => (
  <LogoTile
    src="./logos/teman-bumil.png"
    alt="Teman Bumil logo"
    title="Teman Bumil"
    className={className}
  />
);

export const TemanDiabetesLogo = ({ className = 'h-11 w-11' }: LogoProps) => (
  <LogoTile
    src="./logos/teman-diabetes.png"
    alt="Teman Diabetes logo"
    title="Teman Diabetes"
    className={className}
  />
);

export const AccLogo = ({ className = 'h-12 w-12' }: LogoProps) => (
  <LogoTile
    src="./logos/acc.png"
    alt="Astra Credit Companies logo"
    title="Astra Credit Companies (ACC)"
    bgClassName="bg-white p-1"
    className={className}
  />
);

export const BerijalanLogo = ({ className = 'h-11 w-11' }: LogoProps) => (
  <LogoTile
    src="./logos/berijalan.png"
    alt="Berijalan logo"
    title="Berijalan (member of Astra)"
    bgClassName="bg-white p-1"
    className={className}
  />
);

export const GueLogo = ({ className = 'h-12 w-12' }: LogoProps) => (
  <LogoTile
    src="./logos/gue.jpg"
    alt="PT Global Urban Esensial logo"
    title="PT Global Urban Esensial"
    className={className}
  />
);

export const SaltLogo = ({ className = 'h-12 w-12' }: LogoProps) => (
  <LogoTile
    src="./logos/salt.png"
    alt="SALT logo"
    title="SALT Indonesia"
    bgClassName="bg-white p-2"
    className={className}
  />
);

export function AiWorkflowLogo({ className = 'h-12 w-12' }: LogoProps) {
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#059669] to-[#0d9488] text-white shadow-sm ring-1 ring-black/5 ${className}`}
      title="n8n + Gemini AI Workflow"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
        <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
      </svg>
    </div>
  );
}
