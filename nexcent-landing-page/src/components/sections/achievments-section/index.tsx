import ClubsIcon from "/assets/illustrations/achievement-icons/clubs-icon.png";
import PaymentsIcon from "/assets/illustrations/achievement-icons/payments-icon.svg";
import EventsIcon from "/assets/illustrations/achievement-icons/events-icon.svg";
import MembersIcon from "/assets/illustrations/achievement-icons/members-icon.svg";

const AchievementSection = () => {
  return (
    <section id="achievement-section" className="bg-neutral-silver py-16">
      <div className="section-wrapper">
        <div className="flex items-center justify-between">
          <span>
            <h2 className="font-semibold text-neutral-d_grey text-xl-headline leading-11">
              Helping a local <br />
              <span className="text-primary">business reinvent itself</span>
            </h2>
            <p className="text-base-body text-gray-900 my-2">
              We reached here with our hard work and dedication
            </p>
          </span>

          <div className="numbers grid grid-cols-2 gap-10">
            <div className="flex items-center gap-4 w-3xs">
              <img src={MembersIcon} alt="icons-desc" />
              <div>
                <h3 className="text-lg-headline text-neutral-d_grey font-bold leading-9">
                  2,245,341
                </h3>
                <p className="text-neutral-grey text-base-body">Members</p>
              </div>
            </div>
            <div className="flex items-center gap-4 w-3xs">
              <img src={ClubsIcon} alt="icons-desc" />
              <div>
                <h3 className="text-lg-headline text-neutral-d_grey font-bold leading-9">
                  46,328
                </h3>
                <p className="text-neutral-grey text-base-body">Clubs</p>
              </div>
            </div>
            <div className="flex items-center gap-4 w-3xs">
              <img src={EventsIcon} alt="icons-desc" />
              <div>
                <h3 className="text-lg-headline text-neutral-d_grey font-bold leading-9">
                  828,867
                </h3>
                <p className="text-neutral-grey text-base-body">
                  Event Bookings
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 w-3xs">
              <img src={PaymentsIcon} alt="icons-desc" />
              <div>
                <h3 className="text-lg-headline text-neutral-d_grey font-bold leading-9">
                  1,926,436
                </h3>
                <p className="text-neutral-grey text-base-body">Payments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementSection;
