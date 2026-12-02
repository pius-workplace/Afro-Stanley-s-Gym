import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
}) {
  return (
    <section
      className="page-hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(8,15,10,.94), rgba(8,15,10,.5)), url("${image}")`,
      }}
    >
      <div className="wrap page-hero-content">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{text}</p>
        </Reveal>
      </div>
    </section>
  );
}
