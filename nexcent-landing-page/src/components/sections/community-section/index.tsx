import BenefitIcon1 from "/assets/illustrations/benefit-icons/benefit-icon-1.svg";
import BenefitIcon2 from "/assets/illustrations/benefit-icons/benefit-icon-2.svg";
import BenefitIcon3 from "/assets/illustrations/benefit-icons/benefit-icon-3.svg";

const CommunitySection = () => {
  return (
    <section id="community-section">
      <div className="section-wrapper">
        <h2 className="text-xl-headline text-neutral-d_grey font-semibold text-center">
          Manage your entire community in a single system
        </h2>
        <p className="text-neutral-grey text-base-body text-center my-2">
          Who is Nextcent suitable for?
        </p>

        <div className="my-4 grid grid-cols-3 gap-32">
          {/* benefit-1 */}
          <div className="flex justify-center items-center flex-col max-w-[299px] py-6 px-4 shadow">
            <span>
              <img
                src={BenefitIcon1}
                alt="logo-benefit"
                className="mx-auto leading-9 mb-2"
              />
              <h3 className="text-lg-headline text-neutral-d_grey font-semibold text-center my-2">
                Membership Organisations
              </h3>
            </span>
            <p className="text-center text-sm-body text-neutral-grey px-2">
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>

          {/* benefit-2 */}
          <div className="flex justify-center items-center flex-col max-w-[299px] py-6 px-4 shadow">
            <span>
              <img
                src={BenefitIcon2}
                alt="logo-benefit"
                className="mx-auto leading-9 mb-2"
              />
              <h3 className="text-lg-headline text-neutral-d_grey font-semibold text-center my-2">
                National Associations
              </h3>
            </span>
            <p className="text-center text-sm-body text-neutral-grey px-2">
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>

          {/* benefit-3 */}
          <div className="flex justify-center items-center flex-col max-w-[299px] py-6 px-4 shadow">
            <span>
              <img
                src={BenefitIcon3}
                alt="logo-benefit"
                className="mx-auto leading-9 mb-2"
              />
              <h3 className="text-lg-headline text-neutral-d_grey font-semibold text-center my-2">
                Clubs And Groups
              </h3>
            </span>
            <p className="text-center text-sm-body text-neutral-grey px-2">
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
