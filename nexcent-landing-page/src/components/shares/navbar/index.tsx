import logo from "/assets/nexcent-logo.svg";
import PrimaryBtn from "../buttons/primary-btn";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center max-w-[1215px] mx-auto h-[84px]">
      <img src={logo} alt="logo" />
      <ul className="flex items-center gap-[50px] text-base-body">
        <li className="text-primary hover:text-tint-2 transition duration-300">
          <a href="#home">Home</a>
        </li>
        <li className="hover:text-tint-2 transition duration-300">
          <a href="#service">Service</a>
        </li>
        <li className="hover:text-tint-2 transition duration-300">
          <a href="#feature">Feature</a>
        </li>
        <li className="hover:text-tint-2 transition duration-300">
          <a href="#product">Product</a>
        </li>
        <li className="hover:text-tint-2 transition duration-300">
          <a href="#testimonial">Testimonial</a>
        </li>
        <li className="hover:text-tint-2 transition duration-300">
          <a href="#faq">FAQ</a>
        </li>
      </ul>

      <div className="action flex gap-3.5 ">
        <button className="text-sm-body text-primary px-5 py-2.5 cursor-pointer hover:bg-tint-5 rounded-md transition duration-300">
          Login
        </button>
        {/* <button className="">Sign up</button> */}
        <PrimaryBtn name="Sign up" styles="text-sm-body text-white " />
      </div>
    </nav>
  );
};

export default Navbar;
