import TeslaImg from "/assets/tesla.png";
import ClientLogo1 from "/assets/illustrations/clients-logo/client-logo-1.svg";
import ClientLogo2 from "/assets/illustrations/clients-logo/client-logo-2.svg";
import ClientLogo3 from "/assets/illustrations/clients-logo/client-logo-3.svg";
import ClientLogo4 from "/assets/illustrations/clients-logo/client-logo-4.svg";
import ClientLogo5 from "/assets/illustrations/clients-logo/client-logo-5.svg";
import ClientLogo6 from "/assets/illustrations/clients-logo/client-logo-6.svg";

const CustomerSection = () => {
  return (
    <section id="customer-section" className="bg-neutral-silver py-8">
      <div className="section-wrapper flex items-center justify-between">
        <img src={TeslaImg} alt="tesla-illustration" />
        <div className="max-w-[748px]">
          <article>
            <p className="text-neutral-grey mb-4">
              Maecenas dignissim justo eget nulla rutrum molestie. Maecenas
              lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu
              enim metus. Vivamus sed libero ornare, tristique quam in, gravida
              enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet
              elit at ligula molestie, nec molestie mi blandit. Suspendisse
              cursus tellus sed augue ultrices, quis tristique nulla sodales.
              Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse
              potenti. Quisque malesuada enim sapien, vitae placerat ante
              feugiat eget. Quisque vulputate odio neque, eget efficitur libero
              condimentum id. Curabitur id nibh id sem dignissim finibus ac sit
              amet magna.
            </p>
            <h4 className="text-base-headlinee text-primary font-semibold my-2">
              Tim Smith
            </h4>
            <h2 className="text-base-body text-neutral-l_grey">
              British Dragon Boat Racing Association
            </h2>
          </article>
          <div className="mt-8 flex items-center gap-8">
            <div className="flex gap-10">
              <img src={ClientLogo1} alt="customer-icon" />
              <img src={ClientLogo2} alt="customer-icon" />
              <img src={ClientLogo3} alt="customer-icon" />
              <img src={ClientLogo4} alt="customer-icon" />
              <img src={ClientLogo5} alt="customer-icon" />
              <img src={ClientLogo6} alt="customer-icon" />
            </div>
            <a
              href="#"
              className="p-2 text-base-headlinee text-primary font-semibold leading-5 hover:text-tint-1 transition duration-100"
            >
              Meet all customers
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerSection;
