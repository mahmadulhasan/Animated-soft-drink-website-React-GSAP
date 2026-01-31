import { useRef } from "react";
import { flavorlists } from "../constants";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const FlavorSlider = () => {
  const sliderRef = useRef();
  const isTablet = window.innerWidth <= 1024;
  const islg = window.innerWidth >= 1024;

  useGSAP(() => {
    const slider = sliderRef.current;

    const scrollAmount = slider.scrollWidth - window.innerWidth;

    gsap.to(slider, {
      x: -scrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: () => `+=${scrollAmount}`,
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });
  });

  return (
    <div ref={sliderRef} className="slider-wrapper">
      <div className="flavors">
        {flavorlists.map((flavor) => (
          <div
            key={flavor.name}
            className={`relative z-30 lg:w-[50vw] w-96 lg:h-[70vh] md:w-[90vw] md:h-[50vh] h-80 flex-none ${flavor.rotation}`}
          >
            <img
              src={`/images/${flavor.color}-bg.svg`}
              alt=""
              className="absolute bottom-0"
            />

            <img
              src={`/images/${flavor.color}-drink.webp`}
              alt=""
              className="drinks"
            />

            <img
              src={`/images/${flavor.color}-elements.webp`}
              alt=""
              className="elements"
            />

            <h1>{flavor.name}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlavorSlider;
