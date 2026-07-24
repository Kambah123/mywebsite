import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      // Links without data-href (e.g. /films/) navigate normally —
      // only in-page section links get the smooth-scroll treatment.
      if (!element.getAttribute("data-href")) return;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });
    window.addEventListener("resize", () => {
      ScrollSmoother.refresh(true);
    });
  }, []);
  return (
    <>
      <div className="header">
        <a
          href="/#"
          className="navbar-title"
          data-cursor="disable"
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ verticalAlign: "middle" }}
          >
            <path
              d="M12 3Q12 12 3 12Q12 12 12 21Q12 12 21 12Q12 12 12 3Z"
              fill="url(#logo-grad)"
              stroke="#c2a4ff"
              strokeWidth="1"
            />
            <path
              d="M18 14Q18 17 15 17Q18 17 18 20Q18 17 21 17Q18 17 18 14Z"
              fill="#83e8ff"
              opacity="0.8"
            />
            <defs>
              <linearGradient
                id="logo-grad"
                x1="3"
                y1="3"
                x2="21"
                y2="21"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#c2a4ff" />
                <stop offset="1" stopColor="#83e8ff" />
              </linearGradient>
            </defs>
          </svg>
          <span>MUSA</span>
        </a>
        <a
          href="mailto:skamberjob@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          skamberjob@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a href="/films/" data-cursor="disable">
              <HoverLinks text="FILMS" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
