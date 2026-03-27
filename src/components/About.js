import { MotionSection } from "./MotionSection";
import { about } from "../data/siteContent";

export function About() {
  return (
    <MotionSection className="section about" id="about">
      <div className="container">
        <h2 className="section__title">About us</h2>
        <div className="about__grid">
          <article className="about__block">
            <h3>{about.laundry.title}</h3>
            <p>{about.laundry.body}</p>
          </article>
          <article className="about__block about__block--accent">
            <h3>{about.industrial.title}</h3>
            <p>{about.industrial.body}</p>
          </article>
        </div>
      </div>
    </MotionSection>
  );
}
