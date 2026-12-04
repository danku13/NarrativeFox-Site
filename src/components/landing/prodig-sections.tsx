import type { CSSProperties } from "react";
import { PdReveal, PdRevealFigure } from "@/components/landing/prodig-reveal";
import "./prodig.css";
import {
  PD_AUDIENCE,
  PD_COMPARE,
  PD_FAQ,
  PD_FAQ_HEADER,
  PD_FINAL_CTA,
  PD_FOOTER,
  PD_HEADER,
  PD_HERO,
  PD_PATH,
  PD_RHYTHM,
  PD_TARIFFS,
} from "@/lib/content/prodig-content";

/*
  Секции главной страницы в визуальном языке ProDIG.
  Портированы из согласованного превью narrativefox-prodig-preview.html
  (этап 5 + финальная правка). Разметка повторяет превью один в один,
  стили живут в prodig.css со скоупом .nf-pd.
*/

function delayStyle(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

function externalAttrs(external?: boolean) {
  return external ? { target: "_blank", rel: "noopener" } : {};
}

/* Липкая шапка: логотип, якорная навигация и кнопка на форму регистрации. */
export function PdHeader() {
  return (
    <header className="top">
      <div className="shell bar">
        <a className="brand" href="#main" aria-label={PD_HEADER.brandAria}>
          {PD_HEADER.brand}
          <span>{PD_HEADER.brandAccent}</span>
        </a>
        <nav aria-label="Навигация">
          {PD_HEADER.nav.map((item) => (
            <a key={item.href} className="desktop" href={item.href}>
              {item.label}
            </a>
          ))}
          <a
            className="btn small"
            href={PD_HEADER.cta.href}
            {...externalAttrs(PD_HEADER.cta.external)}
          >
            {PD_HEADER.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}

/* Первый экран: кикер, слоган с brush-подсветкой, CTA и микро-факты пилота. */
export function PdHero() {
  return (
    <section className="hero dark">
      <div className="shell hero-copy">
        <p className="kicker">{PD_HERO.kicker}</p>
        <h1>
          {PD_HERO.h1} <mark className="brush">{PD_HERO.h1Accent}</mark>
        </h1>
        <p className="lead">{PD_HERO.lead}</p>
        <div className="hero-actions">
          <a
            className="btn"
            href={PD_HERO.ctaPrimary.href}
            {...externalAttrs(PD_HERO.ctaPrimary.external)}
          >
            {PD_HERO.ctaPrimary.label}
          </a>
          <a className="ghost" href={PD_HERO.ctaSecondary.href}>
            {PD_HERO.ctaSecondary.label}
          </a>
        </div>
        <div className="chips">
          {PD_HERO.chips.map((chip) => (
            <a key={chip.label} href={chip.href}>
              {chip.label}
            </a>
          ))}
        </div>
        <p className="chips-cap">{PD_HERO.chipsCaption}</p>
        <p className="micro">{PD_HERO.micro}</p>
      </div>
    </section>
  );
}

/* Сетка одного календаря на 28 дней: день с постом несёт задержку --d. */
function CalGrid({ days, ariaLabel }: { days: Record<number, number>; ariaLabel: string }) {
  return (
    <div className="cal-grid" role="img" aria-label={ariaLabel}>
      {Array.from({ length: 28 }, (_, index) => {
        const day = index + 1;
        const delay = days[day];
        return delay === undefined ? (
          <span key={day} className="d" />
        ) : (
          <span key={day} className="d on" style={delayStyle(delay)} />
        );
      })}
    </div>
  );
}

function CalArticle({
  variant,
  title,
  tag,
  ariaLabel,
  days,
  summary,
}: {
  variant: string;
  title: string;
  tag: string;
  ariaLabel: string;
  days: Record<number, number>;
  summary: string;
}) {
  const headingId = `cal-${variant}-t`;
  return (
    <article className={`cal cal-${variant}`} aria-labelledby={headingId}>
      <div className="cal-head">
        <h3 id={headingId}>{title}</h3>
        <p className="cal-tag">{tag}</p>
      </div>
      <div className="cal-week" aria-hidden="true">
        {PD_RHYTHM.weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <CalGrid days={days} ariaLabel={ariaLabel} />
      <p className="cal-sum">{summary}</p>
    </article>
  );
}

/* Демо-блок: два календаря на 4 недели, ритм всплесками против расписания. */
export function PdRhythm() {
  return (
    <section className="section dark" id="demo">
      <div className="shell">
        <div className="head">
          <p className="kicker">{PD_RHYTHM.kicker}</p>
          <h2>{PD_RHYTHM.title}</h2>
          <p className="lead">{PD_RHYTHM.lead}</p>
        </div>
        <PdReveal className="cals">
          <CalArticle variant="self" {...PD_RHYTHM.self} />
          <CalArticle variant="nf" {...PD_RHYTHM.nf} />
        </PdReveal>
        <p className="caption">{PD_RHYTHM.caption}</p>
      </div>
    </section>
  );
}

/* Карта пути: материал, база фактов, утверждение и три маршрута выхода. */
export function PdPath() {
  return (
    <section className="section" id="path">
      <div className="shell">
        <div className="head">
          <p className="kicker">{PD_PATH.kicker}</p>
          <h2>{PD_PATH.title}</h2>
          <p className="lead">{PD_PATH.lead}</p>
        </div>
        <PdRevealFigure className="map" ariaLabel={PD_PATH.mapAriaLabel}>
          <div className="node">
            {PD_PATH.inputNode.title}
            <small>{PD_PATH.inputNode.sub}</small>
          </div>
          <span className="wire" aria-hidden="true" style={delayStyle(PD_PATH.wireDelays[0])} />
          <div className="node kit" style={delayStyle(PD_PATH.kitNode.delay)}>
            {PD_PATH.kitNode.title}
            <small>{PD_PATH.kitNode.sub}</small>
          </div>
          <span className="wire" aria-hidden="true" style={delayStyle(PD_PATH.wireDelays[1])} />
          <div className="node product" style={delayStyle(PD_PATH.productNode.delay)}>
            {PD_PATH.productNode.title}
            <small>{PD_PATH.productNode.sub}</small>
          </div>
          <span className="wire" aria-hidden="true" style={delayStyle(PD_PATH.wireDelays[2])} />
          <div className="fork" aria-hidden="true" />
          <ul className="routes">
            {PD_PATH.routes.map((route) => (
              <li key={route.label} className="node" style={delayStyle(route.delay)}>
                {route.label}
              </li>
            ))}
          </ul>
        </PdRevealFigure>
        <ol className="steps">
          {PD_PATH.steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              {step.text}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Две карточки аудитории и честное «кому не подойдёт». */
export function PdAudience() {
  return (
    <section className="section" id="who">
      <div className="shell">
        <div className="head">
          <p className="kicker">{PD_AUDIENCE.kicker}</p>
          <h2>{PD_AUDIENCE.title}</h2>
          <p className="lead">{PD_AUDIENCE.lead}</p>
        </div>
        <div className="grid two jobs">
          {PD_AUDIENCE.cards.map((card) => (
            <article className="card" key={card.title}>
              <p className="tag">{card.tag}</p>
              <h3>{card.title}</h3>
              <p>{card.summary}</p>
              <ul className="points">
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="note">{PD_AUDIENCE.note}</p>
      </div>
    </section>
  );
}

/* Сравнение «Сейчас / С NarrativeFox»: вечера, ритм, тексты. */
export function PdCompare() {
  return (
    <section className="section alt" id="compare">
      <div className="shell">
        <div className="head">
          <p className="kicker">{PD_COMPARE.kicker}</p>
          <h2>{PD_COMPARE.title}</h2>
          <p className="lead">{PD_COMPARE.lead}</p>
        </div>
        <div className="compare">
          <div className="row headrow">
            {PD_COMPARE.headRow.map((cell, index) =>
              index === 0 ? (
                <b key={cell}>{cell}</b>
              ) : (
                <p key={cell}>{cell}</p>
              )
            )}
          </div>
          {PD_COMPARE.rows.map((row) => (
            <div className="row" key={row.situation}>
              <b>{row.situation}</b>
              <p>
                <strong>{row.now.strong}</strong>
                {row.now.text}
              </p>
              <p>
                <strong>{row.nf.strong}</strong>
                {row.nf.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Пилот 990 ₽, тарифная матрица и общий состав всех тарифов. */
export function PdTariffs() {
  return (
    <section className="section dark" id="tariffs">
      <div className="shell">
        <div className="head">
          <p className="kicker">{PD_TARIFFS.kicker}</p>
          <h2>{PD_TARIFFS.title}</h2>
          <p className="lead">{PD_TARIFFS.lead}</p>
        </div>
        <div className="panel pilot">
          <div className="pilot-main">
            <p className="pbadge">{PD_TARIFFS.pilot.badge}</p>
            <h3>{PD_TARIFFS.pilot.title}</h3>
            <ul className="terms">
              {PD_TARIFFS.pilot.terms.map((term) => (
                <li key={term.term}>
                  <strong>{term.term}</strong>
                  <span>{term.desc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="pilot-side">
            <p className="price">{PD_TARIFFS.pilot.price}</p>
            <p className="price-note">{PD_TARIFFS.pilot.priceNote}</p>
            <a
              className="btn"
              href={PD_TARIFFS.pilot.ctaPrimary.href}
              {...externalAttrs(PD_TARIFFS.pilot.ctaPrimary.external)}
            >
              {PD_TARIFFS.pilot.ctaPrimary.label}
            </a>
            <a
              className="ghost"
              href={PD_TARIFFS.pilot.ctaSecondary.href}
              {...externalAttrs(PD_TARIFFS.pilot.ctaSecondary.external)}
            >
              {PD_TARIFFS.pilot.ctaSecondary.label}
            </a>
          </div>
        </div>
        <div className="tiers">
          {PD_TARIFFS.plans.map((plan) => (
            <article className={`plan${plan.featured ? " featured" : ""}`} key={plan.name}>
              <h3>{plan.name}</h3>
              <p className="for">{plan.for}</p>
              <p className="price">
                {plan.price}
                <small> / мес</small>
              </p>
              <ul className="limits">
                {plan.limits.map((limit) => (
                  <li key={limit.label}>
                    <span>{limit.label}</span>
                    <b>{limit.value}</b>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="panel inc">
          <p className="inc-title">{PD_TARIFFS.included.title}</p>
          <ul className="checks">
            {PD_TARIFFS.included.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <p className="tnote">{PD_TARIFFS.note}</p>
      </div>
    </section>
  );
}

/* Пять вопросов перед пилотом. */
export function PdFaq() {
  return (
    <section className="section" id="faq">
      <div className="shell">
        <div className="head">
          <p className="kicker">{PD_FAQ_HEADER.kicker}</p>
          <h2>{PD_FAQ_HEADER.title}</h2>
        </div>
        <div className="faq">
          {PD_FAQ.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Финальный призыв на пилот за 990 ₽. */
export function PdCta() {
  return (
    <section className="section alt" id="cta">
      <div className="shell cta-box">
        <p className="kicker">{PD_FINAL_CTA.kicker}</p>
        <h2>
          {PD_FINAL_CTA.title} <mark className="brush">{PD_FINAL_CTA.titleAccent}</mark>
        </h2>
        <p className="lead">{PD_FINAL_CTA.lead}</p>
        <a
          className="btn"
          href={PD_FINAL_CTA.ctaPrimary.href}
          {...externalAttrs(PD_FINAL_CTA.ctaPrimary.external)}
        >
          {PD_FINAL_CTA.ctaPrimary.label}
        </a>
        <p className="micro">
          Или сначала{" "}
          <a
            className="ghost warm"
            href={PD_FINAL_CTA.microLink.href}
            {...externalAttrs(PD_FINAL_CTA.microLink.external)}
          >
            {PD_FINAL_CTA.microLink.label}
          </a>
          , без оплаты. Охваты заранее не обещаем.
        </p>
      </div>
    </section>
  );
}

/* Подвал: логотип, навигация по якорям и дисклеймер охватов. */
export function PdFooter() {
  return (
    <footer>
      <div className="shell footer">
        <a className="brand" href="#main">
          {PD_FOOTER.brand}
          <span>{PD_FOOTER.brandAccent}</span>
        </a>
        <span>{PD_FOOTER.tagline}</span>
        <nav aria-label="Навигация в подвале">
          {PD_FOOTER.nav.map((item) => (
            <a key={item.label} href={item.href} {...externalAttrs(item.external)}>
              {item.label}
            </a>
          ))}
        </nav>
        <p className="fine">{PD_FOOTER.fine}</p>
      </div>
    </footer>
  );
}
