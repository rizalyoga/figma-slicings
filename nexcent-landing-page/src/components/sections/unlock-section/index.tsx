import UnlockIllustration from "/assets/illustrations/unlock-illustration.svg";
import PrimaryBtn from "../../shares/buttons/primary-btn";

const UnlockSection = () => {
  return (
    <section id="unlock-section">
      <div className="section-wrapper flex items-center gap-12">
        <img src={UnlockIllustration} alt="unlock-illustration" />
        <article className="">
          <div className="max-w-[601px]">
            <h2 className="text-neutral-d_grey text-xl-headline font-semibold leading-11">
              The unseen of spending three years at Pixelgrade
            </h2>
            <p className="text-sm-body text-neutral-grey my-4 ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
              amet justo ipsum. Sed accumsan quam vitae est varius fringilla.
              Pellentesque placerat vestibulum lorem sed porta. Nullam mattis
              tristique iaculis. Nullam pulvinar sit amet risus pretium auctor.
              Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec
              elementum pulvinar odio.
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

export default UnlockSection;
