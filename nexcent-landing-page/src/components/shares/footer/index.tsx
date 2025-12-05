import Logo from "/assets/Logo-footer.svg";
import InstagramIcon from "/assets/illustrations/social-icons/ig-icon.svg";
import DribbleIcon from "/assets/illustrations/social-icons/dribble-icon.svg";
import TwitterIcon from "/assets/illustrations/social-icons/twitter-icon.svg";
import YoutubeIcon from "/assets/illustrations/social-icons/yt-icon.svg";
import SendIcon from "/assets/illustrations/social-icons/send-icon.svg";

const Footer = () => {
  return (
    <section id="footer" className="bg-neutral-black py-16">
      <div className="section-wrapper flex gap-32">
        <div className="company-info">
          <img src={Logo} alt="logo-company" />
          <p className="mt-10 text-neutral-silver text-sm-body">
            Copyright © 2020 Landify UI Kit.
          </p>
          <p className="py-2 text-neutral-silver text-sm-body">
            All rights reserved
          </p>
          <div className="mt-10 flex gap-4">
            <img src={InstagramIcon} alt="instagram-icon" />
            <img src={DribbleIcon} alt="dribble-icon" />
            <img src={TwitterIcon} alt="twitter-icon" />
            <img src={YoutubeIcon} alt="youtube-icon" />
          </div>
        </div>
        <div className="links grid grid-cols-3 gap-[30px]">
          {/* Company */}
          <div>
            <h4 className="text-white text-base-headline font-semibold">
              Company
            </h4>
            <ul className="grid gap-3 mt-6 text-white text-sm-body">
              <li>
                <a href="#" className="hover:text-neutral-l_grey">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-l_grey">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-l_grey">
                  Contact us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-l_grey">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-l_grey">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>
          {/* Support */}
          <div>
            <h4 className="text-white text-base-headline font-semibold">
              Support
            </h4>
            <ul className="grid gap-3 mt-6 text-white text-sm-body">
              <li>
                <a href="#" className="hover:text-neutral-l_grey">
                  Help center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-l_grey">
                  Terms of service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-l_grey">
                  Legal
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-l_grey">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-l_grey">
                  Status
                </a>
              </li>
            </ul>
          </div>
          {/* Stay Update */}
          <div>
            <h4 className="text-white text-base-headline font-semibold">
              Stay up to date
            </h4>
            <div className="relative">
              <input
                placeholder="Your email address"
                className="mt-6 placeholder:text-gray-300 bg-[#56585D] py-2.5 px-3 rounded-lg text-white"
              />
              <img
                src={SendIcon}
                alt="send-email-icon"
                className="absolute right-0 -mt-8"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
