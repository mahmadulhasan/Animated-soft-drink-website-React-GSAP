import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

const HeroSection = () => {
  useGSAP(() => {
    const titlesplit = SplitText.create(".hero-title", {
      type: "chars",
    });
    const tl = gsap.timeline({
      delay: 1,
    });
    tl.fromTo(
      ".moveright",
      {
        scale: 0,
        xPercent: 100,
      },
      {
        scale: 0.5,
        xPercent: 30, // move right
        duration: 0.3,
        ease: "power3.out",
      },
    )
      .fromTo(
        ".moveleft",
        {
          scale: 0,
          xPercent: -100,
        },
        {
          scale: 0.5,
          xPercent: -30, // move left
          duration: 0.3,
          ease: "power3.out",
        },
      )
      .to(".hero-content", {
        opacity: 1,
        y: 0,
        ease: "Power1.easeInOut",
      })
      .to(
        ".hero-text-scroll",
        {
          duration: 1,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "circ.out",
        },
        "-=0.5",
      )
      .from(
        titlesplit.chars,
        {
          yPercent: 200,
          stagger: 0.02,
          ease: "power2.out",
        },
        "-=0.5",
      );

    gsap.to(".hero-container", {
      rotate: -7,
      scale: 0.8,
      yPercent: 30,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: ".hero-container",
        start: "1% top",
        end:"70% top",
        scrub: true,
      },
    });

    //   const herotl = gsap.timeline({
    //     ScrollTrigger:{
    //         trigger:".hero-container",
    //         start: "30% top",
    //         rotate:7,
    //         scale:.6,
    //         yPercent:30,
    //         ease:"power1.inOut",

    //         markers:true,
    //     }
    //   })
  });
  return (
    <section className="bg-main-bg min-h-[100vh]">
      <div className="hero-container">
        {/* <img
          src="/public/images/hero-img.png"
          alt="heroimg"
          className="absolute bottom-0 left-1/2 -translate-1/2 object-auto scale-100 md:scale-150"
        /> */}
        <img
          src="/public/images/brown-drink.webp"
          alt=""
          className="moveleft absolute left-5  scale-[50%] -rotate-[45deg] bottom-0 md:bottom-auto"
        />
        <img
          src="/public/images/orange-drink.webp"
          alt=""
          className="moveright absolute right-5  scale-[50%] bottom-0 "
        />
        <div className="hero-content opacity-0">
          <div className="overflow-hidden">
            <h1 className="hero-title">Freaking Delicious</h1>
          </div>
          <div
            style={{
              clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
            }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle">
              <h1>protine + caffine</h1>
            </div>
          </div>
          <h2>
            Live life to the fullest with SPYLT: Shatter boredom and embrace
            your inner kid with every deliciously smooth chug.
          </h2>

          <div className="hero-button">
            <p>Chug a SPYLT</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
