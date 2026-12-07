import {
  faFacebook,
  faInstagram,
  faPatreon,
  faSpotify,
  faTiktok,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";

import { Link } from "@components";
import collaboratorsConfig from "@config/collaborators.yml";
import config from "@config/config.yml";
import menu from "@config/menu.yml";
import translations from "@config/translations.yml";
import { useLocale } from "@hooks";
import { baseUrl } from "@utils/baseUrl";

const socialLinks = [
  { href: config.socialMedia.instagram, icon: faInstagram, label: "Instagram" },
  { href: config.socialMedia.patreon, icon: faPatreon, label: "Patreon" },
  { href: config.socialMedia.tiktok, icon: faTiktok, label: "TikTok" },
  { href: config.socialMedia.spotify, icon: faSpotify, label: "Spotify" },
  { href: config.socialMedia.youtube, icon: faYoutube, label: "Youtube" },
  { href: config.socialMedia.facebook, icon: faFacebook, label: "Facebook" },
] as const;

export const Footer = () => {
  const locale = useLocale();
  const { collaborators } = collaboratorsConfig;

  return (
    <footer className="footer">
      <div className="footer__main footer__inset">
        <section className="footer__brand">
          <Link href="/" className="footer__brand-link">
            <Image
              src={baseUrl("/images/logo-black.png")}
              height={51}
              width={200}
              alt={config.name}
              className="footer__logo"
            />
          </Link>
          <div className="footer__network-links">
            {socialLinks.map(({ href, icon, label }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                aria-label={label}
                className="footer__network-link"
              >
                <FontAwesomeIcon icon={icon} />
              </Link>
            ))}
          </div>
        </section>

        <section className="footer__updates">
          <h2 className="footer__updates-heading">
            {translations.footer_newsletter_heading[locale]}
          </h2>
          <p className="footer__updates-subtitle">
            {translations.footer_newsletter_subtitle[locale]}
          </p>
          <Link
            href={config.newsletterLink}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__updates-link"
          >
            {translations.subscribe[locale]}
          </Link>
        </section>

        <nav className="footer__nav" aria-label="Footer navigation">
          <div className="footer__nav-group">
            <p className="footer__nav-label">
              {translations.footer_links_heading[locale]}
            </p>
            <ul className="footer__nav-list">
              <li>
                <Link href={menu.home.link}>{menu.home[locale]}</Link>
              </li>
              <li>
                <Link href={menu.about.link}>
                  {translations.footer_spirit[locale]}
                </Link>
              </li>
              <li>
                <Link href={menu.association.link}>
                  {menu.association[locale]}
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer__nav-group">
            <p className="footer__nav-label">
              {translations.footer_help_heading[locale]}
            </p>
            <ul className="footer__nav-list">
              <li>
                <Link href="/#faqs">{translations.faqs[locale]}</Link>
              </li>
              <li>
                <Link href={menu.legalDisclaimer.link}>
                  {menu.legalDisclaimer[locale]}
                </Link>
              </li>
              <li>
                <Link href={menu.privacyPolicy.link}>
                  {menu.privacyPolicy[locale]}
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      {collaborators.length > 0 && (
        <>
          <div className="footer__inset">
            <hr className="footer__divider" />
          </div>
          <p className="footer__collaborators-title footer__inset">
            {translations.collaborators[locale]}
          </p>
          <div className="footer__collaborators-logos">
            {collaborators.map((collaborator) => {
              const logo = (
                <img
                  src={baseUrl(`/images/collaborators/${collaborator.id}.webp`)}
                  alt={collaborator.name}
                  className="footer__collaborator-logo"
                />
              );

              return (
                <span
                  key={collaborator.id}
                  data-collaborator={collaborator.id}
                  className="footer__collaborator-item"
                >
                  {collaborator.url ? (
                    <Link
                      href={collaborator.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={collaborator.name}
                    >
                      {logo}
                    </Link>
                  ) : (
                    logo
                  )}
                </span>
              );
            })}
          </div>
        </>
      )}

      <style jsx>{`
        .footer {
          --footer-max-width: 1440px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
          width: 100%;
          padding-top: 61px;
          padding-bottom: 40px;
          background-color: var(--color-primary-light);
          color: var(--color-neutral-900);
        }

        .footer__inset {
          width: 100%;
          max-width: var(--footer-max-width);
          padding-inline: 20px;
        }

        .footer :global(a) {
          text-decoration: none;
        }

        .footer__main {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 56px;
          padding-bottom: 24px;
        }

        .footer__brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 32px;
          width: 100%;
        }

        .footer :global(a.footer__brand-link) {
          display: block;
          width: 100%;
          max-width: 15.5rem;
          text-decoration: none;
        }

        .footer :global(a.footer__brand-link) :global(img) {
          width: 100% !important;
          height: auto !important;
        }

        .footer__network-links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
        }

        .footer :global(a.footer__network-link) {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          font-size: 32px;
          line-height: 1;
          color: var(--color-neutral-900);
        }

        .footer :global(a.footer__network-link:hover),
        .footer :global(a.footer__network-link:active) {
          color: var(--color-primary);
        }

        .footer__updates {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          width: 100%;
          max-width: 368px;
          padding-top: 8px;
          text-align: center;
        }

        .footer__updates-heading {
          margin: 0;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 20px;
          line-height: normal;
          color: #1e1e1e;
        }

        .footer__updates-subtitle {
          margin: 0;
          font-family: var(--font-body);
          font-weight: 300;
          font-size: 14px;
          line-height: normal;
          color: #1e1e1e;
        }

        .footer :global(a.footer__updates-link) {
          display: inline-block;
          width: auto;
          padding: 10px 12px;
          border-radius: 6px;
          background-color: var(--color-secondary);
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 14px;
          line-height: 20px;
          letter-spacing: 0.25px;
          text-align: center;
          text-transform: uppercase;
          color: var(--color-neutral-900);
          text-decoration: none;
          transition:
            background-color 0.2s ease,
            color 0.2s ease;
        }

        .footer :global(a.footer__updates-link:hover),
        .footer :global(a.footer__updates-link:active) {
          background-color: color-mix(in srgb, var(--color-secondary-dark) 78%, black);
          color: var(--color-white);
        }

        .footer__nav {
          display: flex;
          justify-content: center;
          gap: 60px;
          width: 100%;
          padding-inline: 48px;
        }

        .footer__nav-group {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer__nav-label {
          margin: 0;
          font-family: var(--font-body);
          font-weight: 700;
          font-size: 12px;
          line-height: normal;
          color: #9f9f9f;
        }

        .footer__nav-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer__nav-list :global(a) {
          font-family: var(--font-body);
          font-weight: 400;
          font-size: 12px;
          line-height: normal;
          color: #000;
        }

        .footer__nav-list :global(a:hover),
        .footer__nav-list :global(a:active) {
          color: var(--color-primary);
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .footer__divider {
          border: 0;
          border-top: 1px solid #cac4d0;
          width: 100%;
          margin: 0;
        }

        .footer__collaborators-title {
          margin: 0;
          font-family: var(--font-body);
          font-weight: 500;
          font-size: 14px;
          line-height: 16px;
          letter-spacing: 0.4px;
          text-align: center;
          text-transform: uppercase;
          color: #7a7675;
        }

        .footer__collaborators-logos {
          display: grid;
          grid-template-columns: max-content max-content;
          justify-content: center;
          justify-items: start;
          align-items: center;
          column-gap: 32px;
          row-gap: 28px;
          width: 100%;
        }

        .footer__collaborator-item {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          height: 40px;
          width: max-content;
        }

        .footer__collaborator-item :global(a) {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          height: 100%;
          width: auto;
        }

        .footer__collaborator-logo {
          display: block;
          width: auto;
          height: 100%;
          max-width: 100%;
          object-fit: contain;
          object-position: left center;
        }

        @media (min-width: 1024px) {
          .footer__inset {
            padding-inline: 80px;
          }

          .footer__main {
            display: grid;
            grid-template-columns: 1fr auto 1fr;
            align-items: start;
            gap: 32px;
          }

          .footer__brand {
            align-items: flex-start;
            justify-self: start;
            gap: 36px;
            width: auto;
          }

          .footer__network-links {
            justify-content: flex-start;
          }

          .footer__updates {
            justify-self: center;
          }

          .footer__nav {
            justify-self: end;
            justify-content: space-between;
            gap: 24px;
            width: 296px;
            max-width: 100%;
            padding-inline: 0;
          }

          .footer__divider {
            width: min(1032px, 100%);
            margin-inline: auto;
          }

          .footer__collaborators-logos {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: center;
            column-gap: 32px;
            row-gap: 24px;
            width: 100%;
            max-width: var(--footer-max-width);
            padding-inline: 24px;
          }

          .footer__collaborator-item {
            flex: 0 0 auto;
            height: 56px;
            max-width: 100%;
          }
        }
      `}</style>
    </footer>
  );
};
