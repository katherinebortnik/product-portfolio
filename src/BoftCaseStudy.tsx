import "./boft-case.css";

const assetPathPrefix = "/product-portfolio/assets";
const imgVariant1 = `${assetPathPrefix}/f615f2d19116840f.svg`;
const imgImageBoftCharacterSet = `${assetPathPrefix}/b7c010536e282873.png`;
const imgImageBoftKeyVisual = `${assetPathPrefix}/f76741a5a988c41b.png`;
const imgImageUserJourneyDiagram = `${assetPathPrefix}/e528311729fb4d1c.png`;
const imgImageCountdownRing = `${assetPathPrefix}/33aa3191c1ff9419.png`;
const imgImageVirtualCountdownConcept = `${assetPathPrefix}/079147ebdf09fda2.png`;
const imgImageCountdownRingDetail = `${assetPathPrefix}/1b261895e605101b.png`;
const imgImageClockDetail = `${assetPathPrefix}/6d990c90a3f0f3aa.png`;
const imgImageCountdownComplete = `${assetPathPrefix}/7a05674aa50a7429.png`;
const imgImageClockState = `${assetPathPrefix}/0316212d737213f0.png`;
const imgImagePlayState = `${assetPathPrefix}/313f332e178db8c6.png`;
const imgImageBrandingAndKiosk = `${assetPathPrefix}/9cbc82008053b2b0.png`;
const imgImageThankYou = `${assetPathPrefix}/34fdd9b106ac493a.png`;

type Component2Props = {
  className?: string;
  variant?: "1";
  onClick?: () => void;
};

function Component2({ className, variant = "1", onClick }: Component2Props) {
  return (
    <button
      type="button"
      className={className || "Component2"}
      onClick={onClick}
      aria-label="Назад"
      data-variant={variant}
    >
      <img alt="" src={imgVariant1} />
    </button>
  );
}

type BoftCaseStudyDesktop1920Props = {
  onBack: () => void;
};

function Header() {
  return (
    <header className="Header" data-name="Header">
      <nav className="HeaderNavigation" data-name="Header / Navigation">
        <div className="BrandHomeLink" data-name="Brand / Home link">
          <a href="#boft-top" data-name="Link / Katya Bortnik">
            Катя Бортник
          </a>
        </div>
        <div className="HeaderContactLinks" data-name="Header / Contact links">
          <a href="#boft-contacts" data-name="Link / CV">
            CV
          </a>
          <a
            href="https://t.me/katherinebortnik"
            target="_blank"
            rel="noreferrer"
            data-name="Link / Telegram"
          >
            Tg
          </a>
          <a href="mailto:kborbbb@gmail.com">kborbbb@gmail.com</a>
        </div>
      </nav>
    </header>
  );
}

function Detail({ label, children }: { label: string; children: string }) {
  return (
    <div className="Detail">
      <div className="DetailLabel">{label}</div>
      <div className="DetailValue">{children}</div>
    </div>
  );
}

function FooterContacts() {
  return (
    <footer className="FooterContacts" id="boft-contacts" data-name="Footer / Contacts">
      <div className="FooterDividerInset" data-name="Footer / Divider Inset">
        <div className="Divider" />
      </div>
      <div className="FooterContactRow" data-name="Footer / Contact Row">
        <div className="FooterContactEmail">
          <span>Написать</span>
          <a href="mailto:kborbbb@gmail.com">kborbbb@gmail.com</a>
        </div>
        <div className="FooterContactLinksGroup">
          <div className="FooterContactCv">
            <span>Резюме</span>
            <a href="#boft-top">CV</a>
          </div>
          <div className="FooterContactTg">
            <span>Tg</span>
            <a
              href="https://t.me/katherinebortnik"
              target="_blank"
              rel="noreferrer"
              data-name="Link / Telegram"
            >
              @katherinebortnik
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function BoftCaseStudyDesktop1920({ onBack }: BoftCaseStudyDesktop1920Props) {
  return (
    <div
      className="BoftCaseStudyDesktop1920"
      id="boft-top"
      data-name="BOFT / Case study / Desktop 1920"
    >
      <div className="PageContainer" data-name="Page container">
        <Header />

        <main className="CaseStudyContent" data-name="Case study / Content">
          <section className="Hero" data-name="Hero">
            <div className="HeroIntro" data-name="Hero / Intro">
              <Component2 className="IconBack" onClick={onBack} />
              <div className="HeroCopy" data-name="Hero / Copy">
                <a href="https://boft.ru" target="_blank" rel="noreferrer">
                  Boft
                </a>
                <h1>Дизайн интерфейса экрана автомата печати фото BOFT</h1>
                <p>
                  Новый Boft mini общается с пользователем через микроанимации
                  на компактном дисплее: вместо безмолвной печати получается понятный,
                  визуально живой диалог.
                </p>
              </div>
            </div>
            <img
              className="ImageBoftCharacterSet"
              src={imgImageBoftCharacterSet}
              alt=""
              data-name="Image / BOFT character set"
            />
          </section>

          <div className="CaseStudySections" data-name="Case study / Sections">
            <div className="MediaDemoVideo" data-name="Media / Demo video">
              <video
                src="/product-portfolio/assets/Boft-Video1.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  borderRadius: "22px",
                  backgroundColor: "transparent",
                  pointerEvents: "none",
                }}
              />
            </div>

            <section className="SectionIdeaAndProblem" data-name="Section / Idea and problem">
              <div className="Divider" data-name="Divider / Idea and problem" />
              <div className="IdeaAndProblemContent" data-name="Idea and problem / Content">
                <h2>Идея и проблема</h2>
                <div className="IdeaBody">
                  <p>
                    Boft mini создавался как ультракомпактный фотокиоск. Вместо статичной
                    наклейки с QR-кодом мы добавили небольшой дисплей, чтобы с первых
                    секунд выстроить эмоциональный контакт с человеком. Исследование целевой
                    аудитории выделило три ключевых фокуса для разных сегментов,
                    для которых было важно:
                  </p>
                  <h3>Барьер ожидания</h3>
                  <p>
                    Ожидание при печати больших партий — главный источник трения
                    и потери терпения у всех пользователей.
                  </p>
                  <h3>Вау-эффект</h3>
                  <p>
                    Творческая аудитория и те, кто печатает фото в подарок, ценят
                    сам ритуал физической печати и ярко реагируют на визуальные
                    детали.
                  </p>
                  <h3>Приватность и автономность</h3>
                  <p>
                    Печатая личные кадры, люди хотят полной независимости: без участия
                    персонала, лишних вопросов и риска показать свои фото посторонним.
                  </p>
                </div>
              </div>
            </section>

            <section className="ProjectDetails" data-name="Project details">
              <Detail label="Продукт">Интерфейс экрана автомата для печати фото</Detail>
              <Detail label="Роль">Концепт-дизайнер (разработка сценария + моушн-дизайн)</Detail>
              <Detail label="Таймлайн">Сент 2026</Detail>
            </section>

            <div className="Divider" data-name="Divider / Project details" />

            <section className="SectionVisualDesign" data-name="Section / Visual design">
              <div className="DesignOverview" data-name="Design overview">
                <div className="ArtworkHeroCrop" data-name="Artwork / Hero crop">
                  <div className="ArtworkHeroBackground" data-name="Artwork / Hero background">
                    <img
                      src={imgImageBoftKeyVisual}
                      alt="Ключевой визуал BOFT"
                      data-name="Image / BOFT key visual"
                    />
                  </div>
                </div>
                <img
                  className="ImageUserJourneyDiagram"
                  src={imgImageUserJourneyDiagram}
                  alt="Сценарий взаимодействия с фотокиоском"
                  data-name="Image / User journey diagram"
                />
              </div>

              <section className="SectionMotionRationale" data-name="Section / Motion rationale">
                <div className="Divider" data-name="Divider / Motion rationale" />
                <div className="MotionRationaleContent" data-name="Motion rationale / Content">
                  <h2>Зачем здесь моушн</h2>
                  <div className="MotionBody">
                    <p>
                      Пользовательский путь аппаратно ограничен механикой печати:
                      от сканирования QR до выдачи готовых снимков проходит
                      от 1 до 5 минут. Основной фрикшн сосредоточен
                      в фазе печати больших партий.
                    </p>
                    <p>
                      Чтобы повысить интерес у тех, кто печатает сразу много фото
                      и им было проще дождаться финала, не потеряв интерес
                      к результату, мы отказались от стандартоного лоадера:
                      интерфейс экранов непрерывно даёт понятную обратную связь, визуализирует
                      прогресс и удерживает внимание за счёт динамичного моушна.
                    </p>
                  </div>
                </div>
              </section>

              <div className="GalleryIntroRow" data-name="Gallery / Intro row">
                <img
                  src={imgImageCountdownRing}
                  alt="Кольцо обратного отсчёта"
                  data-name="Image / Countdown ring"
                />
                <div className="ImageVirtualCountdownConcept">
                  <img
                    src={imgImageVirtualCountdownConcept}
                    alt="Концепция визуального отсчёта"
                    data-name="Image / Virtual countdown concept"
                  />
                </div>
              </div>

              <div className="GalleryMotionStudies" data-name="Gallery / Motion studies">
                <div className="GalleryTwoColumnRow" data-name="Gallery / Two-column row">
                  <div className="CardCountdownRingCrop" data-name="Card / Countdown ring crop">
                    <img
                      src={imgImageCountdownRingDetail}
                      alt="Деталь кольца обратного отсчёта"
                    />
                  </div>
                  <div className="CardClockCrop" data-name="Card / Clock crop">
                    <img src={imgImageClockDetail} alt="Деталь часов" />
                  </div>
                </div>
                <div className="GalleryThreeColumnRow" data-name="Gallery / Three-column row">
                  <img src={imgImageCountdownComplete} alt="Завершённый отсчёт" />
                  <img src={imgImageClockState} alt="Состояние часов" />
                  <img src={imgImagePlayState} alt="Состояние воспроизведения" />
                </div>
              </div>

              <div className="ImageBrandingAndKiosk" data-name="Image / Branding and kiosk">
                <img src={imgImageBrandingAndKiosk} alt="Брендинг и фотокиоск BOFT" />
              </div>
              <div className="ImageThankYou" data-name="Image / Thank you">
                <img src={imgImageThankYou} alt="Thank you" />
              </div>
            </section>
          </div>
        </main>
      </div>

      <div className="NavigationBackToProjects" data-name="Navigation / Back to projects">
        <Component2 className="IconBack" onClick={onBack} />
        <button type="button" onClick={onBack} data-name="Link / Back to projects">
          К проектам
        </button>
      </div>
      <FooterContacts />
    </div>
  );
}
