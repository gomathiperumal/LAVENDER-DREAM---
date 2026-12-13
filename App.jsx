import { useEffect, useRef, useState } from "react";

// ==============================
// ANIME IMAGES
// ==============================

import mikeyAnime from "./mikey_anime.jpg";
import leviAnime from "./levi_anime.jpg";
import sukunaAnime from "./sukuna_anime.png";
import kushinaAnime from "./kushina_anime.jpg";
import valdigoAnime from "./valdigo_anime.jpg";
import luffyAnime from "./luffy_anime.jpg";
import aiyonokojiAnime from "./aiyonokoji_anime.jpg";
import tojiAnime from "./toji_anime.jpg";
import sangaviPhoto from "./sangavi.jpeg";

// ==============================
// COUNTDOWN
// ==============================

const TARGET_DATE = new Date(
  "2026-08-20T00:00:00+05:30"
).getTime();

// Keep TRUE while testing.
// Change to FALSE before the final midnight surprise.
const TEST_MODE = false;

// ==============================
// ANIME DATA
// ==============================

const animeImages = [
  {
    image: mikeyAnime,
    name: "Mikey",
  },
  {
    image: leviAnime,
    name: "Levi",
  },
  {
    image: sukunaAnime,
    name: "Sukuna",
  },
  {
    image: kushinaAnime,
    name: "Kushina",
  },
  {
    image: valdigoAnime,
    name: "Valdigo",
  },
  {
    image: luffyAnime,
    name: "Luffy",
  },
  {
    image: aiyonokojiAnime,
    name: "Aiyonokoji",
  },
  {
    image: tojiAnime,
    name: "Toji",
  },
];

const birthdayBalloons = [
  { id: "joy", color: "#c59bea", message: "May your year sparkle with joy! ✨" },
  { id: "shine", color: "#d4b5f2", message: "Keep shining, birthday star! 🌟" },
  { id: "hug", color: "#b78be0", message: "Sending you a big birthday hug! 💜" },
  { id: "dreams", color: "#cda7ed", message: "May every little dream bloom! 🪻" },
  { id: "laughter", color: "#ad83d4", message: "Here’s to laughter all year long! 🎂" },
  { id: "bright", color: "#dec4f5", message: "You make the world brighter! 🎈" },
];

const LETTER_RECIPIENT = "My special person";

// ==============================
// REMAINING TIME
// ==============================

function getRemainingTime() {
  const difference = TARGET_DATE - Date.now();

  if (difference <= 0) {
    return {
      finished: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    finished: false,

    days: Math.floor(
      difference / (1000 * 60 * 60 * 24)
    ),

    hours: Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    ),

    minutes: Math.floor(
      (difference / (1000 * 60)) % 60
    ),

    seconds: Math.floor(
      (difference / 1000) % 60
    ),
  };
}

// ==============================
// APP
// ==============================

function App() {
  const [time, setTime] = useState(
    getRemainingTime()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getRemainingTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-reveal]");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  // ==============================
  // BIRTHDAY REVEAL
  // ==============================

  if (time.finished || TEST_MODE) {
    return <BirthdayReveal />;
  }

  // ==============================
  // COUNTDOWN PAGE
  // ==============================

  return (
    <main className="birthday-page">

      <div className="glow glow-one" aria-hidden="true"></div>
      <div className="glow glow-two" aria-hidden="true"></div>

      <div className="stars" aria-hidden="true">
        ✦ · ✧ · ✦ · ✧ · ✦
      </div>

      <div className="moon" aria-hidden="true">
        ☾
      </div>

      <div className="petal petal-one" aria-hidden="true">
        🪻
      </div>

      <div className="petal petal-two" aria-hidden="true">
        🪻
      </div>

      <div className="petal petal-three" aria-hidden="true">
        🪻
      </div>

      <section className="content" data-reveal>

        <p className="eyebrow">
          ✦ A LITTLE SURPRISE FOR YOU ✦
        </p>

        <h1>
          Something Special
          <span>
            Is Waiting For You
          </span>
        </h1>

        <div className="divider">
          ───── ✦ ─────
        </div>

        <p className="countdown-title">
          YOUR SURPRISE BEGINS IN
        </p>

        <div className="countdown">

          <TimeBox
            value={time.days}
            label="DAYS"
          />

          <TimeBox
            value={time.hours}
            label="HOURS"
          />

          <TimeBox
            value={time.minutes}
            label="MINUTES"
          />

          <TimeBox
            value={time.seconds}
            label="SECONDS"
          />

        </div>

        <div className="waiting">
          🪻 WAIT FOR IT...
        </div>

        <p className="birthday-date">
          August 20 • 12:00 AM
        </p>

      </section>

    </main>
  );
}

// ==============================
// TIME BOX
// ==============================

function TimeBox({ value, label }) {
  return (
    <div className="time-box">

      <strong>
        {String(value).padStart(2, "0")}
      </strong>

      <small>
        {label}
      </small>

    </div>
  );
}

// ==============================
// BIRTHDAY REVEAL
// ==============================

function BirthdayReveal() {
  const [letterState, setLetterState] = useState("closed");
  const [showBalloons, setShowBalloons] = useState(false);
  const [balloons, setBalloons] = useState(() =>
    birthdayBalloons.map((balloon) => ({ ...balloon, status: "ready" }))
  );
  const letterRef = useRef(null);
  const popTimers = useRef(new Map());

  useEffect(() => {
    if (letterState !== "opening") {
      return undefined;
    }

    const timer = window.setTimeout(() => setLetterState("open"), 720);

    return () => window.clearTimeout(timer);
  }, [letterState]);

  useEffect(() => {
    if (letterState !== "open") {
      return undefined;
    }

    letterRef.current?.focus();
    const timer = window.setTimeout(() => setShowBalloons(true), 600);
    return () => window.clearTimeout(timer);
  }, [letterState]);

  useEffect(() => {
    const timers = popTimers.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  function popBalloon(id) {
    if (popTimers.current.has(id)) {
      return;
    }

    setBalloons((current) =>
      current.map((balloon) =>
        balloon.id === id ? { ...balloon, status: "popping" } : balloon
      )
    );

    const timer = window.setTimeout(() => {
      setBalloons((current) =>
        current.map((balloon) =>
          balloon.id === id ? { ...balloon, status: "popped" } : balloon
        )
      );
      popTimers.current.delete(id);
    }, 260);

    popTimers.current.set(id, timer);
  }

  return (
    <main className="reveal-page">

      {/* ==============================
          BACKGROUND GLOW
      ============================== */}

      <div className="reveal-glow" aria-hidden="true"></div>

      {/* ==============================
          SPARKLES
      ============================== */}

      <div className="confetti" aria-hidden="true">

        <div className="sparkle-field">

          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
          <span>✧</span>

        </div>

        ✨ 🪻 ✦ 💜 ✧ 🪻 ✨ ✦

      </div>

      {/* ==============================
          FALLING LAVENDER PETALS
      ============================== */}

      <div className="petal-rain" aria-hidden="true">

        <span>🪻</span>
        <span>🪻</span>
        <span>🪻</span>
        <span>🪻</span>
        <span>🪻</span>
        <span>🪻</span>
        <span>🪻</span>
        <span>🪻</span>

      </div>

      <section
        className={`surprise-experience surprise-experience--${letterState}`}
        aria-label="Birthday invitation"
      >
        <div className={`invitation-scene invitation-scene--${letterState}`}>
          <article
            ref={letterRef}
            className="invitation-paper"
            aria-labelledby="invitation-heading"
            aria-hidden={letterState !== "open"}
            tabIndex={letterState === "open" ? -1 : undefined}
          >
            <p className="invitation-kicker">A LITTLE BIRTHDAY LETTER</p>
            <h2 className="invitation-title" id="invitation-heading">
              A birthday wish, just for you
            </h2>
            <p className="invitation-recipient">Dear {LETTER_RECIPIENT},</p>
            <p className="invitation-message">
              Happy birthday to someone who makes every day feel a little
              brighter. I hope the year ahead brings you gentle moments, big
              smiles, new adventures, and all the love you so freely give to
              others.
            </p>
            <p className="invitation-message">
              Thank you for being wonderfully you. You deserve a day as special
              as your heart, and a year filled with everything that makes you
              happiest.
            </p>
            <p className="invitation-signature">With all my love, 💜</p>
          </article>

          <button
            className={`envelope-control envelope-control--${letterState}`}
            type="button"
            aria-label="Open your birthday letter"
            aria-describedby="letter-hint"
            aria-expanded={letterState === "open"}
            aria-hidden={letterState === "open"}
            disabled={letterState !== "closed"}
            onClick={() => {
              if (letterState === "closed") {
                setLetterState("opening");
              }
            }}
          >
            <span className="envelope-back" aria-hidden="true" />
            <span className="envelope-fold envelope-fold--left" aria-hidden="true" />
            <span className="envelope-fold envelope-fold--right" aria-hidden="true" />
            <span className="envelope-fold envelope-fold--bottom" aria-hidden="true" />
            <span className="envelope-flap" aria-hidden="true" />
            <span className="envelope-seal" aria-hidden="true">♥</span>
          </button>
        </div>

        {letterState !== "open" && (
          <p
            className="letter-hint"
            id="letter-hint"
            role={letterState === "opening" ? "status" : undefined}
          >
            {letterState === "closed"
              ? "Tap to open your letter."
              : "Opening your birthday letter…"}
          </p>
        )}

        {showBalloons && (
          <div className="balloon-stage">
            <h2 className="balloon-title">A few birthday wishes</h2>
            <p className="balloon-instruction">
              Tap each balloon to uncover a little wish.
            </p>

            <div
              className="balloon-field"
              role="group"
              aria-label="Pop the six birthday balloons"
            >
              {balloons.map((balloon, index) => (
                <div className="balloon-slot" key={balloon.id}>
                  {balloon.status === "popped" ? (
                    <p className="balloon-message" role="status">
                      {balloon.message}
                    </p>
                  ) : (
                    <button
                      className={`birthday-balloon${balloon.status === "popping" ? " is-popping" : ""}`}
                      type="button"
                      style={{ "--balloon-color": balloon.color }}
                      aria-label={`Pop balloon ${index + 1}`}
                      disabled={balloon.status === "popping"}
                      onClick={() => popBalloon(balloon.id)}
                    >
                      <span className="balloon-body" aria-hidden="true">
                        <span className="balloon-shine" />
                      </span>
                      <span className="balloon-string" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="reveal-content">

        {/* ==============================
            BIRTHDAY HEADING
        ============================== */}

        <p className="reveal-small" data-reveal>
          TODAY IS YOUR SPECIAL DAY
        </p>

        <h1 className="birthday-title" data-reveal>
          HAPPY BIRTHDAY
        </h1>

        <h2 data-reveal>
          💜 SANGAVI 💜
        </h2>

        {/* ==============================
            PHOTO
        ============================== */}

        <div className="photo-frame" data-reveal>

          <img
            src={sangaviPhoto}
            alt="Sangavi"
            className="birthday-photo"
            decoding="async"
          />

        </div>

        {/* ==============================
            BIRTHDAY MESSAGE
        ============================== */}

        <p className="birthday-message" data-reveal>

          Dear Sangavi, 💜

          <br />
          <br />

          May this beautiful new chapter of your life
          be filled with endless happiness, unforgettable
          memories, genuine smiles, and all the dreams
          you've been wishing for.

          <br />
          <br />

          You deserve every beautiful moment today
          and always. Keep smiling, keep shining,
          and never stop being the wonderful person you are. 🪻✨

        </p>

        <div className="reveal-line" aria-hidden="true">
          🪻 ✦ 🪻 ✦ 🪻
        </div>

        {/* ==============================
            ANIME UNIVERSE
        ============================== */}

        <section className="anime-universe" data-reveal>

          <p className="anime-small">
            ✦ HER FAVOURITE UNIVERSE ✦
          </p>

          <h3 className="anime-title">
            🌌 Her Anime Universe 💜
          </h3>

          <p className="anime-subtitle">
            A little world filled with the characters she loves.
          </p>

          <div className="anime-gallery">

            {animeImages.map((anime, index) => (

              <div
                className="anime-card"
                key={anime.name}
                style={{
                  transitionDelay: `${index * 75}ms`,
                }}
                data-reveal
              >

                <img
                  src={anime.image}
                  alt={anime.name}
                  loading="lazy"
                  decoding="async"
                />

                <div className="anime-name">
                  {anime.name}
                </div>

              </div>

            ))}

          </div>

        </section>

        {/* ==============================
            FINAL DECORATION
        ============================== */}

        <div className="reveal-line" aria-hidden="true">
          💜 ✦ 🪻 ✦ 💜 ✦ 🪻 ✦ 💜
        </div>
        {/* ==============================
    BIRTHDAY LETTER
============================== */}

<section className="birthday-letter" data-reveal>

  <div className="letter-glow"></div>

  <p className="letter-small">
    ✦ A LITTLE LETTER FOR YOU ✦
  </p>

  <h3 className="letter-title">
    💌 To Someone Special
  </h3>

  <div className="letter-card">

    <div className="letter-decoration">
      🪻 ✦ 🪻
    </div>

    <p>
      Dear Sangavi, 💜
    </p>

    <p>
      Today is more than just another birthday.
      It is a celebration of the wonderful person
      you are and all the beautiful moments waiting
      for you ahead.
    </p>

    <p>
      May this new chapter bring you endless
      happiness, peaceful days, beautiful memories,
      and countless reasons to smile. ✨
    </p>

    <p>
      May you achieve everything you dream of,
      meet wonderful people along the way,
      and always have the courage to follow
      your heart.
    </p>

    <p>
      Keep smiling, keep shining, and always
      stay the amazing person you are. 🪻
    </p>

    <p className="letter-ending">
      Wishing you a beautiful birthday
      and an even more beautiful year ahead. 💜
    </p>

    <div className="letter-signature">
      With lots of love &amp; wishes 💜
    </div>

    <div className="letter-decoration">
      ✦ 🪻 ✦ 🪻 ✦
    </div>

  </div>

</section>

      </section>

    </main>
  );
}

export default App;