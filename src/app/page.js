'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';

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

// 테이블 데이터를 객체 배열로 정리
const tableData = [
  {
    year: '2026',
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

export default function Home() {
  const [currentTime, setCurrentTime] = useState('');
  const [lang, setLang] = useState('en');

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
    <div>
      <main className="ml-[15vw] mr-2 relative">
        {/* 두 언어를 같은 자리에 겹쳐 두어, 전환해도 아래 위치가 움직이지 않게 함 */}
        <div className="md:max-w-1/3 grid grid-cols-1">
          {LANGUAGES.map(({ code }) => (
            <div
              key={code}
              lang={code}
              className={`[grid-area:1/1] ${
                code === 'ko' ? 'max-w-[85%]' : ''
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
                  <Link
                    key={part.href}
                    href={part.href}
                    target="_blank"
                    className="group"
                  >
                    <span className="dotted-hover">
                      {part.label}
                    </span>
                    {'\u00A0'}
                    <span aria-hidden="true" className="font-[system-ui]">
                      {'↗\uFE0E'}
                    </span>
                  </Link>
                )
              )}
            </div>
          ))}
        </div>

        <div className="mt-8">{currentTime}</div>

        <ul className="mt-[40vh] flex gap-20">
          <Link href="https://www.instagram.com/ajangeunajang/" target="_blank">
            Instagram
          </Link>
          <Link href="https://cooperativeblue.kr" target="_blank">
            Design
          </Link>
          <li className="flex flex-col items-start">
            {LANGUAGES.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => changeLang(code)}
                className="cursor-pointer whitespace-nowrap"
              >
                <span
                  aria-hidden="true"
                  className={`font-[system-ui] ${
                    lang === code ? '' : 'invisible'
                  }`}
                >
                  ❯
                </span>{' '}
                {label}
              </button>
            ))}
          </li>
        </ul>
        <div className="mt-[5vh] grid grid-cols-1">
          {LANGUAGES.map(({ code }) => (
            <table
              key={code}
              lang={code}
              className={`[grid-area:1/1] self-start justify-self-start md:ml-[30vw] ml-[20vw] border-collapse ${
                lang === code ? '' : 'invisible'
              }`}
            >
              <tbody>
                {tableData.map((item, index) => (
                  <tr key={index} className="h-auto border-b-12 border-white">
                    <td className="md:w-[10em] w-[3.5em] align-top">
                      {item.year}
                    </td>
                    <td className="align-top">
                      <h3 className="inline-block">{item[code].title}</h3>
                      <p>{item[code].description}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </main>
    </div>
  );
}
