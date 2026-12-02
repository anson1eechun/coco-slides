import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
import altar from './assets/altar.jpg';
import catrina from './assets/catrina.png';
import conquest from './assets/conquest.png';
import cornerTl from './assets/corner-tl.png';
import cornerTr from './assets/corner-tr.png';
import coverFrame from './assets/cover-frame.jpg';
import dance from './assets/dance.jpg';
import landOfTheDead from './assets/land-of-the-dead.jpg';
import marigold from './assets/marigold.jpg';
import movieOfrenda from './assets/movie-ofrenda.jpg';
import papelPicado from './assets/papel-picado.jpg';
import poster from './assets/poster.jpg';
import pyramidSun from './assets/pyramid-sun.jpg';
import pyramidWide from './assets/pyramid-wide.jpg';
import skeletons from './assets/skeletons.png';
import stillLullaby from './assets/still-lullaby.jpg';
import stillReunion from './assets/still-reunion.jpg';
import stillStage from './assets/still-stage.jpg';

export const design: DesignSystem = {
  palette: { bg: '#130418', text: '#FBEDD2', accent: '#F7941D' },
  fonts: {
    display: '"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", sans-serif',
    body: '"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", sans-serif',
  },
  typeScale: { hero: 128, body: 36 },
  radius: 20,
};

// Extra palette outside the DesignSystem shape.
const plum = '#2C053F';
const pink = '#EE4B7B';
const muted = '#BBA6CB';
const card = '#22102B';
const line = '#45284F';

const YT_DELACRUZ = 'https://www.youtube.com/watch?v=YexJzu9aSZ0';
const YT_LULLABY = 'https://www.youtube.com/watch?v=KP_XkN2v7OM';
const YT_REUNION = 'https://www.youtube.com/watch?v=A0azOIk0Kvg';

const SEC1 = '一、影片介紹與報告方向';
const SEC2 = '二、劇情綱要與人物關係';
const SEC3 = '三、亡靈節與紀念逝者的文化';
const SEC4 = '四、死亡、記憶與家族傳承';
const SEC5 = '五、家庭傳統與個人夢想';
const SEC6 = '六、文化比較';
const SEC7 = '七、音樂與視覺的創意';
const SEC8 = '八、結論';

const fill = {
  width: '100%',
  height: '100%',
  fontFamily: 'var(--osd-font-body)',
} as const;

/* ---------- shared chrome ---------- */

const Footer = ({ section }: { section?: string }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <>
      {section && (
        null
      )}
    </>
  );
};

const Corners = () => (
  <>
    <img
      src={cornerTl}
      alt=""
      style={{ position: 'absolute', left: 0, top: 0, width: 360, height: 351 }}
    />
    <img
      src={cornerTr}
      alt=""
      style={{ position: 'absolute', right: 0, top: 0, width: 345, height: 348 }}
    />
  </>
);

const Title = ({ children }: { children: string }) => (
  <h2
    style={{
      position: 'absolute',
      top: 60,
      left: 380,
      right: 380,
      margin: 0,
      textAlign: 'center',
      fontFamily: 'var(--osd-font-display)',
      fontSize: 64,
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: '0.12em',
      color: 'var(--osd-text)',
    }}
  >
    {children}
  </h2>
);

const Subtitle = ({ children }: { children: string }) => (
  <p
    style={{
      position: 'absolute',
      top: 158,
      left: 380,
      right: 380,
      margin: 0,
      textAlign: 'center',
      fontSize: 34,
      lineHeight: 1.4,
      color: 'var(--osd-accent)',
      letterSpacing: '0.04em',
    }}
  >
    {children}
  </p>
);

const Frame = ({
  section,
  bg = 'var(--osd-bg)',
  children,
}: {
  section?: string;
  bg?: string;
  children: React.ReactNode;
}) => (
  <div
    style={{
      ...fill,
      position: 'relative',
      background: bg,
      color: 'var(--osd-text)',
    }}
  >
    <Corners />
    {children}
    <Footer section={section} />
  </div>
);

/** Absolutely positioned card holding a short paragraph of analysis. */
const TextCard = ({
  label,
  children,
  style,
}: {
  label?: string;
  children: React.ReactNode;
  style: React.CSSProperties;
}) => (
  <div
    style={{
      position: 'absolute',
      boxSizing: 'border-box',
      padding: '28px 40px',
      background: card,
      border: `2px solid ${line}`,
      borderRadius: 'var(--osd-radius)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      ...style,
    }}
  >
    {label && (
      <div
        style={{
          fontSize: 32,
          fontWeight: 600,
          color: 'var(--osd-accent)',
          letterSpacing: '0.06em',
          marginBottom: 12,
        }}
      >
        {label}
      </div>
    )}
    <div style={{ fontSize: 30, lineHeight: 1.6 }}>{children}</div>
  </div>
);

/* ---------- 01 cover ---------- */

const Cover: Page = () => (
  <div style={{ ...fill, position: 'relative', background: plum, color: 'var(--osd-text)' }}>
    <img
      src={coverFrame}
      alt=""
      style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', objectFit: 'cover' }}
    />
    <div
      style={{
        position: 'absolute',
        left: 360,
        right: 360,
        top: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ alignSelf: 'stretch', fontSize: 60, fontWeight: 600, letterSpacing: '0.1em' }}>日劇中的創意與文化內涵賞析</div>
      <h1
        style={{
          alignSelf: 'stretch',
          fontFamily: 'var(--osd-font-display)',
          fontSize: 'var(--osd-size-hero)',
          fontWeight: 800,
          lineHeight: 1.2,
          color: 'var(--osd-accent)',
          margin: '24px 0 56px',
          letterSpacing: '0.06em',
        }}
      >
        《可可夜總會》
      </h1>
      <div style={{ alignSelf: 'stretch', fontSize: 32, lineHeight: 1.6, letterSpacing: '0.06em' }}>
        蕭博謙、黃紹軒、陳柏穎、鄭湘宜、邱語庭、
      </div>
      <div style={{ alignSelf: 'stretch', fontSize: 32, lineHeight: 1.6, letterSpacing: '0.06em' }}>
        李鈞盛、石旻佳、劉晉丞
      </div>
    </div>
  </div>
);

/* ---------- 02 table of contents ---------- */

const TocItem = ({ n, label }: { n: string; label: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 28, height: 104 }}>
    <div
      style={{
        width: 84,
        height: 84,
        borderRadius: 42,
        border: '3px solid var(--osd-accent)',
        color: 'var(--osd-accent)',
        fontSize: 40,
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {n}
    </div>
    <div style={{ flex: 1, fontSize: 42, letterSpacing: '0.06em' }}>{label}</div>
  </div>
);

const Toc: Page = () => (
  <Frame bg={plum}>
    <Title>目錄</Title>
    <div
      style={{
        position: 'absolute',
        top: 270,
        left: 300,
        right: 220,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridAutoFlow: 'column',
        gridTemplateRows: 'repeat(4, 104px)',
        rowGap: 44,
        columnGap: 80,
      }}
    >
      <TocItem n="一" label="影片介紹與報告方向" />
      <TocItem n="二" label="劇情綱要與人物關係" />
      <TocItem n="三" label="亡靈節與紀念逝者的文化" />
      <TocItem n="四" label="死亡、記憶與家族傳承" />
      <TocItem n="五" label="家庭傳統與個人夢想" />
      <TocItem n="六" label="文化比較" />
      <TocItem n="七" label="音樂與視覺的創意" />
      <TocItem n="八" label="結論" />
    </div>
  </Frame>
);

/* ---------- 03 film intro ---------- */

const Fact = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', gap: 20, fontSize: 34, lineHeight: 1.55 }}>
    <div style={{ color: 'var(--osd-accent)', fontWeight: 600, flexShrink: 0, width: 160 }}>{label}</div>
    <div style={{ flex: 1 }}>{children}</div>
  </div>
);

const FilmIntro: Page = () => (
  <Frame section={SEC1}>
    <Title>影片介紹</Title>
    <img
      src={poster}
      alt="《可可夜總會》電影海報"
      style={{
        position: 'absolute',
        left: 240,
        top: 250,
        width: 460,
        height: 668,
        objectFit: 'cover',
        borderRadius: 12,
        border: '6px solid var(--osd-text)',
        boxSizing: 'border-box',
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: 790,
        right: 180,
        top: 260,
        display: 'flex',
        flexDirection: 'column',
        gap: 26,
      }}
    >
      <Fact label="上映年份">2017 年</Fact>
      <Fact label="導演">李·昂克里奇（Lee Unkrich）</Fact>
      <Fact label="文化靈感">墨西哥傳統節慶「亡靈節」（Día de los Muertos）</Fact>
      <Fact label="重要榮譽">
        第 90 屆奧斯卡金像獎「最佳動畫長片」、「最佳原創歌曲《Remember Me》」
      </Fact>
      <div
        style={{
          marginTop: 12,
          padding: '24px 32px',
          background: card,
          borderLeft: '8px solid var(--osd-accent)',
          borderRadius: 12,
          fontSize: 34,
          lineHeight: 1.55,
        }}
      >
        <div style={{ color: 'var(--osd-accent)', fontWeight: 600 }}>選題動機</div>
        <div>1.「個人夢想」VS「家族期待與傳統」</div>
        <div>2. 抽象情感的「具象化」</div>
      </div>
    </div>
  </Frame>
);

/* ---------- 04 report directions ---------- */

const Direction = ({ label, q1, q2 }: { label: string; q1: string; q2: string }) => (
  <div
    style={{
      display: 'flex',
      gap: 48,
      paddingBottom: 30,
      borderBottom: `2px solid ${line}`,
    }}
  >
    <div
      style={{
        width: 200,
        flexShrink: 0,
        fontSize: 38,
        fontWeight: 600,
        color: 'var(--osd-accent)',
        lineHeight: 1.5,
        letterSpacing: '0.06em',
      }}
    >
      {label}
    </div>
    <div style={{ flex: 1, fontSize: 34, lineHeight: 1.6 }}>
      <div>{q1}</div>
      <div>{q2}</div>
    </div>
  </div>
);

const Directions: Page = () => (
  <Frame section={SEC1}>
    <Title>報告方向</Title>
    <div
      style={{
        position: 'absolute',
        left: 260,
        right: 220,
        top: 250,
        display: 'flex',
        flexDirection: 'column',
        gap: 30,
      }}
    >
      <Direction
        label="文化背景"
        q1="亡靈節習俗如何轉化為電影設定？"
        q2="祭祀儀式如何連結生者與家族歷史？"
      />
      <Direction
        label="記憶傳承"
        q1="照片、歌曲與口傳如何保留記憶？"
        q2="世代記憶落差又帶來什麼影響？"
      />
      <Direction
        label="家庭關係"
        q1="家族禁令是怎麼產生的？"
        q2="誤解如何映照到現實生活的升學、職涯選擇與親子溝通？"
      />
      <Direction
        label="視聽創意"
        q1="同一首歌的不同演繹與色彩設計，"
        q2="如何將思念轉化為情感力量？"
      />
    </div>
  </Frame>
);

/* ---------- 05 plot ---------- */

const Beat = ({ mark, children }: { mark: string; children: string }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 36 }}>
    <div
      style={{
        width: 76,
        height: 76,
        borderRadius: 38,
        background: 'var(--osd-accent)',
        color: 'var(--osd-bg)',
        fontSize: 40,
        fontWeight: 700,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {mark}
    </div>
    <div style={{ flex: 1, fontSize: 34, lineHeight: 1.6, paddingTop: 8 }}>{children}</div>
  </div>
);

const Plot: Page = () => (
  <Frame section={SEC2}>
    <Title>劇情綱要</Title>
    <div
      style={{
        position: 'absolute',
        left: 240,
        right: 220,
        top: 250,
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
      }}
    >
      <Beat mark="起">
        米高家禁止音樂，因為曾曾祖父當年為了音樂離家、從此沒有音訊；米高卻偷偷練吉他，崇拜歌神德拉古斯。
      </Beat>
      <Beat mark="承">
        吉他被奶奶摔壞後，米高闖進歌神的陵墓、撥動吉他，意外進入亡靈世界；他必須在日出前得到家人的萬壽菊花瓣祝福才能回去。
      </Beat>
      <Beat mark="轉">
        米高發現〈勿忘我〉真正的作者是海特，德拉古斯為了竊取作品，殺害了想回家見女兒的海特；海特才是米高的曾曾祖父。
      </Beat>
      <Beat mark="合">
        米高回到人間，為可可唱起〈勿忘我〉喚回她的記憶，海特的照片重回祭壇；一年後家規解除，全家一起過亡靈節。
      </Beat>
    </div>
  </Frame>
);

/* ---------- 06 characters ---------- */

const Person = ({
  name,
  role,
  role2,
  x,
  y,
  w = 340,
  h = 116,
  tone = 'var(--osd-accent)',
}: {
  name: string;
  role: string;
  role2?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  tone?: string;
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      background: card,
      border: `3px solid ${tone}`,
      borderRadius: 'var(--osd-radius)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
    }}
  >
    <div
      style={{
        alignSelf: 'stretch',
        textAlign: 'center',
        fontSize: 40,
        fontWeight: 700,
        color: tone,
        letterSpacing: '0.08em',
      }}
    >
      {name}
    </div>
    <div style={{ alignSelf: 'stretch', textAlign: 'center', fontSize: 24, color: muted }}>{role}</div>
    {role2 && (
      <div style={{ alignSelf: 'stretch', textAlign: 'center', fontSize: 24, color: muted }}>{role2}</div>
    )}
  </div>
);

const Bar = ({ x, y, w, h, color = muted }: { x: number; y: number; w: number; h: number; color?: string }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, background: color }} />
);

const EdgeLabel = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 120, fontSize: 24, color: muted }}>{children}</div>
);

const Characters: Page = () => (
  <Frame section={SEC2}>
    <Title>人物關係</Title>
    {/* couple */}
    <Bar x={660} y={326} w={240} h={4} />
    <div
      style={{
        position: 'absolute',
        left: 720,
        top: 280,
        width: 120,
        textAlign: 'center',
        fontSize: 24,
        color: muted,
      }}
    >
      夫妻
    </div>
    {/* generations */}
    <Bar x={778} y={328} w={4} h={132} />
    <EdgeLabel x={800} y={378}>女兒</EdgeLabel>
    <Bar x={778} y={576} w={4} h={64} />
    <EdgeLabel x={800} y={590}>女兒</EdgeLabel>
    <Bar x={778} y={756} w={4} h={64} />
    <EdgeLabel x={800} y={770}>孫子</EdgeLabel>
    {/* rival */}
    <Bar x={1068} y={386} w={4} h={151} color={pink} />
    <Bar x={1068} y={533} w={132} h={4} color={pink} />

    <Person name="伊美黛" role="曾曾祖母・立下音樂禁令" x={320} y={270} />
    <Person name="海特" role="曾曾祖父・〈勿忘我〉作者" x={900} y={270} />
    <Person name="可可" role="曾祖母・患有失智症" x={610} y={460} />
    <Person name="奶奶（愛蓮娜）" role="嚴格執行音樂禁令" x={610} y={640} />
    <Person name="米高" role="12 歲・熱愛音樂、崇拜歌神" x={610} y={820} />
    <Person
      name="德拉古斯"
      role="歌神・海特的昔日搭檔"
      role2="為竊取作品殺害海特"
      x={1200}
      y={460}
      w={400}
      h={150}
      tone={pink}
    />
  </Frame>
);

/* ---------- 06 history timeline ---------- */

const Era = ({ label, caption, x }: { label: string; caption: string; x: number }) => (
  <>
    <div
      style={{
        position: 'absolute',
        left: x - 370,
        width: 740,
        top: 672,
        textAlign: 'center',
        fontSize: 60,
        fontWeight: 800,
        color: 'var(--osd-accent)',
        letterSpacing: '0.02em',
      }}
    >
      {label}
    </div>
    <div
      style={{
        position: 'absolute',
        left: x - 370,
        width: 740,
        top: 760,
        textAlign: 'center',
        fontSize: 32,
        color: 'var(--osd-text)',
        letterSpacing: '0.04em',
      }}
    >
      {caption}
    </div>
    <div
      style={{
        position: 'absolute',
        left: x - 18,
        top: 852,
        width: 36,
        height: 36,
        borderRadius: 18,
        background: 'var(--osd-accent)',
      }}
    />
  </>
);

const History: Page = () => (
  <Frame section={SEC3}>
    <Title>亡靈節的歷史</Title>
    <img
      src={pyramidWide}
      alt="特奧蒂瓦坎金字塔"
      style={{
        position: 'absolute',
        left: 200,
        top: 240,
        width: 740,
        height: 400,
        objectFit: 'cover',
        borderRadius: 'var(--osd-radius)',
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: 980,
        top: 240,
        width: 740,
        height: 400,
        borderRadius: 'var(--osd-radius)',
        background: card,
      }}
    />
    <img
      src={conquest}
      alt="16 世紀西班牙殖民時期畫作"
      style={{ position: 'absolute', left: 1112, top: 255, width: 475, height: 370 }}
    />
    <div
      style={{
        position: 'absolute',
        left: 200,
        top: 868,
        width: 1490,
        height: 4,
        background: muted,
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: 1684,
        top: 846,
        fontSize: 40,
        lineHeight: 1.2,
        color: muted,
      }}
    >
      ▶
    </div>
    <Era label="3000 years ago" caption="阿茲特克、瑪雅等原住民祭祀亡靈" x={570} />
    <Era label="16th century" caption="西班牙天主教傳入，兩種文化融合" x={1350} />
  </Frame>
);

/* ---------- 07 pyramid of the sun ---------- */

const Pyramid: Page = () => (
  <div style={{ ...fill, position: 'relative', background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <img
      src={pyramidSun}
      alt="太陽金字塔"
      style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', objectFit: 'cover' }}
    />
    <div
      style={{
        position: 'absolute',
        right: 120,
        top: 100,
        width: 1040,
        boxSizing: 'border-box',
        padding: '36px 48px',
        background: 'rgba(19, 4, 24, 0.82)',
        borderRadius: 'var(--osd-radius)',
        borderLeft: '8px solid var(--osd-accent)',
      }}
    >
      <div style={{ fontSize: 30, color: 'var(--osd-accent)', letterSpacing: '0.1em', marginBottom: 12 }}>
        亡靈節的核心精神
      </div>
      <div style={{ fontSize: 60, fontWeight: 700, letterSpacing: '0.06em' }}>死亡只是生命的延續</div>
      <div style={{ marginTop: 16, fontSize: 38, letterSpacing: '0.04em' }}>
        只要還被記得，人就不會真正的死去
      </div>
      <div style={{ marginTop: 20, fontSize: 28, color: muted, letterSpacing: '0.04em' }}>
        早在距今約 3000 年前就有的祭祀文化
      </div>
    </div>
    <img
      src={catrina}
      alt=""
      style={{ position: 'absolute', left: 0, bottom: 0, width: 420, height: 535 }}
    />
    <img
      src={skeletons}
      alt=""
      style={{ position: 'absolute', right: 80, bottom: 0, width: 460, height: 469 }}
    />
  </div>
);

/* ---------- 08 customs ---------- */

const Custom = ({
  img,
  name,
  desc,
}: {
  img: string;
  name: string;
  desc: string;
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', width: 380 }}>
    <img
      src={img}
      alt={name}
      style={{ width: 380, height: 300, objectFit: 'cover', borderRadius: 'var(--osd-radius)' }}
    />
    <div
      style={{
        marginTop: 28,
        fontSize: 44,
        fontWeight: 600,
        color: 'var(--osd-accent)',
        letterSpacing: '0.1em',
      }}
    >
      {name}
    </div>
    <div style={{ marginTop: 16, fontSize: 30, lineHeight: 1.6 }}>{desc}</div>
  </div>
);

const Customs: Page = () => (
  <Frame section={SEC3}>
    <Title>亡靈節的習俗</Title>
    <Subtitle>11/1–11/2，和許久不見的家人團聚</Subtitle>
    <div
      style={{
        position: 'absolute',
        left: 140,
        right: 140,
        top: 250,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <Custom
        img={marigold}
        name="萬壽菊"
        desc="像指引回家方向的信標，強烈的香味能讓逝者想起過去的回憶。"
      />
      <Custom
        img={papelPicado}
        name="剪紙"
        desc="繽紛的紙帶和剪紙讓「死亡」不那麼沉重，小孩也能放開來享受節日。"
      />
      <Custom
        img={altar}
        name="祭壇"
        desc="擺上逝者的照片和喜歡的東西，讓他們知道我們還記得，有點像台灣拜拜。"
      />
      <Custom
        img={dance}
        name="舞蹈"
        desc="生者和逝者一起唱歌、跳舞、喝酒，用狂歡來紀念離開的人。"
      />
    </div>
  </Frame>
);

/* ---------- 09 movie vs reality ---------- */

const VsRow = ({ tag, tone, children }: { tag: string; tone: string; children: string }) => (
  <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginTop: 18 }}>
    <div
      style={{
        flexShrink: 0,
        width: 96,
        textAlign: 'center',
        padding: '2px 0',
        borderRadius: 24,
        border: `2px solid ${tone}`,
        color: tone,
        fontSize: 26,
        fontWeight: 600,
        letterSpacing: '0.1em',
      }}
    >
      {tag}
    </div>
    <div style={{ flex: 1, fontSize: 30, lineHeight: 1.55 }}>{children}</div>
  </div>
);

const VersusCard = ({
  topic,
  movie,
  real,
  style,
}: {
  topic: string;
  movie: string;
  real: string;
  style: React.CSSProperties;
}) => (
  <div
    style={{
      position: 'absolute',
      boxSizing: 'border-box',
      padding: '30px 40px',
      background: card,
      border: `2px solid ${line}`,
      borderRadius: 'var(--osd-radius)',
      ...style,
    }}
  >
    <div style={{ fontSize: 38, fontWeight: 700, color: 'var(--osd-accent)', letterSpacing: '0.06em' }}>
      {topic}
    </div>
    <VsRow tag="電影" tone={muted}>
      {movie}
    </VsRow>
    <VsRow tag="現實" tone="var(--osd-accent)">
      {real}
    </VsRow>
  </div>
);

/** One-line takeaway in an accent-bordered box spanning the content width. */
const Callout = ({ top, children, size = 38 }: { top: number; children: string; size?: number }) => (
  <div
    style={{
      position: 'absolute',
      left: 200,
      right: 200,
      top,
      height: 140,
      boxSizing: 'border-box',
      padding: '0 48px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: card,
      borderRadius: 'var(--osd-radius)',
      border: '3px solid var(--osd-accent)',
    }}
  >
    <div
      style={{
        flex: 1,
        textAlign: 'center',
        fontSize: size,
        fontWeight: 600,
        lineHeight: 1.5,
        letterSpacing: '0.04em',
      }}
    >
      {children}
    </div>
  </div>
);

const MovieSubtitle = () => (
  <p
    style={{
      position: 'absolute',
      top: 158,
      left: 380,
      right: 380,
      margin: 0,
      textAlign: 'center',
      fontSize: 34,
      color: muted,
      letterSpacing: '0.04em',
    }}
  >
    Differences between movie and reality
  </p>
);

const MovieReality: Page = () => (
  <Frame section={SEC3}>
    <Title>電影與現實的差異</Title>
    <MovieSubtitle />
    <img
      src={movieOfrenda}
      alt="電影中米高家的祭壇與照片"
      style={{
        position: 'absolute',
        left: 200,
        top: 240,
        width: 740,
        height: 330,
        objectFit: 'cover',
        borderRadius: 'var(--osd-radius)',
      }}
    />
    <img
      src={altar}
      alt="亡靈節墓園裡的祭壇與燭光"
      style={{
        position: 'absolute',
        left: 980,
        top: 240,
        width: 740,
        height: 330,
        objectFit: 'cover',
        borderRadius: 'var(--osd-radius)',
      }}
    />
    <VersusCard
      topic="照片與過橋"
      movie="祭壇上沒有海特的照片，他就過不了萬壽菊花瓣橋。"
      real="有沒有照片，逝者都能回家；照片是讓他們知道我們還記得他們。"
      style={{ left: 200, top: 600, width: 740, height: 350 }}
    />
    <VersusCard
      topic="墓園的氛圍"
      movie="米高走進德拉古斯的墓園時，氣氛安靜又莊嚴。"
      real="亡靈節的墓園被裝飾得繽紛漂亮，是當天最熱鬧、溫馨的地方。"
      style={{ left: 980, top: 600, width: 740, height: 350 }}
    />
  </Frame>
);

const MovieReality2: Page = () => (
  <Frame section={SEC3}>
    <Title>電影與現實的差異</Title>
    <MovieSubtitle />
    <VersusCard
      topic="靈獸與丹丹"
      movie="五彩繽紛的靈獸是亡靈的嚮導，造型來自墨西哥民間木雕 Alebrijes。"
      real="阿茲特克人心中真正的引路者是墨西哥無毛犬。傳說死神 Xolotl 用「生命之骨」創造了牠，人死後由牠帶靈魂渡過冥河。"
      style={{ left: 200, top: 250, width: 740, height: 420 }}
    />
    <VersusCard
      topic="骷髏妝"
      movie="米高畫上骷髏妝，避免在亡靈世界被認出是活人、引起恐慌。"
      real="亡靈節也會畫骷髏妝，讓逝去的親人自然融入大家，不因死亡而感到疏離。"
      style={{ left: 980, top: 250, width: 740, height: 420 }}
    />
    <Callout top={730}>電影把習俗變成清楚的規則，一看就懂；真實的亡靈節更寬容、也更熱鬧</Callout>
  </Frame>
);

/* ---------- 10 how memory is kept ---------- */

const MemoryCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div
    style={{
      width: 470,
      height: 440,
      boxSizing: 'border-box',
      padding: '48px 44px',
      background: card,
      borderRadius: 'var(--osd-radius)',
      borderTop: '8px solid var(--osd-accent)',
    }}
  >
    <div
      style={{
        fontSize: 48,
        fontWeight: 600,
        color: 'var(--osd-accent)',
        letterSpacing: '0.1em',
        marginBottom: 36,
      }}
    >
      {title}
    </div>
    <ul style={{ margin: 0, paddingLeft: 40, fontSize: 34, lineHeight: 1.6, listStyleType: 'disc' }}>{children}</ul>
  </div>
);

const MemoryKeep: Page = () => (
  <Frame section={SEC4}>
    <Title>記憶與家族傳承</Title>
    <Subtitle>照片、歌曲與口傳如何保留記憶？</Subtitle>
    <div
      style={{
        position: 'absolute',
        left: 200,
        right: 200,
        top: 300,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <MemoryCard title="照片">
        <li>存在過的證明</li>
        <li>靈魂回家的媒介</li>
      </MemoryCard>
      <MemoryCard title="歌曲">
        <li>表演藝術</li>
        <li>情感的延續</li>
        <li>喚起記憶的鑰匙</li>
      </MemoryCard>
      <MemoryCard title="口傳故事">
        <li>主觀記憶的呈現</li>
        <li>照片結合故事，使後代更具象化的認識祖先</li>
      </MemoryCard>
    </div>
  </Frame>
);

/* ---------- 11 memory and the next generation ---------- */

const FlowCard = ({ step, title, body }: { step: string; title: string; body: string }) => (
  <div
    style={{
      width: 450,
      height: 520,
      boxSizing: 'border-box',
      padding: '44px 40px',
      background: card,
      borderRadius: 'var(--osd-radius)',
      border: `2px solid ${line}`,
    }}
  >
    <div style={{ fontSize: 28, color: muted, letterSpacing: '0.14em' }}>{step}</div>
    <div
      style={{
        marginTop: 12,
        fontSize: 44,
        fontWeight: 600,
        color: 'var(--osd-accent)',
        letterSpacing: '0.08em',
      }}
    >
      {title}
    </div>
    <div style={{ marginTop: 32, fontSize: 34, lineHeight: 1.65 }}>{body}</div>
  </div>
);

const Arrow = () => (
  <div
    style={{
      width: 80,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 64,
      color: 'var(--osd-accent)',
    }}
  >
    →
  </div>
);

const MemoryNext: Page = () => (
  <Frame section={SEC4}>
    <Title>記憶與家族傳承</Title>
    <Subtitle>記憶如何影響下一代？</Subtitle>
    <div
      style={{
        position: 'absolute',
        left: 200,
        right: 200,
        top: 320,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'stretch',
      }}
    >
      <FlowCard
        step="STEP 1"
        title="誤會的起點"
        body="海特離家演出，卻在過程中遭遇不測，以致妻小誤會他拋棄家庭。"
      />
      <Arrow />
      <FlowCard
        step="STEP 2"
        title="對家族的影響"
        body="家族長輩認為音樂帶走了海特，所以嚴厲禁止後代接觸。"
      />
      <Arrow />
      <FlowCard
        step="STEP 3"
        title="對米高的影響"
        body="米高熱愛音樂，夢想卻得不到家人的支持。"
      />
    </div>
  </Frame>
);

/* ---------- 12 section: family vs dream ---------- */

const FamilySection: Page = () => (
  <Frame section={SEC5}>
    <div
      style={{
        position: 'absolute',
        left: 200,
        right: 200,
        top: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <h2
        style={{
          margin: 0,
          alignSelf: 'stretch',
          fontFamily: 'var(--osd-font-display)',
          fontSize: 104,
          fontWeight: 700,
          lineHeight: 1.2,
          letterSpacing: '0.1em',
        }}
      >家庭傳統與個人夢想</h2>
      <div style={{ width: 160, height: 6, background: 'var(--osd-accent)', margin: '56px 0' }} />
      <div style={{ alignSelf: 'stretch', fontSize: 42, lineHeight: 1.7, color: muted, letterSpacing: '0.06em' }}>
        家族禁止音樂的原因／米高與家人的立場／
      </div>
      <div style={{ alignSelf: 'stretch', fontSize: 42, lineHeight: 1.7, color: muted, letterSpacing: '0.06em' }}>
        衝突前後態度變化／延伸討論升學、職業與溝通
      </div>
    </div>
  </Frame>
);

/* ---------- 13 why music is banned ---------- */

const StanceCell = ({ children, head, color }: { children: string; head?: boolean; color?: string }) => (
  <div
    style={{
      height: 96,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: head ? 40 : 32,
      fontWeight: head ? 700 : 400,
      color: color ?? 'var(--osd-text)',
      background: head ? card : 'transparent',
      border: `2px solid ${line}`,
      letterSpacing: '0.04em',
    }}
  >
    {children}
  </div>
);

const BanReasons: Page = () => (
  <Frame section={SEC5}>
    <Title>家族禁止音樂原因與雙方立場</Title>
    <ul
      style={{
        position: 'absolute',
        left: 220,
        top: 270,
        width: 760,
        margin: 0,
        paddingLeft: 44,
        listStyleType: 'disc',
        fontSize: 36,
        lineHeight: 1.5,
        display: 'flex',
        flexDirection: 'column',
        gap: 22,
      }}
    >
      <li>伊美黛以為丈夫為音樂拋棄家人</li>
      <li>做鞋成為家族傳統</li>
      <li>
        禁止音樂 ＝ 自我保護，<span style={{ color: 'var(--osd-accent)' }}>並不是討厭音樂</span>
      </li>
      <li>規定傳承下來，原因卻被遺忘</li>
      <li>奶奶會趕走街頭樂手</li>
    </ul>
    <div
      style={{
        position: 'absolute',
        left: 1040,
        top: 280,
        width: 700,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
      }}
    >
      <StanceCell head color="var(--osd-accent)">米高</StanceCell>
      <StanceCell head color={pink}>家人</StanceCell>
      <StanceCell>熱愛音樂、偷偷自學</StanceCell>
      <StanceCell>家庭比夢想重要</StanceCell>
      <StanceCell>想做自己</StanceCell>
      <StanceCell>想守護家庭</StanceCell>
    </div>
    <div
      style={{
        position: 'absolute',
        left: 220,
        right: 180,
        top: 780,
        height: 130,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: card,
        borderRadius: 'var(--osd-radius)',
        border: '3px solid var(--osd-accent)',
        fontSize: 46,
        fontWeight: 600,
        letterSpacing: '0.08em',
      }}
    >
      雙方都沒有錯，只是沒有理解對方
    </div>
  </Frame>
);

/* ---------- 14 attitude change & discussion ---------- */

const Pill = ({ children, color }: { children: string; color: string }) => (
  <div
    style={{
      padding: '22px 44px',
      borderRadius: 60,
      border: `3px solid ${color}`,
      color,
      fontSize: 40,
      fontWeight: 600,
      letterSpacing: '0.04em',
    }}
  >
    {children}
  </div>
);

const AttitudeShift: Page = () => (
  <Frame section={SEC5}>
    <Title>衝突前後態度變化與延伸討論</Title>
    <div
      style={{
        position: 'absolute',
        left: 220,
        right: 220,
        top: 250,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
      }}
    >
      <Pill color={muted}>有條件的祝福（控制）</Pill>
      <div style={{ fontSize: 64, color: 'var(--osd-accent)' }}>→</div>
      <Pill color="var(--osd-accent)">無條件的祝福（接受）</Pill>
    </div>
    <ul
      style={{
        position: 'absolute',
        left: 220,
        right: 180,
        top: 430,
        margin: 0,
        paddingLeft: 44,
        listStyleType: 'disc',
        fontSize: 36,
        lineHeight: 1.5,
        display: 'flex',
        flexDirection: 'column',
        gap: 30,
      }}
    >
      <li>德拉古斯為夢想犧牲一切，海特選擇家人</li>
      <li>現實中的衝突：選組、選科系，「這能當飯吃嗎？」</li>
      <li>溝通方法：孩子先了解擔心、用行動證明；家長先聽完、給予支持</li>
    </ul>
    <div
      style={{
        position: 'absolute',
        left: 220,
        right: 180,
        top: 770,
        height: 140,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
        background: card,
        borderRadius: 'var(--osd-radius)',
        borderLeft: `10px solid ${pink}`,
        fontSize: 44,
        letterSpacing: '0.04em',
      }}
    >
      <div style={{ flex: 1, textAlign: 'center' }}>
        <span style={{ color: muted }}>結論：</span>
        <span style={{ color: pink, fontWeight: 600 }}>傳統要留下的不只是規則，還有規則背後的愛</span>
      </div>
    </div>
  </Frame>
);

/* ---------- 15 cultural comparison ---------- */

const Cell = ({
  children,
  kind = 'body',
  height,
}: {
  children: string;
  kind?: 'head' | 'row' | 'body';
  height: number;
}) => (
  <div
    style={{
      height,
      boxSizing: 'border-box',
      padding: '0 28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: kind === 'body' ? 'flex-start' : 'center',
      textAlign: kind === 'body' ? 'left' : 'center',
      fontSize: kind === 'body' ? 30 : 34,
      fontWeight: kind === 'body' ? 400 : 600,
      lineHeight: 1.5,
      color: kind === 'head' ? 'var(--osd-accent)' : 'var(--osd-text)',
      background: kind === 'body' ? 'transparent' : card,
      border: `2px solid ${line}`,
    }}
  >
    {children}
  </div>
);

const Compare: Page = () => (
  <Frame section={SEC6}>
    <Title>文化意義與生死觀比較</Title>
    <div
      style={{
        position: 'absolute',
        left: 160,
        right: 160,
        top: 240,
        display: 'grid',
        gridTemplateColumns: '240px 1fr 1fr',
      }}
    >
      <Cell kind="head" height={96}>比較項目</Cell>
      <Cell kind="head" height={96}>墨西哥亡靈節（《可可夜總會》）</Cell>
      <Cell kind="head" height={96}>台灣清明節／祭祖習俗</Cell>

      <Cell kind="row" height={190}>生死觀念</Cell>
      <Cell height={190}>
        認為死亡是生命的延續而非終點；死者與生者在亡靈節這天重聚，是一場溫馨歡樂的嘉年華。
      </Cell>
      <Cell height={190}>
        強調「慎終追遠，民德歸厚矣」；尊重逝者、寄託哀思，重視祖先的庇佑與後代的孝道。
      </Cell>

      <Cell kind="row" height={230}>消逝的定義</Cell>
      <Cell height={230}>
        「真正的死亡是被陽間最後一個人忘記」（終極死亡）。只要記憶與故事仍在，亡靈便永遠活在亡靈界。
      </Cell>
      <Cell height={230}>
        「血脈與香火的延續」。透過香火傳承與世代祭祀，使祖先的精神與家族血脈得以延綿不絕。
      </Cell>

      <Cell kind="row" height={140}>核心情感</Cell>
      <Cell height={140}>歡慶、追思、愛的記憶、無障礙的跨界重聚。</Cell>
      <Cell height={140}>敬畏、感念、孝順、承先啟後的責任感。</Cell>
    </div>
  </Frame>
);

/* ---------- 18 music in Mexican culture ---------- */

const InfoCard = ({ num, title, children }: { num: string; title: string; children: string }) => (
  <div
    style={{
      width: 480,
      height: 430,
      boxSizing: 'border-box',
      padding: '40px 40px',
      background: card,
      borderRadius: 'var(--osd-radius)',
      borderTop: '8px solid var(--osd-accent)',
    }}
  >
    <div style={{ fontSize: 28, color: muted, letterSpacing: '0.14em' }}>{num}</div>
    <div
      style={{
        marginTop: 10,
        fontSize: 40,
        fontWeight: 700,
        color: 'var(--osd-accent)',
        letterSpacing: '0.06em',
      }}
    >
      {title}
    </div>
    <div style={{ marginTop: 24, fontSize: 30, lineHeight: 1.6 }}>{children}</div>
  </div>
);

const MusicCulture: Page = () => (
  <Frame section={SEC7}>
    <Title>音樂與視覺的創意</Title>
    <Subtitle>音樂裡的墨西哥</Subtitle>
    <div
      style={{
        position: 'absolute',
        left: 200,
        right: 200,
        top: 250,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <InfoCard num="01" title="街頭樂隊">
        廣場上彈吉他、吹小號的樂手，就是墨西哥的 Mariachi 樂隊，2011 年被列入聯合國人類非物質文化遺產。
      </InfoCard>
      <InfoCard num="02" title="歌神的原型">
        德拉古斯的形象參考了墨西哥電影黃金年代的歌影巨星，像 Pedro Infante、Jorge Negrete，兩人也在片中客串登場。
      </InfoCard>
      <InfoCard num="03" title="傳統民謠">
        伊美黛在演唱會上唱的〈La Llorona〉（哭泣的女人），是墨西哥家喻戶曉的傳統民謠。
      </InfoCard>
    </div>
    <Callout top={740}>亡靈節本來就用音樂紀念逝者；禁止音樂，等於少了一種記得海特的方法</Callout>
  </Frame>
);

/* ---------- 19 remember me x3 ---------- */

const SongCard = ({
  img,
  label,
  href,
  to,
  meaning,
}: {
  img: string;
  label: string;
  href: string;
  to: string;
  meaning: string;
}) => (
  <div
    style={{
      width: 480,
      height: 560,
      boxSizing: 'border-box',
      background: card,
      borderRadius: 'var(--osd-radius)',
      border: `2px solid ${line}`,
    }}
  >
    <img
      src={img}
      alt={label}
      style={{
        display: 'block',
        width: '100%',
        height: 200,
        objectFit: 'cover',
        borderRadius: '18px 18px 0 0',
      }}
    />
    <div style={{ padding: '24px 32px' }}>
      <div style={{ textAlign: 'center' }}>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: 'var(--osd-accent)',
            textDecoration: 'underline',
            letterSpacing: '0.04em',
          }}
        >
          {label}
        </a>
      </div>
      <div style={{ marginTop: 18, fontSize: 28, color: muted }}>唱給：{to}</div>
      <div style={{ marginTop: 8, fontSize: 30, lineHeight: 1.55 }}>{meaning}</div>
    </div>
  </div>
);

const RememberMe: Page = () => (
  <Frame section={SEC7}>
    <Title>音樂與視覺的創意</Title>
    <Subtitle>同一首〈勿忘我〉，三次聽起來有什麼不同？</Subtitle>
    <div
      style={{
        position: 'absolute',
        left: 200,
        right: 200,
        top: 240,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <SongCard
        img={stillStage}
        label="歌神的舞台版"
        href={YT_DELACRUZ}
        to="滿場觀眾"
        meaning="演出華麗、受歡迎，但台下的人不知道這首歌背後的故事。"
      />
      <SongCard
        img={stillLullaby}
        label="海特的搖籃曲"
        href={YT_LULLABY}
        to="女兒可可"
        meaning="父親寫給女兒的歌，裝著對可可的思念與寄望。"
      />
      <SongCard
        img={stillReunion}
        label="米高與可可合唱"
        href={YT_REUNION}
        to="失智的可可"
        meaning="喚回可可對父親的記憶，讓這首歌多了連結家族的意義。"
      />
    </div>
    <Callout top={830}>跟祭壇上的照片一樣，歌曲也是讓逝者「被記得」的方式</Callout>
  </Frame>
);

/* ---------- 20 colour ---------- */

const Swatch = ({ color }: { color: string }) => (
  <div style={{ flex: 1, height: 56, background: color, borderRadius: 8 }} />
);

const PaletteCard = ({
  img,
  title,
  source,
  swatches,
  children,
}: {
  img: string;
  title: string;
  source: string;
  swatches: React.ReactNode;
  children: string;
}) => (
  <div
    style={{
      width: 480,
      height: 570,
      boxSizing: 'border-box',
      background: card,
      borderRadius: 'var(--osd-radius)',
      border: `2px solid ${line}`,
    }}
  >
    <img
      src={img}
      alt={title}
      style={{
        display: 'block',
        width: '100%',
        height: 180,
        objectFit: 'cover',
        borderRadius: '18px 18px 0 0',
      }}
    />
    <div style={{ padding: '24px 32px' }}>
      <div style={{ display: 'flex', gap: 8 }}>{swatches}</div>
      <div
        style={{
          marginTop: 20,
          fontSize: 38,
          fontWeight: 700,
          color: 'var(--osd-accent)',
          letterSpacing: '0.06em',
        }}
      >
        {title}
      </div>
      <div style={{ marginTop: 2, fontSize: 24, color: muted }}>{source}</div>
      <div style={{ marginTop: 12, fontSize: 30, lineHeight: 1.55 }}>{children}</div>
    </div>
  </div>
);

const ColorDesign: Page = () => (
  <Frame section={SEC7}>
    <Title>音樂與視覺的創意</Title>
    <Subtitle>色彩：亡靈節的顏色</Subtitle>
    <div
      style={{
        position: 'absolute',
        left: 200,
        right: 200,
        top: 240,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <PaletteCard
        img={stillReunion}
        title="陽間"
        source="色票取自：米高與可可合唱"
        swatches={
          <>
            <Swatch color="#733B1A" />
            <Swatch color="#B7612F" />
            <Swatch color="#EBA461" />
          </>
        }
      >
        燭光般的暖橘與土色，溫暖又樸實，是米高日常的顏色。
      </PaletteCard>
      <PaletteCard
        img={stillStage}
        title="亡靈世界"
        source="色票取自：歌神的舞台"
        swatches={
          <>
            <Swatch color="#40316B" />
            <Swatch color="#A03BA3" />
            <Swatch color="#CA62A4" />
          </>
        }
      >
        深紫夜色裡亮起粉紫燈火，比陽間更繽紛，打破「死亡＝黑暗」的想像。
      </PaletteCard>
      <PaletteCard
        img={marigold}
        title="萬壽菊"
        source="色票取自：亡靈節的萬壽菊"
        swatches={
          <>
            <Swatch color="#AC2F1B" />
            <Swatch color="#D85120" />
            <Swatch color="#E99F30" />
          </>
        }
      >
        橘紅的花瓣串起兩個世界，是指引亡靈回家的顏色。
      </PaletteCard>
    </div>
    <Callout top={840}>深紫的夜色配上萬壽菊的橘，電影的配色就是亡靈節夜晚的顏色</Callout>
  </Frame>
);

/* ---------- 21 space & symbols ---------- */

const SymbolItem = ({
  img,
  title,
  children,
  x,
  y,
  contain,
}: {
  img: string;
  title: string;
  children: string;
  x: number;
  y: number;
  contain?: boolean;
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: 740,
      height: 330,
      boxSizing: 'border-box',
      display: 'flex',
      gap: 28,
      padding: 20,
      background: card,
      borderRadius: 'var(--osd-radius)',
      border: `2px solid ${line}`,
    }}
  >
    <img
      src={img}
      alt={title}
      style={{
        width: 260,
        height: 286,
        objectFit: contain ? 'contain' : 'cover',
        borderRadius: 14,
        flexShrink: 0,
      }}
    />
    <div style={{ flex: 1, paddingTop: 8 }}>
      <div style={{ fontSize: 36, fontWeight: 700, color: 'var(--osd-accent)', letterSpacing: '0.04em' }}>
        {title}
      </div>
      <div style={{ marginTop: 14, fontSize: 28, lineHeight: 1.55 }}>{children}</div>
    </div>
  </div>
);

const SpaceSymbols: Page = () => (
  <Frame section={SEC7}>
    <Title>音樂與視覺的創意</Title>
    <Subtitle>空間與符號：把亡靈節搬上銀幕</Subtitle>
    <SymbolItem img={papelPicado} title="剪紙開場" x={200} y={240}>
      電影一開場就用會動的剪紙，說出米高家為什麼禁止音樂，把亡靈節的裝飾變成說故事的工具。
    </SymbolItem>
    <SymbolItem img={marigold} title="萬壽菊花瓣橋" x={980} y={240}>
      現實中撒在路上、替亡靈指路的萬壽菊花瓣，在電影裡變成連接兩個世界的橋。
    </SymbolItem>
    <SymbolItem img={landOfTheDead} title="層層堆疊的亡靈之城" x={200} y={600}>
      城市從底層的金字塔往上疊到殖民時期和現代建築，像把墨西哥的歷史一層層疊起來；街景參考了瓜納華托。
    </SymbolItem>
    <SymbolItem img={catrina} title="骷髏造型" x={980} y={600} contain>
      亡靈的骷髏造型參考了墨西哥版畫家 Posada 的骷髏藝術，也就是亡靈節到處可見的 Calavera。
    </SymbolItem>
  </Frame>
);

/* ---------- 22 conclusion ---------- */

const Takeaway = ({ tag, children }: { tag: string; children: string }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 36 }}>
    <div
      style={{
        width: 150,
        flexShrink: 0,
        padding: '6px 0',
        textAlign: 'center',
        border: '3px solid var(--osd-accent)',
        borderRadius: 40,
        color: 'var(--osd-accent)',
        fontSize: 34,
        fontWeight: 700,
        letterSpacing: '0.1em',
      }}
    >
      {tag}
    </div>
    <div style={{ flex: 1, fontSize: 34, lineHeight: 1.6, paddingTop: 6 }}>{children}</div>
  </div>
);

const Conclusion: Page = () => (
  <Frame section={SEC8}>
    <Title>結論</Title>
    <Subtitle>從《可可夜總會》看見的文化</Subtitle>
    <div
      style={{
        position: 'absolute',
        left: 240,
        right: 220,
        top: 260,
        display: 'flex',
        flexDirection: 'column',
        gap: 44,
      }}
    >
      <Takeaway tag="生死觀">
        死亡不是終點，而是生命的延續；亡靈節用歡慶迎接家人回來，和台灣慎終追遠的祭祖各有各的溫度。
      </Takeaway>
      <Takeaway tag="記憶">
        祭壇上的照片、代代傳唱的歌、口傳的故事，都是讓逝者繼續「存在」的方法；真正的死亡，是被最後一個人忘記。
      </Takeaway>
      <Takeaway tag="傳統">米高家的禁令提醒我們：傳統要留下的不只是規則，還有規則背後的愛。</Takeaway>
    </div>
    <Callout top={760} size={40}>
      不管是亡靈節還是清明節，核心都是提醒我們別忘了愛與根源
    </Callout>
  </Frame>
);

/* ---------- 23 cultural representation ---------- */

const Representation: Page = () => (
  <Frame section={SEC8}>
    <Title>延伸思考：怎麼說別人的文化？</Title>
    <div
      style={{
        position: 'absolute',
        left: 200,
        right: 200,
        top: 240,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'stretch',
      }}
    >
      <FlowCard
        step="2013"
        title="商標爭議"
        body="迪士尼為這部片申請「Día de los Muertos」商標，被批評把節日當成商品，最後撤回。"
      />
      <Arrow />
      <FlowCard
        step="製作期間"
        title="邀墨西哥人參與"
        body="團隊多次到墨西哥考察，找來墨西哥裔的顧問與編劇，連當初批評的人也加入。"
      />
      <Arrow />
      <FlowCard step="2017" title="墨西哥觀眾買單" body="在墨西哥上映後，打破當地影史票房紀錄。" />
    </div>
    <Callout top={810}>借用別人的文化說故事，理解與尊重比華麗的畫面更重要</Callout>
  </Frame>
);

/* ---------- 21 thanks ---------- */

const Thanks: Page = () => (
  <div style={{ ...fill, position: 'relative', background: plum, color: 'var(--osd-text)' }}>
    <img
      src={coverFrame}
      alt=""
      style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', objectFit: 'cover' }}
    />
    <div
      style={{
        position: 'absolute',
        left: 360,
        right: 360,
        top: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          margin: 0,
          alignSelf: 'stretch',
          fontFamily: 'var(--osd-font-display)',
          fontSize: 'var(--osd-size-hero)',
          fontWeight: 800,
          lineHeight: 1.2,
          color: 'var(--osd-accent)',
          letterSpacing: '0.12em',
        }}
      >
        謝謝聆聽
      </h1>
      <div style={{ alignSelf: 'stretch', marginTop: 40, fontSize: 44, letterSpacing: '0.1em' }}>《可可夜總會》</div>
    </div>
  </div>
);

export const meta: SlideMeta = {
  title: '日劇中的創意與文化內涵賞析：可可夜總會',
  createdAt: '2026-12-02T16:51:28.464Z',
};

export default [
  Cover,
  Toc,
  FilmIntro,
  Directions,
  Plot,
  Characters,
  History,
  Pyramid,
  Customs,
  MovieReality,
  MovieReality2,
  MemoryKeep,
  MemoryNext,
  FamilySection,
  BanReasons,
  AttitudeShift,
  Compare,
  MusicCulture,
  RememberMe,
  ColorDesign,
  SpaceSymbols,
  Conclusion,
  Thanks,
] satisfies Page[];

// @notes-begin (generated from humanize/plan.py)
export const notes: (string | undefined)[] = [
  `大家好，我們是第一組，今天要報告的是皮克斯動畫《可可夜總會》。
這部片表面上是男孩追音樂夢的冒險，但我們想帶大家看的是它背後的墨西哥文化：亡靈節怎麼看待死亡、怎麼記得家人，以及這些文化怎麼被拍成動畫。（約 20 秒）`,
  `今天分成八個部分。先介紹電影、劇情和人物；接著是重點的亡靈節文化，看習俗，也看電影和現實哪裡不一樣。
然後談記憶怎麼傳承、家庭和夢想的衝突，再拿台灣的清明節比較；最後從音樂和視覺看電影怎麼把文化搬上銀幕，再做結論。（約 20 秒）`,
  `這部電影 2017 年上映，由李·昂克里奇執導，故事靈感來自墨西哥的亡靈節，拿下第 90 屆奧斯卡最佳動畫長片和最佳原創歌曲。
我們選它，是因為它碰到每個人成長都會遇到的課題：個人夢想撞上家族期待或傳統規範時，該怎麼平衡。
另外，它很會把抽象的情感具象化，透過亡靈節的文化符號、音樂和色彩，讓「記住一個人」這件事看得到、也聽得見。（約 45 秒）`,
  `我們的報告有四個方向。
文化背景：亡靈節的習俗和電影設定有什麼關聯，紀念逝者的儀式怎麼幫生者重新認識家族歷史。
記憶傳承：照片、歌曲和口傳故事怎麼保留家族記憶，代與代之間記得的不一樣又會怎樣。
家庭關係：家族禁令怎麼產生，這個誤解又怎麼映照到我們的升學、職涯選擇和親子溝通。
視聽創意：同一首歌的不同演繹，加上色彩和空間設計，怎麼把思念轉化成力量。（約 40 秒）`,
  `先快速帶一下劇情。
起：米高家有禁止音樂的家規，因為曾曾祖父當年為了音樂夢離家，從此沒有音訊。米高卻偷偷練吉他，崇拜歌神德拉古斯；他看到祭壇上曾曾祖父的照片臉被撕掉，手上卻拿著和歌神一樣的吉他，就以為歌神是自己的曾曾祖父。
承：吉他被奶奶摔壞後，米高闖進歌神的陵墓，一撥弦就進入亡靈世界。他得在日出前拿到家人的萬壽菊花瓣祝福，但伊美黛的條件是永遠不碰音樂，米高不肯，轉而去找歌神，途中遇到快要「終極死亡」的海特。
轉：米高發現〈勿忘我〉真正的作者是海特，德拉古斯為了竊取作品殺害了想回家見女兒的海特，海特才是他的曾曾祖父。
合：米高回到人間為可可唱起〈勿忘我〉，可可想起了父親；一年後家規解除，海特的照片也回到祭壇上。（約 60 秒）`,
  `最上面是曾曾祖母伊美黛和曾曾祖父海特。伊美黛個性堅毅，以為海特拋家棄子，從此立下音樂禁令；海特生前是才華洋溢的作曲家。
他們的女兒可可是米高的曾祖母，年事已高、患有失智症。可可的女兒是奶奶愛蓮娜，禁令最嚴格的執行者；米高是她的孫子，12 歲、熱愛音樂。
右邊的德拉古斯是享譽全墨西哥的歌神，也是海特以前的搭檔，為了竊取作品殺害了海特，這才是整個家族誤會的源頭。（約 40 秒）`,
  `亡靈節起源於中美洲原住民的古老祭典和西班牙天主教的結合。
早在西班牙人來之前，大約 3000 年前，阿茲特克、瑪雅等原住民就有祭祀亡靈的習慣。16 世紀西班牙人到來，想把天主教帶給當地人，最後兩種文化混在一起，形成今天 11 月 1 日到 2 日的亡靈節。（約 35 秒）`,
  `亡靈節的核心概念是：死亡只是大自然的一個過程，死後也只是生命的延續；只要還被記得，人就不會真正死去。
這也是整部電影的設定基礎，後面講到的照片、歌曲和「終極死亡」，都是從這句話出發。（約 20 秒）`,
  `對墨西哥人來說，亡靈節是愉快的，因為那天可以再見到許久不見的家人。
萬壽菊像指引回家方向的信標，強烈的香味還能讓逝者想起過去，電影裡兩個世界的橋就是萬壽菊搭成的。
繽紛的紙帶和剪紙，是為了讓死亡沒那麼沉重，小孩也能放開來過節。
祭壇上擺逝者的照片和他們喜歡的東西，讓他們知道我們還記得他們，有點像台灣拜拜會準備祖先喜歡的東西。
那天大家還會一起唱歌、跳舞、喝酒，用狂歡紀念離開的人。（約 45 秒）`,
  `電影為了劇情，把一些習俗改得更像規則。
第一是照片：電影裡海特因為祭壇上沒有照片，過不了兩界的橋；但現實中不論有沒有照片，逝者都能回來，照片只是用來紀念他們、讓他們知道我們還記得。電影把「紀念」強化成「不被紀念就不能過橋」。
第二是墓園：米高到歌神墓園時氣氛很莊嚴，但現實中亡靈節的墓園會被裝飾得繽紛漂亮，是當天最熱鬧、溫馨的地方。（約 45 秒）`,
  `第三是靈獸：電影裡在天上飛的彩色靈獸是亡靈的嚮導，造型來自墨西哥民間木雕 Alebrijes；但在阿茲特克文化裡，真正的引路者是墨西哥無毛犬，也就是後來變成靈獸的丹丹。傳說死神 Xolotl 用生命之骨創造了牠，人死後由牠帶靈魂渡過冥河。
最後是化妝：米高畫骷髏妝是為了不在亡靈世界引起恐慌；現實的亡靈節也會化妝，是讓逝去的親人自然融入大家，不覺得疏離。
整體來說，電影把習俗變成規則，讓觀眾一看就懂；真實的亡靈節其實更寬容、也更熱鬧。（約 45 秒）`,
  `電影裡角色主要透過三種方式認識先人。
照片是存在過的證明，也是角色和素未謀面的祖先少數的連結；在現實的亡靈節，照片擺上祭壇代表邀請那個靈魂回家。但照片也能被撕掉，海特就是這樣被刻意淡化的。
歌曲是情感延續的方式，後面講音樂時會再細看。口傳故事比較主觀，但照片配上故事，後代才能具體認識祖先。（約 40 秒）`,
  `口傳的故事也可能是錯的。海特離家演出時遭遇不測，妻女卻以為他拋棄家庭；長輩認定是音樂帶走了海特，就禁止後代接觸音樂。
故事一代傳一代，知情的人越來越少，錯誤的說法就變成大家相信的事實。到了米高這一代，他熱愛音樂，卻只能在得不到支持的情況下偷偷練琴。（約 35 秒）`,
  `接下來進到家庭傳統與個人夢想：家族為什麼禁止音樂、米高和家人的立場、衝突前後的態度變化，最後延伸到升學、職業和溝通。（約 15 秒）`,
  `伊美黛以為丈夫為了音樂拋下她和女兒，為了養活可可開始做鞋，也立下家裡不准有音樂的規定，做鞋就這樣變成家族傳統。
她並不討厭音樂，禁止音樂是為了保護自己和家人。但規定傳了好幾代，原因被遺忘，只剩下「不准」兩個字，到了奶奶這一代，連街頭樂手都會被趕走。
米高想做自己，家人想守護這個家；我們覺得雙方都沒有錯，只是沒有真正理解對方。（約 45 秒）`,
  `伊美黛一開始願意祝福米高，條件是永遠不碰音樂，這是有條件的祝福，愛裡帶著控制；真相揭開後，她給了無條件的祝福，從控制變成接受。
電影也用兩個人做對比：德拉古斯為了夢想犧牲一切，海特卻選擇了家人。
放到現實就是選組、選科系，常聽到那句「這能當飯吃嗎？」。孩子可以先了解家人在擔心什麼，用作品或成績證明自己是認真的，也可以提折衷方案；家長則先聽完孩子的想法，給予支持而不是控制。
這一段的結論是：傳統要留下的不只是規則，還有規則背後的愛。（約 55 秒）`,
  `接下來把亡靈節和台灣的清明節、祭祖習慣做對照。
生死觀念上，墨西哥覺得死亡不是終點，而是生命的延續，亡靈節像一場溫馨又歡樂的嘉年華；清明節則強調慎終追遠，重點在尊重逝者、寄託哀思，也看重家族倫理和孝道。
消逝的定義上，電影說真正的死亡是被陽間最後一個人忘記，只要有人記得、講故事，亡靈就還在；台灣比較看重血脈和香火的延續。
核心情感上，墨西哥偏向歡慶、追思和愛的記憶；台灣多了一份敬畏、感念、孝順和承先啟後的責任感。（約 50 秒）`,
  `（初稿）這部片的音樂不只是劇情道具，它本身就是墨西哥文化的一部分。
廣場上彈吉他、吹小號的街頭樂手，是墨西哥的 Mariachi 樂隊，2011 年被聯合國教科文組織列入人類非物質文化遺產。
歌神德拉古斯的形象，參考了墨西哥電影黃金年代又會演又會唱的巨星，像 Pedro Infante、Jorge Negrete，他們也在片中客串。伊美黛在演唱會上唱的〈La Llorona〉，則是墨西哥家喻戶曉的傳統民謠。
亡靈節本來就要唱歌跳舞紀念逝者，所以米高家禁止音樂，其實也少了一種記得海特的方法。（約 45 秒）`,
  `同一首〈勿忘我〉在片中出現三次。
第一次是歌神的舞台版，演出華麗、很受歡迎，但台上的人和台下的觀眾都不了解歌曲背後的故事。
第二次是海特的搖籃曲，這首歌原本是海特寫給女兒可可的，裝著他對女兒的思念和寄望。
第三次是米高對著失智的可可彈唱，可可想起了父親，這首歌又多了連結家族的意義。
所以歌曲跟祭壇上的照片一樣，都是讓逝者被記得的方式。（點標題可以開 YouTube）（約 45 秒）`,
  `（初稿）這三組色票都是直接從電影畫面取色的。
陽間取自米高和可可合唱的畫面，是燭光般的暖橘和土色，溫暖但樸實。亡靈世界取自歌神的舞台，深紫夜色裡亮起粉紫燈火，比陽間還繽紛，打破死亡很黑暗的想像。萬壽菊的橘紅則貫穿兩個世界，是指引亡靈回家的顏色。
深紫的夜色配上萬壽菊的橘，其實就是亡靈節夜晚墓園裡燭光和花海的顏色。（約 40 秒）`,
  `（初稿）空間和符號上，電影把亡靈節的元素變成說故事的工具。
開場用會動的剪紙交代米高家為什麼禁止音樂；現實中替亡靈指路的萬壽菊花瓣，在電影裡變成連接兩界的橋。
亡靈之城從底層的金字塔往上疊到殖民時期和現代建築，像把墨西哥歷史一層層疊起來，街景參考了瓜納華托。亡靈的骷髏造型，則參考墨西哥版畫家 Posada 的骷髏藝術，也就是亡靈節到處可見的 Calavera。（約 45 秒）`,
  `最後做結論，這部片讓我們看到三件和文化有關的事。
生死觀：墨西哥人把死亡看成生命的延續，用歡慶迎接家人回來；台灣的清明節是慎終追遠，兩種方式各有各的溫度。
記憶：照片、歌曲、口傳故事都是讓逝者繼續存在的方法，真正的死亡是被最後一個人忘記。
傳統：米高家的禁令提醒我們，傳統要留下的不只是規則，還有規則背後的愛。
不管是亡靈節還是清明節，核心都是提醒我們別忘了愛與根源。（約 40 秒）`,
  `我們的報告到這裡，謝謝大家的聆聽，有問題歡迎提出來。`,
];
// @notes-end
