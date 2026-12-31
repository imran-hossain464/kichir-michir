import Image from "next/image";
import greeting from "./happy-new-year.png";
import LiveFireworks from "./LiveFireworks";
import LetterColors from "./LetterColors";

// Tiny inline placeholder so the hero paints instantly on slow networks.
const HERO_PLACEHOLDER =
  "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAACQBACdASoYAA4APzmGulQvKSWjMAgB4CcJbACdMoAKRq9Pvx7qpbMgWxqFEQAA/vkP12WxiGUpgHdcTku7JsXwiruK56hrWSN/2zsz5DuzDJvouZs9mLCHgVzDZpKA5lQzRsBhSZ2HJKQSrkk8epMDqFpTzMfYAAA=";

const socials = [
  { name: "YouTube", className: "youtube", url: "https://www.youtube.com/@Kichir.Michir-c8d" },
  { name: "Instagram", className: "instagram", url: "https://www.instagram.com/kichirmichir__/" },
  { name: "Facebook", className: "facebook", url: "https://www.facebook.com/people/Kichir-Michir/61597787726640/" },
  { name: "LinkedIn", className: "linkedin", url: "https://www.linkedin.com/company/kichir-michir" }
];

function SocialIcon({ type }) {
  return (
    <span className={"social-icon " + type} aria-hidden="true">
      {type === "youtube" && <span className="yt-play" />}
      {type === "instagram" && <span className="ig-camera" />}
      {type === "facebook" && <span className="fb-letter">f</span>}
      {type === "linkedin" && <span className="in-letter">in</span>}
    </span>
  );
}

function MotionControl() {
  return (
    <label className="motion-control" title="Pause or resume fireworks and logo animation">
      <input id="pause-motion" type="checkbox" aria-label="Pause animations" />
      <span className="motion-icon" aria-hidden="true" />
      <span className="motion-label" aria-hidden="true">
        <span className="motion-running">Pause animations</span>
        <span className="motion-paused">Play animations</span>
      </span>
    </label>
  );
}

export default function Home() {
  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="/" aria-label="Kichir Michir home">
          <span className="brand-image"><Image src="/logo.webp" alt="" width={72} height={72} priority /></span>
          <span className="brand-name">
            <span>Kichir <b>Michir</b></span>
            <small lang="bn">কিচিরমিচির</small>
          </span>
        </a>
        <MotionControl />
      </header>
      <main className="hero" aria-labelledby="hero-title">
        <div className="world" aria-hidden="true">
          {/* Preload the hero image for the current viewport so it starts fetching immediately. */}
          <link rel="preload" as="image" href="/new-year-mobile.webp" media="(max-width: 760px)" fetchPriority="high" />
          <link rel="preload" as="image" href="/new-year.webp" media="(min-width: 761px)" fetchPriority="high" />
          <picture className="hero-picture">
            <source media="(max-width: 760px)" srcSet="/new-year-mobile.webp" width={880} height={941} />
            <img
              src="/new-year.webp"
              alt=""
              width={1672}
              height={941}
              fetchPriority="high"
              decoding="async"
              className="hero-image"
              style={{ backgroundImage: `url("${HERO_PLACEHOLDER}")` }}
            />
          </picture>
          <div className="atmosphere"/>
          <div className="sky"><LiveFireworks /></div>
        </div>
        <div className="hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">
              <Image
                src={greeting}
                alt="Happy New Year!"
                sizes="(max-width: 980px) min(88vw, 400px), min(32vw, 520px)"
                loading="eager"
              />
              <LetterColors src={greeting.src} />
            </h1>
            <p className="intro">We’re coming soon with lots of stories to tell!</p>
            <div lang="bn" className="bengali">
              <h2>শুভ নববর্ষ!</h2>
              <p>আমরা শীঘ্রই আসছি আপনাদের অনেক গল্প শোনাতে।</p>
            </div>
            <div className="actions">
              <a className="primary-action" href={socials[0].url} target="_blank" rel="noopener noreferrer"><SocialIcon type="youtube" /> <span>Join us on YouTube</span><span className="right-arrow" aria-hidden="true"/></a>

            </div>
          </div>
        </div>
      </main>
      <footer className="footer" id="socials">
        <div className="social-group">
          <span className="follow-label">Follow the fun</span>
          <nav className="socials" aria-label="Find us on social media">
            {socials.map(social => (
              <a className={"social-link " + social.className} key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" title={social.name}>
                <SocialIcon type={social.className} /><span>{social.name}</span>
              </a>
            ))}
          </nav>
        </div>
        <span className="footer-love">
          Made with{" "}
          <svg width="17" height="10.2" viewBox="0 0 20 12" aria-hidden="true">
            <rect width="20" height="12" fill="#006a4e" />
            <circle cx="9" cy="6" r="4" fill="#f42a41" />
          </svg>{" "}
          <span aria-label="love">♥</span> in Bangladesh.
        </span>
        <small>© 2027 Kichir Michir</small>
      </footer>
    </div>
  );
}
