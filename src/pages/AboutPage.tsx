import './AboutPage.css';

const architectureFeatures = [
  {
    id: '01',
    title: 'URL-driven state',
    description: 'Search, pagination and selected characters are reflected in the URL.',
  },
  {
    id: '02',
    title: 'Nested routing',
    description: 'Shared layouts and nested routes keep navigation consistent.',
  },
  {
    id: '03',
    title: 'API integration',
    description: 'Character data is loaded dynamically from the Rick and Morty API.',
  },
];
export function AboutPage() {
  return (
    <div className="about">
      <section className="about__hero">
        <p className="about__eyebrow">Behind the project</p>

        <h1 className="about__title">
          A catalog where
          <br />
          the URL is the <span>state.</span>
        </h1>

        <p className="about__description">
          This character catalog was developed as part of the RS School React course to explore
          client-side routing, API integration, and modern React development with TypeScript.
        </p>
      </section>
      <section className="about__architecture">
        <div className="about__grid">
          {architectureFeatures.map((feature) => (
            <article key={feature.id} className="about__card">
              <span>{feature.id}</span>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
