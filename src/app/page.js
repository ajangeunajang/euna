'use client';
import Image from 'next/image';
import Link from 'next/link';
import Magnet from './Magnet';
import { useState, useEffect, useRef } from 'react';

const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'ko', label: '한국어' },
];

const intro = {
  en: {
    name: 'Euna Jang',
    text: [
      ' is a computational designer, web developer and researcher who enjoys playful design. She explores the intersection of emerging technologies and design, creating digital experiences with thoughtful narratives and unexpected interactions. She studied design at ',
      {
        label: 'Korea National University of Arts',
        href: 'https://www.karts.ac.kr/en',
      },
      " and is currently pursuing a Master's degree at the Graduate School of Culture Technology, ",
      { label: 'KAIST', href: 'https://www.kaist.ac.kr/en/' },
      ', Daejeon, South Korea.',
    ],
  },
  ko: {
    name: '장은아',
    text: [
      '는 즐겁게 디자인하는 컴퓨테이셔널 디자이너이자 웹 개발자, 연구자입니다. 새로운 기술과 디자인이 만나는 지점을 탐구하며, 개개인의 서사와 예상치 못한 인터랙션을 사용한 디지털 경험을 만듭니다. ',
      { label: '한국예술종합학교', href: 'https://www.karts.ac.kr' },
      '에서 디자인을 공부했고, 현재 ',
      { label: 'KAIST', href: 'https://www.kaist.ac.kr/kr/' },
      ' 문화기술대학원에서 웹 디자인과 타이포그래피에 대해 연구합니다.',
    ],
  },
};

const exhibitions = [
  {
    year: '2026',
    // description 안의 작품명(「」, 〈〉)에 걸리는 링크
    href: 'https://www.youtube.com/watch?v=LRYFiHAbCWM',
    // 호버(모바일은 탭)하면 글자 뒤에 나타나는 이미지. public 폴더의 파일은 '/파일명'으로 적음
    image: '/projects/reminisce.jpg',
    // 이미지 대신 재생할 영상. image는 영상의 첫 장면으로, 불러오는 동안 보임
    video: '/projects/reminisce.mp4',
    en: {
      title:
        'HCI Korea 2026 Creative Award, Sono Belle Vivaldi Park Convention Center',
      description:
        '「The Way We Reminisce: A Materialized Archive of Human Memory and Hope」',
    },
    ko: {
      title: 'HCI Korea 2026 Creative Award, 소노벨 비발디파크 컨벤션센터',
      description:
        '「The Way We Reminisce: A Materialized Archive of Human Memory and Hope」',
    },
  },
  {
    year: '2025',
    href: 'https://www.youtube.com/watch?v=tSjoPw6JVU8',
    image: '/projects/imessage-2025.jpg',
    en: {
      title:
        'HCI Korea 2025 Creative Award, Sono Belle Vivaldi Park Convention Center',
      description:
        '「iMessage: A Multidimensional Conversational Interface Reflecting the Characteristics of AI」',
    },
    ko: {
      title: 'HCI Korea 2025 Creative Award, 소노벨 비발디파크 컨벤션센터',
      description: '「iMessage: AI의 특성을 반영한 다차원적 대화 인터페이스」',
    },
  },
  {
    year: '2024',
    href: 'https://www.youtube.com/watch?v=6zZ3iuBIEH4',
    image: '/projects/oh-its-nothing.jpg',
    // 16:9가 아닌 이미지의 가로/세로 비율
    ratio: 611 / 579,
    en: {
      title:
        'Singapore Design Week «Echoes for Tomorrow», LASALLE College of the Arts',
      description: "Interactive Media Installation 〈Oh, it's nothing〉",
    },
    ko: {
      title:
        '싱가포르 디자인위크 «Echoes for Tomorrow», LASALLE College of the Arts',
      description: "인터랙티브 미디어 〈Oh, it's nothing〉",
    },
  },
  {
    year: '2024',
    href: 'https://www.instagram.com/p/C-Pqu4PvZDc/',
    en: {
      title:
        'RCA×KARTS Collaborative Exhibition «Reverse Alchemy», Ondream Society, Seoul',
      description: 'Interactive Media Installation 〈iMessage〉',
    },
    ko: {
      title: 'RCA×KARTS 협력전 «Reverse Alchemy», 온드림 소사이어티',
      description: '인터랙티브 미디어 〈iMessage〉',
    },
  },
  {
    year: '2023',
    en: {
      title: '«LAB Coming Day», Arts Korea Lab',
      description: '〈Graphic Clocks: Experiments on the Web〉',
    },
    ko: {
      title: '«랩들이 LAB Coming Day», 아트코리아랩',
      description: '〈웹으로 실험하는 그래픽 시계〉',
    },
  },
  {
    year: '2022',
    en: {
      title: 'Public Design Festival «길몸삶터», Culture Station Seoul 284',
      description: '〈Climate Crisis Response Manual〉',
    },
    ko: {
      title: '공공디자인 페스티벌 «길몸삶터», 문화역서울 284',
      description: '〈기후 위기 대응 매뉴얼〉',
    },
  },
  {
    year: '2022',
    // title 안의 전시명(«»)에 걸리는 링크. Selected Works에서는 title 전체에 걸림
    titleHref: 'https://www.cooperativeblue.kr/works/from-square-to-circle',
    image: '/projects/from-square-to-circle.jpg',
    ratio: 1136 / 666,
    en: {
      title:
        'Bokdo Gallery, School of Visual Arts, Korea National University of Arts «○ from □»',
    },
    ko: {
      title: '한국예술종합학교 미술원 복도갤러리 «□로부터의 ○»',
    },
  },
  {
    year: '2020',
    titleHref: 'https://100films100posters.com/posters',
    image: '/projects/the-end-of-the-universe.jpg',
    ratio: 525 / 789,
    en: {
      title: 'Jeonju International Film Festival «100 Films 100 Posters»',
      description: '〈The End of the Universe〉',
    },
    ko: {
      title: '전주국제영화제 기획전 «100 Films 100 Posters»',
      description: '〈우주의 끝〉',
    },
  },
];

const works = [
  {
    year: '2026',
    titleHref:
      'https://www.cooperativeblue.kr/works/kncdc-choreo-connection?i=2',
    image: '/projects/choreo-connection.jpg',
    ratio: 760 / 649,
    en: {
      title:
        'Design for «KNCDC Choreo Connection 2026», Korea National Contemporary Dance Company',
    },
    ko: {
      title:
        '국립현대무용단 «코레오커넥션 2026» 그래픽 디자인',
    },
  },
  {
    year: '2025',
    titleHref:
      'https://www.cooperativeblue.kr/works/korea-singapore-50th-anniversary-of-diplomatic-relations-emblem-and-identity-guidelines',
    image: '/projects/korea-singapore.jpg',
    video: '/projects/korea-singapore.mp4',
    en: {
      title:
        '50th Anniversary of Korea–Singapore Diplomatic Relations, Commemorative Emblem & Design Guidelines',
    },
    ko: {
      title:
        '한국–싱가포르 수교 50주년 기념 상징 및 디자인 가이드라인 개발',
    },
  },
  {
    year: '2024',
    titleHref: 'https://www.cooperativeblue.kr/works/haters',
    image: '/projects/haters.jpg',
    ratio: 1092 / 750,
    en: {
      title:
        'Design for Immersive Robotic Performance «Gymnastics Dedicated to the Haters», Theater QUAD',
    },
    ko: {
      title:
        '대학로극장 쿼드 이머시브 로봇퍼포먼스 «Haters에게 바치는 체조» 그래픽 디자인',
    },
  },
  {
    year: '2023',
    titleHref: 'https://www.cooperativeblue.kr/works/emotions-at-play?i=1',
    image: '/projects/emotions-at-play.jpg',
    ratio: 501 / 630,
    en: {
      title:
        'Design for SWISS XR WEEK «Emotions at Play», 60th Anniversary of Korea–Switzerland Diplomatic Relations',
    },
    ko: {
      title:
        '한국–스위스 수교 60주년 SWISS XR WEEK «Emotions at Play» 그래픽 디자인',
    },
  },
  {
    year: '2020—2024',
    titleHref: 'https://www.cooperativeblue.kr/works/karts-newspaper',
    image: '/projects/karts-newspaper.jpg',
    // 곱하기 없이 글자 뒤에 둠
    multiply: false,
    ratio: 602 / 931,
    en: {
      title:
        'Korea National University of Arts (K-ARTS) Newspaper Editorial Design',
    },
    ko: {
      title:
        '한국예술종합학교 신문 에디토리얼 디자인',
    },
  },
];

const education = [
  {
    en: { title: 'B.F.A. in Design, Korea National University of Arts' },
    ko: { title: '한국예술종합학교 미술원 디자인과 졸업' },
  },
  {
    en: { title: 'M.S. in Culture Technology (Current), KAIST' },
    ko: { title: 'KAIST 문화기술대학원 재학' },
  },
];

// 아래로 나열되는 목록
const sections = [
  { id: 'exhibition', en: 'Exhibition', ko: 'Exhibition', items: exhibitions },
  { id: 'works', en: 'Selected Works', ko: 'Selected Works', items: works },
  { id: 'education', en: 'Education', ko: 'Education', items: education },
];

// 284, ○», of AI」처럼 짧은 끝말이 혼자 다음 줄로 넘어가지 않게 앞말과 묶음.
// □ 뒤에서도 줄이 바뀔 수 있어 다음 글자에 붙임(\u2060)
const keepLastWord = (text) =>
  text
    ?.replace(/( [a-z]{1,4})? \S{1,5}$/, (end) => end.replaceAll(' ', '\u00A0'))
    .replace(/□(?=[가-힣])/g, '□\u2060');

// 새 탭으로 열리는 링크. 호버하면 점선이 그려지고 뒤에 ↗가 붙음
// arrowOnly면 모바일에서 ↗만 눌림. 글자를 탭하면 뒤의 프로젝트가 눌려 이미지가 뜸
function ArrowLink({ children, arrowOnly = false, ...props }) {
  return (
    <Link
      target="_blank"
      className={`group ${arrowOnly ? 'touch:pointer-events-none' : ''}`}
      {...props}
    >
      <span className="dotted-hover">{children}</span>
      {/* 글자 ↗는 기기마다 모양이 달라 SVG로 그림. nowrap은 화살표만 다음 줄로 넘어가는 것을 막음 */}
      <span
        aria-hidden="true"
        className={`whitespace-nowrap ${
          arrowOnly
            ? // 손가락으로 누르기 쉽게 보이는 것보다 넓게 눌림
              'touch:pointer-events-auto touch:relative touch:before:absolute touch:before:-inset-x-3 touch:before:-inset-y-1.5'
            : ''
        }`}
      >
        {'\u00A0'}
        <svg
          viewBox="0 0 8 8"
          fill="none"
          stroke="currentColor"
          className="mr-[0.15em] inline-block size-[0.65em] align-baseline"
        >
          <path d="M1 7 7 1M2 1h5v5" />
        </svg>
      </span>
    </Link>
  );
}

// 작품명(「」, 〈〉)이나 전시명(«»)에만 링크를 걺. whole이면 문장 전체에 걺. 점선 간격이 글자에 맞도록 작품명의 언어를 표시
function WorkLink({ href, whole = false, children }) {
  const work = whole
    ? children
    : children.match(/「.*?」|〈.*?〉|«.*?»/)[0];
  const [before, after] = children.split(work);
  return (
    <>
      {before}
      <ArrowLink
        arrowOnly
        href={href}
        lang={/[가-힣]/.test(work) ? 'ko' : 'en'}
      >
        {work}
      </ArrowLink>
      {after}
    </>
  );
}

// 화면 한가운데에 나타나는 프로젝트 이미지. 자리를 차지하지 않고, 마우스를 가로채지 않음.
// 이미지를 맨 위에 곱하기로 겹침: 흰 배경에서는 원래 이미지로 보이고, 글자는 이미지 위에 잉크처럼 비침
const PROJECT_MEDIA =
  'pointer-events-none fixed top-1/2 left-1/2 -translate-1/2 scale-0 transition-transform duration-500 ease-out group-hover/project:scale-100 group-has-[:focus-visible]/project:scale-100 group-data-[open=true]/project:scale-100 motion-reduce:transition-none';

function ProjectImage({ src, ratio = 16 / 9, multiply = true }) {
  return (
    <Image
      src={src}
      alt=""
      width={640}
      height={Math.round(640 / ratio)}
      // 세로로 길어도 화면 높이의 70%를 넘지 않게 함
      style={{
        aspectRatio: ratio,
        width: `min(80vw, 48rem, ${70 * ratio}vh)`,
      }}
      className={`${PROJECT_MEDIA} ${
        multiply ? 'z-30 mix-blend-multiply' : '-z-10'
      } max-w-none object-cover`}
    />
  );
}

// 보이는 동안에만 처음부터 소리 없이 반복 재생. 파일은 처음 재생할 때 불러옴
function ProjectVideo({ src, poster, open }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const project = video.closest('[data-project]');
    const play = () => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      video.muted = true;
      video.currentTime = 0;
      // 절전 모드 등으로 재생이 막히면 첫 장면만 보임
      video.play().catch(() => {});
    };
    const pause = () => video.pause();
    const enter = (event) => event.pointerType === 'mouse' && play();
    const leave = (event) => event.pointerType === 'mouse' && pause();

    if (open) play();
    project.addEventListener('pointerenter', enter);
    project.addEventListener('pointerleave', leave);
    project.addEventListener('focusin', play);
    project.addEventListener('focusout', pause);
    return () => {
      pause();
      project.removeEventListener('pointerenter', enter);
      project.removeEventListener('pointerleave', leave);
      project.removeEventListener('focusin', play);
      project.removeEventListener('focusout', pause);
    };
  }, [open]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
      className={`${PROJECT_MEDIA} z-30 mix-blend-multiply h-[min(70vh,48rem)] w-auto max-w-[80vw]`}
    />
  );
}

export default function Home() {
  const [currentTime, setCurrentTime] = useState('');
  const [lang, setLang] = useState('en');
  // 모바일에서 탭해서 이미지를 띄운 프로젝트
  const [openProject, setOpenProject] = useState(null);
  const pointerType = useRef('mouse');

  // 탭하면 이미지를 띄우고, 같은 곳이나 바깥을 다시 탭하면 닫음. 마우스는 호버로만 동작하고 링크는 그대로 열림
  const handleTap = (event) => {
    if (pointerType.current === 'mouse' || event.target.closest('a')) return;
    const id = event.target.closest('[data-project]')?.dataset.project ?? null;
    setOpenProject((current) => (current === id ? null : id));
  };

  // 이전에 고른 언어 불러오기
  useEffect(() => {
    if (localStorage.getItem('lang') === 'ko') {
      setLang('ko');
      document.documentElement.lang = 'ko';
    }
  }, []);

  const changeLang = (code) => {
    setLang(code);
    localStorage.setItem('lang', code);
    document.documentElement.lang = code;
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');

      setCurrentTime(
        `${year}-${month}-${day} ${hours}:${minutes}:${seconds} KST`
      );
    };

    // 초기 시간 설정
    updateTime();

    // 1초마다 시간 업데이트
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      onPointerDown={(event) => {
        pointerType.current = event.pointerType;
      }}
      onClick={handleTap}
    >
      <main className="ml-[15vw] mr-2 relative">
        {/* PC: 자기소개와 시간을 처음 자리에 함께 고정. 모바일과 낮은 창에서는 이 묶음이 없는 것처럼 동작(contents) */}
        <div className="contents pin:block pin:sticky pin:top-0 pin:w-fit">
          {/* 두 언어를 같은 자리에 겹쳐 두어, 전환해도 아래 위치가 움직이지 않게 함.
              PC 폭은 창 너비와 상관없이 고정. 좁은 창에서 옆 목록과 겹쳐도 됨 */}
          <div className="md:w-[34rem] grid grid-cols-1">
            {LANGUAGES.map(({ code }) => (
              <div
                key={code}
                lang={code}
                className={`[grid-area:1/1] ${
                  code === 'ko' ? 'max-w-[85%] leading-[1.65]' : ''
                } ${lang === code ? '' : 'invisible'}`}
              >
                <figure className="inline-block group">
                  <span className="dotted-hover">
                    {intro[code].name}
                  </span>
                  <Image
                    src="/euna3.jpg"
                    alt="profile"
                    width={200}
                    height={200}
                    className="absolute top-0 left-0 z-[-1] scale-0 group-hover:scale-69 transition-transform duration-500 ease-out"
                  />
                </figure>
                {intro[code].text.map((part) =>
                  typeof part === 'string' ? (
                    part
                  ) : (
                    <ArrowLink key={part.href} href={part.href}>
                      {part.label}
                    </ArrowLink>
                  )
                )}
              </div>
            ))}
          </div>

          {/* 모바일과 낮은 창: 스크롤하면 화면 맨 위에 고정. 모바일 배경은 아래 메뉴 줄의 블러가 함께 덮음.
              낮은 창은 메뉴 줄이 함께 스크롤되어 블러를 깖 */}
          <div className="sticky top-0 z-20 mt-4 -ml-[15vw] -mr-2 h-[calc(1lh+2rem)] py-4 pl-[15vw] md:mx-0 md:w-fit md:bg-background/50 md:pl-0 md:backdrop-blur-[3px] pin:bg-transparent pin:backdrop-blur-none">
            {currentTime}
          </div>
        </div>

        {/* 모바일: 스크롤하면 시간 줄 바로 아래에 고정.
            PC: 처음 보이는 자리에 고정(top을 비워 두면 원래 자리에 머묾). 바깥 div는 빠진 높이를 채움.
            낮은 창에서는 메뉴가 푸터를 가리지 않도록 위 간격을 줄임(30rem = 소개 글 + 시간 + 메뉴 + 푸터 높이).
            목록과 겹치는 폭에서는 블러를 깖.
            모바일 블러는 시간 줄까지 한 장(before)으로 덮고, 폭은 글자가 있는 만큼만 차지함 */}
        <div className="mt-[calc(40vh-2rem)] md:mt-[max(0px,min(40vh-2rem,100vh-30rem))] h-[calc(2lh+2rem)] max-md:sticky max-md:top-[calc(1lh+1rem)] max-md:z-10">
          <ul className="max-md:relative max-md:w-fit max-md:max-w-[85vw] max-md:before:absolute max-md:before:-left-2 max-md:before:right-0 max-md:before:-top-[calc(1lh+1rem)] max-md:before:bottom-0 max-md:before:-z-10 max-md:before:bg-background/50 max-md:before:backdrop-blur-[3px] pin:fixed left-0 z-10 flex gap-[min(5rem,16vw)] md:gap-20 py-4 pin:pl-[15vw] pr-2 md:bg-background/50 md:backdrop-blur-[3px] xl:bg-transparent xl:backdrop-blur-none">
            <Link href="https://www.instagram.com/ajangeunajang/" target="_blank">
              <Magnet>Instagram</Magnet>
            </Link>
            <Link href="https://cooperativeblue.kr" target="_blank">
              <Magnet>Design</Magnet>
            </Link>
            <li className="flex flex-col items-start">
              {LANGUAGES.map(({ code, label }, index) => (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  aria-pressed={lang === code}
                  onClick={() => changeLang(code)}
                  className="cursor-pointer whitespace-nowrap"
                >
                  {/* 서로 붙어 있는 쪽으로는 조금만 움직여 글자가 겹치지 않게 함 */}
                  <Magnet
                    aria-hidden="true"
                    className={`font-[system-ui] ${
                      lang === code ? '' : 'invisible'
                    }`}
                    right={3}
                    up={index === 0 ? 12 : 3}
                    down={index === 0 ? 3 : 12}
                  >
                    ❯
                  </Magnet>{' '}
                  <Magnet
                    left={3}
                    up={index === 0 ? 12 : 3}
                    down={index === 0 ? 3 : 12}
                  >
                    {label}
                  </Magnet>
                </button>
              ))}
            </li>
          </ul>
        </div>
        {/* 모바일: 근처에서 멈추면 메뉴 줄이 상단에 막 붙는 위치로 스냅.
            목록부터 푸터까지가 화면보다 길어 안쪽에서는 자유롭게 스크롤됨. scroll-mt는 고정된 두 줄 높이 + 위 간격 */}
        <div className="mt-[calc(10vh-1rem)] md:mt-[calc(5vh-1rem)] max-md:snap-start max-md:scroll-mt-[calc(3lh+2rem+10vh)]">
          {/* 모바일: 안 보이는 언어는 자리를 차지하지 않게 해 푸터가 목록 바로 아래에 오게 함 */}
          <div className="grid grid-cols-1">
            {LANGUAGES.map(({ code }) => (
              <div
                key={code}
                lang={code}
                className={`[grid-area:1/1] md:ml-[30vw] self-start grid grid-cols-1 gap-24 md:gap-9 ${
                  code === 'ko' ? 'leading-[1.65]' : ''
                } ${
                  lang === code ? '' : 'invisible max-md:hidden'
                }`}
              >
                {sections.map((section) => (
                  // 모바일: 본문 여백(15vw)을 상쇄해 왼쪽은 화면 끝에서 8px만, 오른쪽은 15vw를 띄움
                  <section
                    key={section.id}
                    className="ml-[calc(8px-15vw)] mr-[calc(15vw-0.5rem)] md:mx-0"
                  >
                    {/* 모바일: 소제목만 메뉴의 Instagram과 같은 세로선에 맞춤 */}
                    <h2 className="mb-3 ml-[calc(15vw-8px)] md:-ml-10">
                      {section[code]}
                    </h2>
                    {/* 모바일: 본문도 Instagram과 같은 세로선에서 시작. 좁으면(narrow) 표를 풀어 연도 아랫줄로 내림 */}
                    <table className="border-collapse narrow:block">
                      <tbody className="narrow:block">
                        {section.items.map((item, index) => (
                          <tr
                            key={index}
                            // 모바일: 여러 줄로 나뉘는 프로젝트끼리 구분되게 살짝 띄움
                            className={`group/project narrow:block ${
                              item.year
                                ? 'max-md:[&:not(:last-child)>td:last-child]:pb-3'
                                : ''
                            }`}
                            data-project={item.year && `${section.id}-${index}`}
                            data-open={openProject === `${section.id}-${index}`}
                          >
                            {item.year && (
                              <td className="relative md:w-[7em] w-[calc(15vw-8px)] narrow:block narrow:w-auto whitespace-nowrap align-top">
                                {/* 고른 프로젝트 표시. 연도 왼쪽 빈 곳에 띄워 글자가 밀리지 않음 */}
                                <span
                                  aria-hidden="true"
                                  className="invisible absolute top-0 right-full font-[system-ui] group-hover/project:visible group-has-[:focus-visible]/project:visible group-data-[open=true]/project:visible md:mr-[0.6em]"
                                >
                                  ❯
                                </span>
                                {item.year}
                              </td>
                            )}
                            <td
                              className={`align-top narrow:block ${
                                item.year
                                  ? 'narrow:pl-[calc(15vw-8px)]'
                                  : 'max-md:pl-[calc(15vw-8px)]'
                              }`}
                            >
                              {item.video ? (
                                <ProjectVideo
                                  src={item.video}
                                  poster={item.image}
                                  open={
                                    lang === code &&
                                    openProject === `${section.id}-${index}`
                                  }
                                />
                              ) : (
                                item.image && (
                                  <ProjectImage
                                    src={item.image}
                                    ratio={item.ratio}
                                    multiply={item.multiply}
                                  />
                                )
                              )}
                              <h3 className="inline-block">
                                {item.titleHref ? (
                                  <WorkLink
                                    href={item.titleHref}
                                    whole={section.id === 'works'}
                                  >
                                    {keepLastWord(item[code].title)}
                                  </WorkLink>
                                ) : (
                                  keepLastWord(item[code].title)
                                )}
                              </h3>
                              <p>
                                {item.href ? (
                                  <WorkLink href={item.href}>
                                    {keepLastWord(item[code].description)}
                                  </WorkLink>
                                ) : (
                                  keepLastWord(item[code].description)
                                )}
                              </p>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </section>
                ))}
              </div>
            ))}
          </div>

          <footer
            lang="en"
            className="mt-[10vh] -mr-2 pb-4 md:pb-8"
          >
            <p>
              <span className="font-[system-ui]">©</span>{' '}
              <span suppressHydrationWarning>
                {currentTime.slice(0, 4) || new Date().getFullYear()}
              </span>
              . ajangeunajang. All rights reserved.
            </p>
            <p>
              Inquiries <span className="font-[system-ui]">☞</span>{' '}
              ajangeunajang@gmail.com
            </p>
            <p>
              Design and Developed by{' '}
              <a
                href="https://www.ajangeunajang.com/"
                className="border-b border-dotted pb-px"
              >
                Euna Jang
              </a>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
