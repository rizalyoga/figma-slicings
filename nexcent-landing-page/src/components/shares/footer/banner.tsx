import PrimaryBtn from "../buttons/primary-btn";

const BannerSection = () => {
  return (
    <section id="footer-banner-section" className="mt-24">
      <div className="section-wrapper py-8 flex justify-center items-center flex-col">
        <h1 className="text-2xl-headline text-center font-semibold text-neutral-black leading-[76px] ">
          Pellentesque suscipit <br /> fringilla libero eu.
        </h1>
        <PrimaryBtn
          name="Get a Demo"
          styles="py-3.5 px-8 rounded-sm text-white mx-auto mt-8"
        />
      </div>
    </section>
  );
};

export default BannerSection;
