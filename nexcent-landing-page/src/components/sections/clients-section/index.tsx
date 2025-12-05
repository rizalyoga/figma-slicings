import ClientLogo1 from "/assets/illustrations/clients-logo/client-logo-1.svg";
import ClientLogo2 from "/assets/illustrations/clients-logo/client-logo-2.svg";
import ClientLogo3 from "/assets/illustrations/clients-logo/client-logo-3.svg";
import ClientLogo4 from "/assets/illustrations/clients-logo/client-logo-4.svg";
import ClientLogo5 from "/assets/illustrations/clients-logo/client-logo-5.svg";
import ClientLogo6 from "/assets/illustrations/clients-logo/client-logo-6.svg";

const ClientSection = () => {
  return (
    <section id="client-section">
      <div className="section-wrapper ">
        <h2 className="text-xl-headline text-neutral-d_grey text-center font-semibold">
          Our Clients
        </h2>
        <p className="my-2 text-base-body text-neutral-grey text-center">
          We have been working with some Fortune 500+ clients
        </p>

        <div className="my-4 flex justify-between items-center">
          <img src={ClientLogo1} alt="client-logo" className="py-[25px]" />
          <img src={ClientLogo2} alt="client-logo" className="py-[25px]" />
          <img src={ClientLogo3} alt="client-logo" className="py-[25px]" />
          <img src={ClientLogo4} alt="client-logo" className="py-[25px]" />
          <img src={ClientLogo5} alt="client-logo" className="py-[25px]" />
          <img src={ClientLogo6} alt="client-logo" className="py-[25px]" />
          <img src={ClientLogo3} alt="client-logo" className="py-[25px]" />
        </div>
      </div>
    </section>
  );
};

export default ClientSection;
