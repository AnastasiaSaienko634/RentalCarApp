import css from "./Hero.module.css";

const Hero = () => {
  return (
    <div className={css.background}>
      <div>
        <h1 className={css.heroTitle}>Find your perfect rental car</h1>
        <p className={css.descriptionHero}>
          Reliable and budget-friendly rentals for any journey
        </p>
        <button className={css.buttonHero}>View Catalog</button>
      </div>
    </div>
  );
};

export default Hero;
