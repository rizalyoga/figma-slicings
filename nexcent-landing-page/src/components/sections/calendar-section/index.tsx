import PrimaryBtn from "../../shares/buttons/primary-btn";
import CalendarIllustration from "/assets/illustrations/calendar-illustration.svg";

const CalendarSection = () => {
  return (
    <section id="calendar-section">
      <div className="section-wrapper flex items-center gap-12">
        <img src={CalendarIllustration} alt="unlock-illustration" />
        <article className="">
          <div className="max-w-[601px]">
            <h2 className="text-neutral-d_grey text-xl-headline font-semibold leading-11">
              How to design your site footer like we did
            </h2>
            <p className="text-sm-body text-neutral-grey my-4 ">
              Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
              augue nec tincidunt molestie, massa nunc varius arcu, at
              scelerisque elit erat a magna. Donec quis erat at libero ultrices
              mollis. In hac habitasse platea dictumst. Vivamus vehicula leo
              dui, at porta nisi facilisis finibus. In euismod augue vitae nisi
              ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla
              commodo faucibus efficitur quis massa. Praesent felis est, finibus
              et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus
              ipsum id gravida.
            </p>
          </div>
          <PrimaryBtn
            name="Learn More"
            styles="text-white text-base-body px-8 py-3.5 rounded-sm mt-4"
          />
        </article>
      </div>
    </section>
  );
};

export default CalendarSection;
