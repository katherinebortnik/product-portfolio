import { useEffect, useRef, useState, type ReactNode } from "react";
import BoftCaseStudyDesktop1920 from "./BoftCaseStudy";
import FlaneurCaseStudyDesktop1920Light from "./FlaneurCaseStudy";

const A = "/product-portfolio/assets";

const assets = {
  boftGraphic: `${A}/079147ebdf09fda2.png`,
  doodleLeft: `${A}/56fa02575dc85cec.png`,
  doodleRight: `${A}/6835c452e062b76a.png`,
  flaneurIcons: `${A}/e55c67d9d637fa81.png`,
  phoneBack: `${A}/072470adc95c7e9d.png`,
  phoneFront: `${A}/b84f4f6cfe335022.png`,
  boftLogo: `${A}/3fce977d1432bfd7.png`,
  phoneLeft: `${A}/141cfae9722c8e84.png`,
  phoneRight: `${A}/391341a62cde4c5e.png`,
  flaneurScreen: `${A}/4211caa69f2d52bb.png`,
  phoneFrame: `${A}/b6d04bd9a5d6287b.png`,
  fermentScreen: `${A}/5a5cccf028d73dd4.png`,
  boftMini: `${A}/3a54aa28b3f290b2.png`,
  swipeScreen: `${A}/4702c55de37e14e8.png`,
  printingHouse: `${A}/2a28ee64f660fe5c.png`,
  boftPhoto: `${A}/5afeb37be6b7efcf.png`,
  poster: `${A}/d7b717386e216a1a.png`,
  galleryBase: `${A}/862dc961ea6ac9a1.png`,
  charactersBase: `${A}/7ca802189ad0186e.png`,
  characters: `${A}/13dcd3bd0e9c325e.png`,
  typeBack: `${A}/1dad068aae17f977.png`,
  typeFront: `${A}/fbd5d4ce4f8caf8f.png`,
  architecturalBack: `${A}/86a23707d5efee81.png`,
  architectural: `${A}/ee4e916e54398f19.png`,
  abstract: `${A}/35657f55e1deb94e.png`,
  chrome: `${A}/09c88fb9e9917978.png`,
};

type Screen = "portfolio" | "flaneur" | "boft";

function getScreenFromHash(): Screen {
  const hash = window.location.hash.replace(/^#/, "");
  if (hash === "flaneur" || hash === "boft") return hash;
  return "portfolio";
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <nav className="nav" aria-label="Основная навигация">
        <a href="#top">Катя Бортник</a>
        <span className="city desktop-city">Санкт - Петербург</span>
        <div className="contact-links">
          <a href="#contacts">CV</a>
          <a href="https://t.me/katherinebortnik" target="_blank" rel="noreferrer">
            Tg
          </a>
          <a href="mailto:kborbbb@gmail.com">kborbbb@gmail.com</a>
        </div>
      </nav>
      <h1>
        <span>Привет!</span>
        я Катя Бортник, продуктовый дизайнер
      </h1>
      <div className="education">
        <span>СПбГУПТД, бакалавр (2027)</span>
        <span>Информационные системы и технологии в дизайне, 5.0 / 5.0</span>
      </div>
      <span className="city mobile-city">Санкт - Петербург</span>
    </header>
  );
}

function Tooltip({ children, visible }: { children: ReactNode; visible?: boolean }) {
  return <span className={`tooltip ${visible ? "is-tapped" : ""}`}>{children}</span>;
}

type PreviewCardProps = {
  children: ReactNode;
  label: string;
  className: string;
  onClick?: () => void;
};

function PreviewCard({ children, label, className, onClick }: PreviewCardProps) {
  const [tapped, setTapped] = useState(false);
  return (
    <button
      type="button"
      className={`preview-card ${className}`}
      onClick={() => {
        setTapped((value) => !value);
        onClick?.();
      }}
      onBlur={() => setTapped(false)}
      aria-label={label}
    >
      {children}
      <Tooltip visible={tapped}>{label}</Tooltip>
    </button>
  );
}

function PreviewSet() {
  const scrollToGallery = () => document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" });
  const scrollToPhones = () => document.querySelector("#phone-pair")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="preview-set">
      <PreviewCard label="Фланёр · 2026" className="preview-flaneur">
        <span className="flaneur-crop crop-one">
          <img src={assets.flaneurIcons} alt="" />
        </span>
        <span className="flaneur-crop crop-two">
          <img src={assets.flaneurIcons} alt="" />
        </span>
      </PreviewCard>
      <PreviewCard label="Пара смартфонов 01" className="preview-phones-one" onClick={scrollToGallery}>
        <img className="preview-phone-back" src={assets.phoneBack} alt="" />
        <img className="preview-phone-front" src={assets.phoneFront} alt="" />
      </PreviewCard>
      <PreviewCard label="Додо Дроп · 2026" className="preview-dodo">
        <span className="dodo-phone">
          <video
            src="/product-portfolio/assets/dodo-video1.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              pointerEvents: "none",
            }}
          />
        </span>
        <img className="doodle-left" src={assets.doodleLeft} alt="" />
        <img className="doodle-right" src={assets.doodleRight} alt="" />
      </PreviewCard>
      <PreviewCard label="Boft · 2026" className="preview-poster">
        <img src={assets.boftGraphic} alt="" />
      </PreviewCard>
      <PreviewCard label="Логотип BOFT" className="preview-logo">
        <img src={assets.boftLogo} alt="" />
      </PreviewCard>
      <PreviewCard label="Пара смартфонов 02" className="preview-phones-two" onClick={scrollToPhones}>
        <img src={assets.phoneLeft} alt="" />
        <img src={assets.phoneRight} alt="" />
      </PreviewCard>
    </div>
  );
}

function PreviewRail() {
  return (
    <section className="preview-viewport" aria-label="Быстрые превью проектов">
      <div className="preview-rail">
        <PreviewSet />
        <div className="preview-copy" aria-hidden="true">
          <PreviewSet />
        </div>
      </div>
    </section>
  );
}

type Project = {
  title: string;
  description: string;
  product: string;
  role: string;
  timeline: string;
  image: "flaneur" | "ferment" | "boft" | "swipe";
  active?: boolean;
  latest?: boolean;
};

const projects: Project[] = [
  {
    title: "AI-гид для пеших прогулок по городу",
    description:
      "Персональные пешеходные маршруты под настроение и контекст, потоковый аудиогид и дневник впечатлений в одном приложении.",
    product: "Мобильное приложение (iOS) — умный конструктор прогулок, адаптивный аудиогид",
    role: "Продуктовый дизайнер (исследование, дизайн, разработка)",
    timeline: "Сент 2026 – Ноя 2026",
    image: "flaneur",
    active: true,
    latest: true,
  },
  {
    title: "Трекер ферментации",
    description: "Приложение для сопровождения домашней ферментации",
    product: "Мобильное приложение (iOS) — питание + веллнес",
    role: "Продуктовый дизайнер (исследование, дизайн)",
    timeline: "Фев 2026 – Апр 2026",
    image: "ferment",
  },
  {
    title: "Дизайн интерфейса экрана автомата печати фото BOFT",
    description:
      "Boft mini создавался как ультракомпактный фотокиоск. Вместо статичной наклейки с QR-кодом мы добавили небольшой дисплей, чтобы с первых секунд выстроить эмоциональный контакт с человеком.",
    product: "Интерфейс экрана автомата для печати фото",
    role: "Концепт-дизайнер в команде (разработка сценария + моушн-дизайн)",
    timeline: "Сент 2026",
    image: "boft",
    active: true,
    latest: true,
  },
  {
    title: "Swipe Party",
    description: "Работала в команде стартапа над проектированием мобильного приложения-агрегатора мероприятий.",
    product: "Мобильное приложение (iOS+Android) — развлечения, лайфстайл",
    role: "UI/UX дизайнер в команде",
    timeline: "Февраль 2026– Июль2026",
    image: "swipe",
    latest: true,
  },
];

function CaseButton({ active, onClick }: { active?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      disabled={!active}
      className="case-button"
      onClick={(event) => {
        event.stopPropagation();
        if (active) {
          if (onClick) onClick();
          else document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" });
        }
      }}
    >
      смотреть кейс
    </button>
  );
}

function PhoneVisual({ screen, kind }: { screen: string; kind: string }) {
  return (
    <div className={`project-visual phone-visual ${kind}`}>
      <div className="phone-stack">
        <img className="screen" src={screen} alt="" />
        <img className="frame" src={assets.phoneFrame} alt="" />
      </div>
    </div>
  );
}

function ProjectVisual({ type }: { type: Project["image"] }) {
  if (type === "boft") {
    return (
      <div className="project-visual boft-visual">
        <img src={assets.boftMini} alt="Розовый фотокиоск BOFT mini" />
      </div>
    );
  }
  const screen = type === "flaneur" ? assets.flaneurScreen : type === "ferment" ? assets.fermentScreen : assets.swipeScreen;
  return <PhoneVisual screen={screen} kind={type} />;
}

function ProjectCard({
  project,
  onOpenFlaneur,
  onOpenBoft,
}: {
  project: Project;
  onOpenFlaneur: () => void;
  onOpenBoft: () => void;
}) {
  const isFlaneur = project.image === "flaneur";
  const isBoft = project.image === "boft";
  const onOpenCase = isFlaneur ? onOpenFlaneur : isBoft ? onOpenBoft : undefined;
  return (
    <Reveal>
      <article
        className={`project-card ${project.active ? "is-active" : ""}`}
        onClick={onOpenCase}
        onKeyDown={
          onOpenCase
            ? (event) => {
                if (event.key === "Enter" || event.key === " ") onOpenCase();
              }
            : undefined
        }
        role={onOpenCase ? "link" : undefined}
        tabIndex={onOpenCase ? 0 : undefined}
      >
        <div className="project-heading">
          {project.latest && <span>последняя работа</span>}
        </div>
        <div className="project-layout">
          <div className="project-copy">
            <div className="project-overview">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </div>
            <dl className="project-facts">
              <div>
                <dt>продукт</dt>
                <dd>{project.product}</dd>
              </div>
              <div>
                <dt>роль</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Таймлайн</dt>
                <dd>{project.timeline}</dd>
              </div>
            </dl>
            <CaseButton active={project.active} onClick={onOpenCase} />
          </div>
          <ProjectVisual type={project.image} />
        </div>
      </article>
    </Reveal>
  );
}

type GalleryItem = {
  className: string;
  src?: string;
  alt: string;
  layers?: string[];
};

const galleryLeft: GalleryItem[] = [
  { className: "printing", src: assets.printingHouse, alt: "Типографический проект Printing House" },
  { className: "boft-photo", src: assets.boftPhoto, alt: "Фотокиоск BOFT" },
  { className: "poster", src: assets.poster, alt: "Типографический постер" },
  { className: "phone-pair", alt: "Пара экранов мобильного приложения", layers: [assets.phoneLeft, assets.phoneRight] },
  { className: "blank-work", alt: "Абстрактная 3D-композиция" },
  { className: "characters", src: assets.characters, alt: "Иллюстрации персонажей" },
  { className: "type-graphic", alt: "Типографическая графика", layers: [assets.typeBack, assets.typeFront] },
  { className: "soft-poster", src: assets.charactersBase, alt: "Типографический постер" },
];

const galleryRight: GalleryItem[] = [
  { className: "mobile-screens", alt: "Мобильные экраны", layers: [assets.phoneBack, assets.phoneFront] },
  { className: "architecture", src: assets.architectural, alt: "Архитектурный проект" },
  { className: "boft-graphic", src: assets.boftGraphic, alt: "Графика BOFT" },
  { className: "abstract", src: assets.abstract, alt: "Абстрактная композиция" },
  { className: "boft-logo", src: assets.boftLogo, alt: "Логотип BOFT" },
  { className: "pink-poster", src: assets.architecturalBack, alt: "Розовый постер" },
  { className: "chrome", src: assets.chrome, alt: "Хромированная типографика" },
  { className: "architecture-second", src: assets.architectural, alt: "Архитектурный проект" },
];

const mobileGallery = [
  galleryLeft[0],
  galleryRight[0],
  galleryLeft[1],
  galleryRight[1],
  galleryLeft[2],
  galleryRight[2],
  galleryLeft[3],
  galleryRight[3],
  galleryLeft[4],
  galleryRight[4],
  galleryLeft[5],
  galleryRight[5],
  galleryRight[6],
  galleryLeft[6],
  galleryLeft[7],
  galleryRight[7],
];

function GalleryTile({ item }: { item: GalleryItem }) {
  return (
    <div className={`gallery-tile ${item.className}`} id={item.className === "phone-pair" ? "phone-pair" : undefined}>
      {item.src && <img src={item.src} alt={item.alt} />}
      {item.layers?.map((src, index) => <img key={src} className={`layer-${index + 1}`} src={src} alt={index ? item.alt : ""} />)}
    </div>
  );
}

function Gallery() {
  return (
    <Reveal>
      <section className="gallery" id="gallery">
        <h2>Etc.</h2>
        <div className="gallery-columns desktop-gallery">
          <div className="gallery-column gallery-left">
            {galleryLeft.map((item) => (
              <GalleryTile key={item.className} item={item} />
            ))}
          </div>
          <div className="gallery-column gallery-right">
            {galleryRight.map((item) => (
              <GalleryTile key={item.className} item={item} />
            ))}
          </div>
        </div>
        <div className="mobile-gallery">
          {mobileGallery.map((item) => (
            <GalleryTile key={item.className} item={item} />
          ))}
        </div>
      </section>
    </Reveal>
  );
}

function Footer() {
  return (
    <footer id="contacts">
      <div>
        <span>Написать</span>
        <a href="mailto:kborbbb@gmail.com">kborbbb@gmail.com</a>
      </div>
      <div>
        <span>Резюме</span>
        <a href="#top">CV</a>
      </div>
      <div>
        <span>Tg</span>
        <a href="https://t.me/katherinebortnik" target="_blank" rel="noreferrer">
          @katherinebortnik
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(() => getScreenFromHash());
  const skipNextTopScroll = useRef(true);

  const navigateTo = (nextScreen: Screen) => {
    skipNextTopScroll.current = false;
    setScreen(nextScreen);
    const nextHash = nextScreen === "portfolio" ? "" : `#${nextScreen}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", nextHash || window.location.pathname + window.location.search);
    }
  };

  useEffect(() => {
    const onHashOrPop = () => {
      skipNextTopScroll.current = true;
      setScreen(getScreenFromHash());
    };
    window.addEventListener("hashchange", onHashOrPop);
    window.addEventListener("popstate", onHashOrPop);
    return () => {
      window.removeEventListener("hashchange", onHashOrPop);
      window.removeEventListener("popstate", onHashOrPop);
    };
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const storageKey = `portfolio-scroll:${screen}`;
    const savedY = sessionStorage.getItem(storageKey);

    if (skipNextTopScroll.current && savedY !== null) {
      const targetY = Number(savedY);
      if (!Number.isNaN(targetY)) {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
        });
      }
    } else if (!skipNextTopScroll.current) {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      });
    }

    skipNextTopScroll.current = true;

    const saveScroll = () => {
      sessionStorage.setItem(storageKey, String(window.scrollY));
    };

    window.addEventListener("scroll", saveScroll, { passive: true });
    window.addEventListener("pagehide", saveScroll);

    return () => {
      saveScroll();
      window.removeEventListener("scroll", saveScroll);
      window.removeEventListener("pagehide", saveScroll);
    };
  }, [screen]);

  const showPortfolio = () => navigateTo("portfolio");
  const showFlaneur = () => navigateTo("flaneur");
  const showBoft = () => navigateTo("boft");

  if (screen === "flaneur") {
    return <FlaneurCaseStudyDesktop1920Light onBack={showPortfolio} />;
  }

  if (screen === "boft") {
    return <BoftCaseStudyDesktop1920 onBack={showPortfolio} />;
  }

  return (
    <main id="top">
      <Header />
      <PreviewRail />
      <div className="portfolio">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} onOpenFlaneur={showFlaneur} onOpenBoft={showBoft} />
        ))}
        <Gallery />
      </div>
      <Footer />
    </main>
  );
}
