import type { Metadata } from "next";
import { PageAnalytics } from "@/components/landing/page-analytics";
import { LegacyForRedirect } from "@/components/landing/legacy-redirect";
import { PD_HEADER } from "@/lib/content/prodig-content";
import {
  PdAudience,
  PdCompare,
  PdCta,
  PdFaq,
  PdFooter,
  PdHeader,
  PdHero,
  PdPath,
  PdRhythm,
  PdTariffs,
} from "@/components/landing/prodig-sections";

/*
  Главная NarrativeFox в визуальном языке ProDIG (редизайн 2026-12):
  герой -> демо «Что меняется в твоём ритме» -> карта пути -> аудитории ->
  сравнение «Сейчас / С NarrativeFox» -> пилот и тарифы -> FAQ -> финальный
  призыв. Все CTA ведут на форму регистрации, регистр «ты».
  Разметка секций: prodig-sections.tsx, стили: prodig.css (скоуп .nf-pd),
  анимации по скроллу: prodig-reveal.tsx.
*/

const TITLE = "NarrativeFox: публикуйся регулярно, сохраняя свой голос";
const DESCRIPTION =
  "NarrativeFox работает как твой контент-маркетолог: превращает голосовые и заметки в черновики для площадок и держит расписание. Пилот 990 ₽ за 2 недели, без автопродления.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
  },
};

export default function HomePage() {
  return (
    <div className="nf-pd">
      <LegacyForRedirect />
      <a className="skip" href="#main">
        {PD_HEADER.skip}
      </a>
      <PdHeader />
      <PageAnalytics page="/" />
      <main id="main">
        <PdHero />
        <PdRhythm />
        <PdPath />
        <PdAudience />
        <PdCompare />
        <PdTariffs />
        <PdFaq />
        <PdCta />
      </main>
      <PdFooter />
    </div>
  );
}
