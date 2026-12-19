export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__inner">
        <div className="hero__text">
          <h1 className="hero__title">
            Histon Songbirds{' '}
            <span className="hero__title-sep" aria-hidden="true">
              |
            </span>{' '}
            <span className="hero__title-sub">Community Singing Circles</span>
          </h1>
        </div>

        <div className="hero__media">
          <img
            src="/images/communitylogo.png"
            alt="Histon Songbirds, Community Singing Circles: a songbird singing on a leafy wreath"
            width="900"
            height="720"
            loading="eager"
          />
        </div>
      </div>
    </section>
  )
}
