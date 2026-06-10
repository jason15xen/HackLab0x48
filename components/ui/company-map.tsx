import { company } from "@/lib/data";

type CompanyMapProps = {
  className?: string;
  title?: string;
  showLink?: boolean;
};

export function CompanyMap({
  className = "",
  title = "株式会社ハックラボの所在地",
  showLink = true,
}: CompanyMapProps) {
  const { address } = company;

  return (
    <div className={`company-map ${className}`.trim()}>
      <div className="company-map-frame-wrap">
        <iframe
          title={title}
          src={address.mapEmbedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="company-map-frame"
        />
      </div>
      {showLink && (
        <a
          href={address.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="company-map-link link-accent"
        >
          Google マップで開く
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      )}
    </div>
  );
}
