import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

const FlavorTitle = () => {
  useGSAP(() => {
    const firsttext = SplitText.create(".first-text-split", {
      type: "words",
    });
    const secondtext = SplitText.create(".second-text-split", {
      type: "words",
    });
    gsap.from(firsttext.words, {
      y: 200,
      stagger: 0.3,
      scrollTrigger: {
        trigger: ".general-title",
        start: "top 80%",
        end: "top center",
        scrub: true,
      },
    });
    gsap.from(secondtext.words, {
      y: 200,
      stagger: 0.3,
      scrollTrigger: {
        trigger: ".second-text-split",
        start: "top 80%",
        end: "top 60%",
        scrub: true,
      },
    });
    gsap.to('.flavor-text-scroll',{
        duration:1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      ease: "circ.out",
      scrollTrigger: {
        trigger: "general-title",
        start: "top 80%",
        end: "top 50%",
        scrub: true,
      },
    })
  });
  return (
    <div className="general-title col-center h-full 2xl:gap-32 xl:gap-24 gap-16">
      <div className="overflow-hidden 2xl:py-0 py-3 first-text-split">
        <h1>We have 6</h1>
      </div>

      <div
        style={{
          clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
        }}
        className="flavor-text-scroll"
      >
        <div className="bg-mid-brown pb-5 2xl:pt-0 pt-3 2xl:px-5 px-3">
          <h2 className="text-milk">freaking</h2>
        </div>
      </div>

      <div className="overflow-hidden 2xl:py-0 py-3 second-text-split">
        <h1>delicious flavors</h1>
      </div>
    </div>
  );
};

export default FlavorTitle;
