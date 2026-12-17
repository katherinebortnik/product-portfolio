import { useEffect, useState } from "react";
import "./flaneur-case.css";

const assetPathPrefix = "/product-portfolio/assets";
const imgVariant1 = `${assetPathPrefix}/f615f2d19116840f.svg`;
const imgHeroBrandIcons = `${assetPathPrefix}/e55c67d9d637fa81.png`;
const imgImageResearchArtifact03 = `${assetPathPrefix}/88a9df1e81a6a57b.png`;
const imgImageResearchArtifact01 = `${assetPathPrefix}/f71a093aa4636c52.png`;
const imgImageResearchArtifact02 = `${assetPathPrefix}/47ed0c35f68fe8e0.png`;
const imgImageRouteBuilderScreens = `${assetPathPrefix}/ea4ffe5e8f25abff.png`;
const imgImageUsabilityIteration01 = `${assetPathPrefix}/22e73d37835843a1.png`;
const imgImageUsabilityIteration02 = `${assetPathPrefix}/b6c088b5292178c6.png`;
const imgImageRouteSelectionScreens = `${assetPathPrefix}/26dabcfe9156b2e1.png`;
const imgImageWalkingCollage01 = `${assetPathPrefix}/0a530199b02f6a54.png`;
const imgImageWalkingScreen01 = `${assetPathPrefix}/ab819ea34ed26210.png`;
const imgImageWalkingScreen02 = `${assetPathPrefix}/01e1221aa2b4ca46.png`;
const imgImageWalkingScreen03 = `${assetPathPrefix}/dfe2ece65e9dd0b5.png`;
const imgImageWalkingScreen04 = `${assetPathPrefix}/6792d672ced25fee.png`;
const imgImageWalkingMobileComposition = `${assetPathPrefix}/flaneur-walking-mobile.png`;
const imgImageBrandTypography = `${assetPathPrefix}/d94076d317010d48.png`;
const imgImageAppShowcase = `${assetPathPrefix}/6e01923bef04f836.png`;
const imgImageAppScreen01 = `${assetPathPrefix}/ceac7e578c7f7fc6.png`;
const imgImageContextualCityShowcase = `${assetPathPrefix}/5f61004261924efa.png`;
const imgImageAppScreenCollection = `${assetPathPrefix}/5265015ed14da4ec.png`;
const imgDecorationFooterMascot = `${assetPathPrefix}/3893e01247a16e16.svg`;

const videoHomeScreen = `${assetPathPrefix}/Flaneur-Home Screen.mp4`;
const videoBrandMotion = `${assetPathPrefix}/flaneur-video2.mp4`;
const videoMascotCard = `${assetPathPrefix}/flaneur-video4.mp4`;
const videoAppWalkthrough = `${assetPathPrefix}/flaneur-video5.mp4`;

const SECTION_NAV_ITEMS = [
  { id: "flaneur-hero", label: "Вступление" },
  { id: "flaneur-idea", label: "Идея и проблема" },
  { id: "flaneur-research", label: "Исследование" },
  { id: "flaneur-home-builder", label: "Главная и конструктор" },
  { id: "flaneur-usability-selection", label: "Тесты и выбор" },
  { id: "flaneur-walking", label: "Прогулка" },
  { id: "flaneur-summary-gallery", label: "Саммари и галерея" },
] as const;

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

type FlaneurCaseStudyDesktop1920LightProps = {
  onBack: () => void;
};

function SectionRailSwitcher({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (id: string) => void;
}) {
  return (
    <nav
      className="SectionRailSwitcher"
      aria-label="Навигация по разделам кейса"
      data-name="Section / Rail Switcher"
    >
      {SECTION_NAV_ITEMS.map((item, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            className={`SectionRailItem ${isActive ? "is-active" : ""}`}
            aria-label={item.label}
            aria-current={isActive ? "true" : undefined}
            onClick={() => onSelect(item.id)}
          />
        );
      })}
    </nav>
  );
}

function HeaderNavigation() {
  return (
    <div className="HeaderNavigation" data-name="Header / Navigation">
      <div className="NavigationContentRow" data-name="Navigation / Content Row">
        <div className="NavigationAuthorSlot" data-name="Navigation / Author Slot">
          <a href="#case-top" data-name="Link / Author">
            Катя Бортник
          </a>
        </div>
        <div className="NavigationContactLinks" data-name="Navigation / Contact Links">
          <a href="#case-contacts" data-name="Link / CV">
            CV
          </a>
          <a href="https://t.me/katherinebortnik" target="_blank" rel="noreferrer" data-name="Link / Telegram">
            Tg
          </a>
          <a href="mailto:kborbbb@gmail.com">kborbbb@gmail.com</a>
        </div>
      </div>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: string }) {
  return (
    <div className="Fact">
      <div className="FactLabel">{label}</div>
      <div>{children}</div>
    </div>
  );
}

function InsightRow({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div className="InsightRow">
      <h3>{heading}</h3>
      <div className="InsightBody">{children}</div>
    </div>
  );
}

function Divider() {
  return <div className="Divider" data-name="Divider" />;
}

function FooterContacts() {
  return (
    <footer className="FooterContacts" id="case-contacts" data-name="Footer / Contacts">
      <div className="FooterDividerInset" data-name="Footer / Divider Inset">
        <Divider />
      </div>
      <div className="FooterContactRow" data-name="Footer / Contact Row">
        <div className="FooterContactEmail">
          <span>Написать</span>
          <a href="mailto:kborbbb@gmail.com">kborbbb@gmail.com</a>
        </div>
        <div className="FooterContactLinksGroup">
          <div>
            <span>Резюме</span>
            <a href="#case-top">CV</a>
          </div>
          <div>
            <span>Tg</span>
            <a href="https://t.me/katherinebortnik" target="_blank" rel="noreferrer">
              @katherinebortnik
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function FlaneurCaseStudyDesktop1920Light({ onBack }: FlaneurCaseStudyDesktop1920LightProps) {
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);

  useEffect(() => {
    const updateActiveSection = () => {
      const anchorOffset = window.innerHeight * 0.45;
      let currentIdx = 0;

      SECTION_NAV_ITEMS.forEach((item, idx) => {
        const el = document.getElementById(item.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorOffset) {
          currentIdx = idx;
        }
      });

      setActiveSectionIndex(currentIdx);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const handleSelectSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="FlaneurCaseStudyDesktop1920Light" id="case-top" data-name="Flaneur / Case Study / Desktop 1920 / Light">
      <SectionRailSwitcher activeIndex={activeSectionIndex} onSelect={handleSelectSection} />

      <div className="PageContentContainer" data-name="Page / Content Container">
        <HeaderNavigation />

        <main className="MainCaseStudy" data-name="Main / Case Study">
          <section className="Hero" id="flaneur-hero" data-name="01 / Hero">
            <div className="HeroIntroColumn" data-name="Hero / Intro Column">
              <Component2 className="IconBack" onClick={onBack} />
              <div className="HeroTextStack" data-name="Hero / Text Stack">
                <span>Case study</span>
                <h1>AI-гид для пеших прогулок по городу</h1>
                <p>Персональные пешеходные маршруты под настроение и контекст, потоковый аудиогид и дневник впечатлений в одном приложении.</p>
              </div>
            </div>
            <img className="HeroBrandIcons" src={imgHeroBrandIcons} alt="" data-name="Hero / Brand Icons" />
          </section>

          <div className="CaseStudySections" data-name="Case Study / Sections">
            <div className="VideoProductOverview" data-name="Video / Product Overview">
              <video
                src={`${assetPathPrefix}/flaneur-video1.mp4`}
                autoPlay
                loop
                muted
                playsInline
              />
            </div>

            <section className="IdeaAndProblem" id="flaneur-idea" data-name="02 / Idea and Problem">
              <Divider />
              <div className="LabelContentRow">
                <h2>Идея и проблема</h2>
                <div>
                  <p>Сервисы для путешествий обычно закрывают утилитарные задачи: забронировать отель, купить билеты или проложить кратчайший путь на карте от точки А до точки Б. Но для спонтанного знакомства с городом этот подход не работает, классические навигаторы заставляют отвлекаться на просмотр карты, а путеводители предлагают типовые списки достопримечательностей с общей информацией.</p>
                  <p>Фланёр подстраивается под ситуацию пользователя: помогает быстро собрать прогулку под доступное время и интересы, даёт живой рассказ на ходу и сохраняет впечатления в дневнике.</p>
                </div>
              </div>
            </section>

            <section className="ProjectFacts" data-name="03 / Project Facts">
              <Fact label="Продукт">Мобильное приложение (iOS) — умный конструктор прогулок, адаптивный аудиогид</Fact>
              <Fact label="Цель">Спроектировать сквозной пользовательский опыт AI-гида с быстрым стартом без ручной настройки фильтров, безопасным сопровождения на маршруте и сохранением воспоминаний.</Fact>
              <Fact label="Роль">Продуктовый дизайнер (исследование, дизайн, разработка)</Fact>
              <Fact label="Таймлайн">Сент 2026 – Ноя 2026</Fact>
            </section>

            <section className="Research" id="flaneur-research" data-name="04 / Research">
              <Divider />
              <div className="ResearchContentStack" data-name="Research / Content Stack">
                <InsightRow heading="Бенчмаркинг и конкуренты">
                  <p>Исследование приложений-конкурентов показало, что для прогулочных аудиогидов и экскурсионных приложений VoiceMap, izi.TRAVEL или Авиасейлс.Впечатления базовая механика похожа: геопозиция, маршрут и рассказы о точках, но контент в них статичный и не подстраивается под настроение или интересы человека на ходу.</p>
                  <p>Чтобы собрать более гибкий и живой опыт, я взяла из навигаторов (например, Яндекс Карт) ориентиры по заметным деталям среды вместо метров, из аудиосервисов (Spotify chater, подкастов и аудиокниг) виджеты и режим прослушивания, из Strava, Corner, Mindtrip — работу с картой, треком и логикой маршрута, из Локета лёгкую сборку впечатлений и визуальных коллажей после прогулки. Также рассматривались сервисы со встроенными агентами, например способ фильтрации основывался на фудтех приложении Natural AI. В итоге сложилась опора на адаптивный ИИ-контекст, ненавязчивое ведение сохранение воспоминаний.</p>
                </InsightRow>
                <InsightRow heading="Глубинное исследование, персоны, CJM">
                  <p>Мы разложили аудиторию на двухмерную шкалу: «Доступное время» (от жёсткого лимита до полной свободы) и «Фокус внимания» (от созерцательного вайба до глубокого погружения в историю). Это позволило выделить 4 полярных архетипа (созерцатель в потоке, любопытный горожанин, прагматик с тайм-лимитом и интеллектуальный турист) и проверить, на каких этапах прогулки их потребности пересекаются.</p>
                </InsightRow>
              </div>
            </section>

            <section className="ResearchArtifacts" data-name="05 / Research Artifacts">
              <img src={imgImageResearchArtifact01} alt="Материалы исследования" data-name="Image / Research Artifact 01" />
              <img src={imgImageResearchArtifact02} alt="Персоны и карта пути" data-name="Image / Research Artifact 02" />
              <img src={imgImageResearchArtifact03} alt="Карта пользовательского пути" data-name="Image / Research Artifact 03" />
            </section>

            <div id="flaneur-home-builder">
              <section className="HomeScreen" data-name="06 / Home Screen">
                <Divider />
                <InsightRow heading="02. Инсайты, гипотезы, решения. Главная">
                  <p><strong>Инсайт 1:</strong> Мы смотрели как польователи планируют и ведут себя в путешествии. Большинство опрошенных (85%) планируют поездки заранее и отталкиваются от точек притяжения (музея, заведения или локации из соцсетей и подборок). На месте эти сохранённые места часто остаются разрозненными заметками: человек знает, куда хочет зайти, но не понимает, что посмотреть вокруг и как связать всё в логичный маршрут.</p>
                  <p>Я не хотела, чтобы наше приложение стало очередной подборкой мест, которая быстро теряется, так что вместо ленты рекомендаций, которую сложно оценить заранее, мы сместили фокус на быстрое погружение в контекст. ИИ работает в фоне без чатов и промптов — считывает ситуацию и сразу собирает персональный маршрут вокруг нужных точек.</p>
                  <p><strong>Итоговое решение:</strong></p>
                  <p>Мы сместили главный акцент экрана на генерацию персонального маршрута:</p>
                  <ul>
                    <li><strong>Контекстный Hero-баннер </strong>Полноэкранный визуальный триггер сразу погружает в атмосферу города. Меняющиеся пресеты подсказывают неочевидные сценарии прогулки и ведут в конструктор, снимая барьер формулировки.</li>
                    <li><strong>Вторичные блоки </strong>Под баннером сохранены блоки истории, рекомендаций и адаптивных авторских маршрутов. Они не спорят с центральным действием, но дают быстрый возврат к ранее найденным местам тем, кто любит планировать заранее.</li>
                  </ul>
                </InsightRow>
                <div className="HomeScreenVideoShowcase" data-name="Home Screen / Video Showcase">
                  <video
                    src={videoHomeScreen}
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-label="Демонстрация главного экрана Фланёра"
                  />
                </div>
              </section>

              <section className="RouteBuilder" data-name="07 / Route Builder">
                <Divider />
                <InsightRow heading="Фильтры">
                  <p><strong>Инсайт 2:</strong> Пользователи приходят за настроением при планировании отдыха, но стандартные сервисы требуют точных координат (адрес, метро), в которых чаще всего человек не разбирается, так как планирует поход заранее перед поездкой (отметили 65%) или находится в новом месте и плохо понимает карту (сложности у 30%).</p>
                  <p><strong>Что рассматривали:</strong></p>
                  <ul>
                    <li><em>Вариант A:</em> пошаговый опросник на 4 экрана.</li>
                  </ul>
                  <p><em>Отказ:</em> растягивает Time to Value, вынуждает заполнять всё, хотя в большинстве сценариев часть параметров не принципиальна.</p>
                  <ul>
                    <li><em>Вариант B:</em> пустой инпут «Куда хотите пойти?».</li>
                  </ul>
                  <p><em>Отказ:</em> нулевая конверсия в спонтанном сценарии из-за чистого листа.</p>
                  <ul>
                    <li><em>Вариант С:</em> свободный чат с ИИ.</li>
                  </ul>
                  <p><em>Отказ:</em> формат диалога часто требует лишних усилий. Хотелось использовать ИИ глубже и точнее: незаметно подтягивая контекст, чтобы человек не тратил силы на промпты.</p>
                  <p><strong>Итоговое решение: Конструктор фразы + быстрые пресеты, дополненные ручным и голосовым вводом.</strong></p>
                  <p>Пользователь видит живое связное предложение вместо утомительных фильтров и меняет нужные параметры сразу через чипы или ввод своей темы. Чем лучше система считывает интересы человека, тем точнее она сразу собирает маршрут в конструкторе.</p>
                  <p>Мы также сознательно сместили фокус с общих рекомендаций и лент на быструю кастомную сборку под запрос. Вместо того чтобы скроллить карточки и выбирать между ними, пользователь сразу получает точный маршрут под свою ситуацию.</p>
                </InsightRow>
                <div className="RouteBuilderImageCrop" data-name="Route Builder / Image Crop">
                  <img src={imgImageRouteBuilderScreens} alt="Экраны конструктора маршрута" data-name="Image / Route Builder Screens" />
                </div>
              </section>
            </div>

            <div id="flaneur-usability-selection">
              <section className="UsabilityTesting" data-name="08 / Usability Testing">
                <Divider />
                <InsightRow heading="Обратная связь">
                  <p>Провели серию first-click (25) и качественных коридорных тестов (5) на интерактивном прототипе (сценарий: «Собрать маршрут на 40 минут в сырую погоду»). Проверяли предсказуемость переходов и выявили проблемы со считыванием состояний:</p>
                  <p><strong>Проблема 1:</strong> Полупрозрачную кнопку в середине баннера 4 из 5 респондентов воспринимали как поле ввода.</p>
                  <p><strong>Решение:</strong> Заменили прозрачную кнопку на контрастную, убрали имитаци набора текста на однозначный CTA Найти маршрут прогулки. Капсула перестала работать как наглядная демонстрация контекстного сценария, но и не выглядела как поле для набора букв.</p>
                  <p><strong>Проблема 2:</strong> Виджет на главной в процессе прогулки плохо считывался. Большинство опрошенных сомневалось в назначении плавающей кнопки-иконки.</p>
                  <p><strong>Решение:</strong> Решили отказаться от быстрого ввода вопросов в пользу прорачности и консистентности паттерна.</p>
                  <p><strong>Проблема 3:</strong> Конструктор фразы был понятен как концепт, но респонденты затруднялись точно сказать, что будет при изменении (были варианты горизонтального и вертикального выпадающего списка и шторки).</p>
                  <p><strong>Решение:</strong> Поменяли детали: текстовые кнопки сменили на иконки в пользу адекватного восприятия текста-конструктора и отказались от шевронов.</p>
                </InsightRow>
                <div className="UsabilityTestingComparisonRow" data-name="Usability Testing / Comparison Row">
                  <img src={imgImageUsabilityIteration01} alt="Первая итерация интерфейса" />
                  <img src={imgImageUsabilityIteration02} alt="Вторая итерация интерфейса" />
                </div>
              </section>

              <section className="RouteSelection" data-name="09 / Route Selection">
                <Divider />
                <InsightRow heading="Выбор маршрута">
                  <p><strong>Инсайт 3:</strong> Для меня было неожиданным, что почти 40% респондентов перед выходом детально изучают карту, чтобы заранее запомнить местность, сориентироваться в контексте и чувствовать себя спокойнее. Им важно проверить время и логику расположения точек, но они не будут просто доверять навигатору, а сами на карте сверятся с каждой локацией.</p>
                  <p><strong>Что рассматривали:</strong></p>
                  <ul>
                    <li><em>Вариант A:</em> Карточки с картой в формате горизонтального свайпа.</li>
                  </ul>
                  <p><em>Отказ:</em> Пользователю нужно более вдумчивое представление маршрута: сначала важны описание и атмосфера, и только затем пространственное расположение трека.</p>
                  <ul>
                    <li><em>Вариант В:</em> Многовкладочная шторка по аналогии с локациями Apple Maps, MindTrip.</li>
                  </ul>
                  <p><em>Отказ:</em> в отличие от локаций, для маршрута разделение информации по табам разрушает ощущение единого непрерывного потока прогулки и усложняет навигацию.</p>
                  <p><strong>Итоговое решение</strong></p>
                  <p>Единая двухкомпонентная система: статичный визуальный слой карты (для оценки масштаба и особенностей пути) в связке с структурированной шторкой-оглавлением. Карточки локаций по стуктуре немного напоминают аудиотреки. Внутри каждой раскрыт тайминг, POI и есть возможность отредактировать состав в один тап перед стартом.</p>
                </InsightRow>
                <div className="RouteSelectionImageCrop" data-name="Route Selection / Image Crop">
                  <img src={imgImageRouteSelectionScreens} alt="Экраны выбора маршрута" />
                </div>
              </section>
            </div>

            <section className="WalkingExperience" id="flaneur-walking" data-name="10 / Walking Experience">
              <Divider />
              <InsightRow heading="Процесс прогулки">
                <p><strong>Инсайт 4:</strong> Около 2/3 респондентов отметили, что во время экскурсий у них возникают спонтанные вопросы к деталям, которые неловко или некогда задать вслух. Если не получить ответ сразу, интерес мгновенно угасает, а самостоятельный поиск в браузере сбивает. При этом я думала, что людей радражает постоянно раблокировывать телефон, сверяться с картой или смотреть на текст, но подтвердилось обратное: ~70% пользователей на прогулке всё равно держат смартфон наготове (для фото или сверки пути). Барьер перехода между физической средой и экраном оказался не таким уж большим, что позволило отказаться от формата только аудио и опереться на визуальный слой.</p>
                <p><strong>Решение:</strong> Мы разделили интерфейс на два функциональных слоя с чётким разделением внимания:</p>
                <ol>
                  <li><strong>Нижний слой: фоновое ориентирование (Карта). </strong>Отображает маршрут, подсказку манёвра и текущий POI.</li>
                  <li><strong>Верхний слой: смысловой контекст и диалог с ИИ (Шторка). </strong>Интерактивный конспект текущей точки. Здесь тезисно подсвечены ключевые артефакты (“Химеры на эркере“, «Готический дворик») со ссылками на факты.</li>
                  <li><strong>Быстрые контекстные ветки: </strong>Прямо под рассказом появляются чипы вероятных вопросов к ИИ. Пользователь может в один тап развернуть микро-ответ текстом или голосом через строку ввода, не перебивая основной аудиогид и не уходя в сторонний поисковик.</li>
                </ol>
              </InsightRow>
              <div className="WalkingExperienceShowcaseStack" data-name="Walking Experience / Showcase Stack">
                <div className="WalkingExperienceCollageCrop" data-name="Walking Experience / Collage Crop">
                  <img className="WalkingCollageSingle" src={imgImageWalkingCollage01} alt="Коллаж процесса прогулки" />
                </div>

                <div className="WalkingExperienceScreenComparison" data-name="Walking Experience / Screen Comparison">
                  <div className="WalkingDesktopAndTabletScreens" aria-label="Экраны процесса прогулки">
                    <img className="WalkingScreen2" src={imgImageWalkingScreen02} alt="" />
                    <img className="WalkingScreen3" src={imgImageWalkingScreen03} alt="" />
                    <img className="WalkingScreen4" src={imgImageWalkingScreen04} alt="" />
                    <img className="WalkingScreen1" src={imgImageWalkingScreen01} alt="" />
                  </div>
                  <img
                    className="WalkingMobileComposition"
                    src={imgImageWalkingMobileComposition}
                    alt="Композиция экранов прогулки для мобильной версии"
                  />
                </div>
              </div>
            </section>

            <div id="flaneur-summary-gallery">
              <section className="Summary" data-name="11 / Summary">
                <Divider />
                <InsightRow heading="03. Саммари">
                  <p>В рамках концепта собран и проверен ключевой цикл прогулки от контекстного подбора и настройки маршрута до ведения по треку и итераций по итогам тестов; проект перешёл в разработку кодом.</p>
                  <p>Дальше продукт развивается вокруг пост-опыта и глубины персонализации: саммари и коллажи из кадров и трека, история и профиль, онбординг под интересы и город, а также настройка голоса рассказчика и тёмная тема.</p>
                </InsightRow>
              </section>

              <section className="VisualGallery" data-name="12 / Visual Gallery">
                <div className="GalleryBrandAndAppRow" data-name="Gallery / Brand and App Row">
                  <img src={imgImageBrandTypography} alt="Айдентика Фланёра" />
                  <div className="ImageAppShowcase">
                    <img src={imgImageAppShowcase} alt="Интерфейс приложения" />
                  </div>
                </div>

                <div className="GalleryLifestyleRow" data-name="Gallery / Lifestyle Row">
                  <div className="GalleryAppScreenPair">
                    <div><img src={imgImageAppScreen01} alt="" /></div>
                    <div><img src={imgImageAppScreen01} alt="Экраны приложения" /></div>
                  </div>
                  <div className="GalleryMotionAndMascotRow" data-name="Gallery / Motion and Mascot Row">
                    <div className="VideoBrandMotion" data-name="Video / Brand Motion">
                      <video
                        src={videoBrandMotion}
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    </div>
                    <div className="GalleryMascotCard" data-name="Gallery / Mascot Card">
                      <video
                        src={videoMascotCard}
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    </div>
                  </div>
                </div>

                <img className="ImageContextualCityShowcase" src={imgImageContextualCityShowcase} alt="Приложение в контексте города" />

                <div className="GalleryFinalShowcaseRow" data-name="Gallery / Final Showcase Row">
                  <img src={imgImageAppScreenCollection} alt="Коллекция экранов приложения" />
                  <div className="VideoAppWalkthrough" data-name="Video / App Walkthrough">
                    <video
                      src={videoAppWalkthrough}
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  </div>
                </div>
              </section>
            </div>
          </div>
        </main>

        <section className="ClosingStatement" data-name="13 / Closing Statement">
          <h2>Свободная прогулка с нужным контекстом</h2>
        </section>
      </div>

      <div className="NavigationBackToProjects" data-name="Navigation / Back to Projects">
        <Component2 className="IconBack" onClick={onBack} />
        <button type="button" onClick={onBack} data-name="Link / All Projects">
          К проектам
        </button>
      </div>
      <FooterContacts />
      <img className="DecorationFooterMascot" src={imgDecorationFooterMascot} alt="" data-name="Decoration / Footer Mascot" />
    </div>
  );
}
