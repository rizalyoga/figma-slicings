import PrimaryBtn from "../../shares/buttons/primary-btn";
import HeroIllustration from "/assets/illustrations/hero-illustration.svg";

const HeroSection = () => {
  return (
    <section id="hero-section">
      <div className="section-wrapper my-24 flex items-center justify-between">
        {/* left-content */}
        <div>
          <h1 className="text-2xl-headline text-neutral-d_grey font-semibold leading-[76px]">
            Lessons and insight <br />{" "}
            <span className="text-primary"> from 8 years</span>
          </h1>
          <p className="text-base-body text-neutral-grey my-4">
            Where to grow your business as a photographer: site or social media?
          </p>
          <PrimaryBtn
            name="Register"
            styles="text-white my-4 px-4 py-3.5 rounded-4"
          />
        </div>
        {/* right-content */}
        <div className="h-[407px] w-[391px]">
          <img src={HeroIllustration} alt="ilustration-hero" />
        </div>
      </div>
      <div className="dots flex justify-center items-center gap-2">
        <div className="h-2.5 w-2.5 bg-primary rounded-full hover:border-2 hover:border-neutral-grey-blue"></div>
        <div className="h-2.5 w-2.5 bg-tint-4 rounded-full hover:border-2 hover:border-neutral-grey-blue"></div>
        <div className="h-2.5 w-2.5 bg-tint-4 rounded-full hover:border-2 hover:border-neutral-grey-blue"></div>
      </div>
    </section>
  );
};

export default HeroSection;
