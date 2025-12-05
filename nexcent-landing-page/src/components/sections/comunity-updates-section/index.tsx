import Background1 from "/assets/illustrations/bg-community/bg-1.png";
import Background2 from "/assets/illustrations/bg-community/bg-2.png";
import Background3 from "/assets/illustrations/bg-community/bg-3.png";

const CommunityUpdateSection = () => {
  return (
    <section id="community-update-section">
      <div className="section-wrapper">
        <h2 className="text-neutral-d_grey text-center text-xl-headline font-semibold leading-11 ">
          Caring is the new marketing
        </h2>
        <p className="text-center max-w-[628px] text-base-body text-neutral-grey my-2 mx-auto">
          The Nexcent blog is the best place to read about the latest membership
          insights, trends and more. See who's joining the community, read about
          how our community are increasing their membership income and lot's
          more.
        </p>
        <div className="mt-4 grid grid-cols-3 gap-6">
          {/* item-1 */}
          <article className="relative max-w-[368px] h-[366px] flex justify-center group">
            <img
              src={Background1}
              alt="background image customer"
              className="max-h-[286px] w-full"
            />
            <div className="absolute bg-white rounded-lg p-4 max-w-[317px] grid gap-4 bottom-0 shadow-md shadow-neutral-silver transition duration-300 group-hover:shadow-md group-hover:shadow-neutral-grey">
              <h4 className="text-base-headlinee text-neutral-grey font-semibold leading-7 text-center">
                Creating Streamlined Safeguarding Processes with OneRen
              </h4>
              <a
                href="#"
                className="text-base-headlinee text-center text-primary font-semibold mx-auto p-2 hover:text-tint-1 transition duration-100"
              >
                Readmore
              </a>
            </div>
          </article>
          {/* item-2 */}
          <article className="relative max-w-[368px] h-[366px] flex justify-center group">
            <img
              src={Background2}
              alt="background image customer"
              className="max-h-[286px] w-full"
            />
            <div className="absolute bg-white rounded-lg p-4 max-w-[317px] grid gap-4 bottom-0 shadow-md shadow-neutral-silver transition duration-300 group-hover:shadow-md group-hover:shadow-neutral-grey">
              <h4 className="text-base-headlinee text-neutral-grey font-semibold leading-7 text-center">
                What are your safeguarding responsibilities and how can you
                manage them?
              </h4>
              <a
                href="#"
                className="text-base-headlinee text-center text-primary font-semibold mx-auto p-2 hover:text-tint-1 transition duration-100"
              >
                Readmore
              </a>
            </div>
          </article>
          {/* item-3 */}
          <article className="relative max-w-[368px] h-[366px] flex justify-center group">
            <img
              src={Background3}
              alt="background image customer"
              className="max-h-[286px] w-full"
            />
            <div className="absolute bg-white rounded-lg p-4 max-w-[317px] grid gap-4 bottom-0 shadow-md  shadow-neutral-silver transition duration-300 group-hover:shadow-md group-hover:shadow-neutral-grey">
              <h4 className="text-base-headlinee text-neutral-grey font-semibold leading-7 text-center">
                Revamping the Membership Model with Triathlon <br /> Australia
              </h4>
              <a
                href="#"
                className="text-base-headlinee text-center text-primary font-semibold mx-auto p-2 hover:text-tint-1 transition duration-100"
              >
                Readmore
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default CommunityUpdateSection;
