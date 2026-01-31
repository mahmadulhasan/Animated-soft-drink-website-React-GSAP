import { useEffect, useState } from "react";

const Navbar = () => {
  const [navopen, setnavopen] = useState(false);

  const [image, setImage] = useState("https://cdn.prod.website-files.com/669a8d6498ba88c08dfd2cd2/66a79187ea1934e89c4a502a_webpgrid3%20(1)%202-min-p-1600.webp");

  const data = [
    {
      title: "Shop",
      img: "https://cdn.prod.website-files.com/669a8d6498ba88c08dfd2cd2/66a79187ea1934e89c4a502a_webpgrid3%20(1)%202-min-p-1600.webp",
    },
    {
      title: "About",
      img: "https://cdn.prod.website-files.com/669a8d6498ba88c08dfd2cd2/66c71a3a9fefee49ef2cd319_find-min.png",
    },
    {
      title: "Flavors",
      img: "https://cdn.prod.website-files.com/669a8d6498ba88c08dfd2cd2/66c71a3a9bd9fa9a56a1492a_testy-min.png",
    },
    {
      title: "Nutrition",
      img: "https://cdn.prod.website-files.com/669a8d6498ba88c08dfd2cd2/66c71a3a6c44775acaded953_contacts-min.png",
    },
    {
      title: "Contact",
      img: "https://cdn.prod.website-files.com/669a8d6498ba88c08dfd2cd2/66d0385c34f3923722c8ef0a_pic-min.png",
    },
  ];

  return (
    <>
      <div className="fixed top-0 w-full flex items-center justify-between z-999 py-2 px-5">
        <img src="/public/images/nav-logo.svg" alt="navbarlogo" />
        <div
          className="relative w-[40px] h-[32px] flex items-center justify-center cursor-pointer"
          onClick={() => setnavopen(!navopen)}
        >
          {/* Top line */}
          <span
            className={`absolute w-[40px] h-[4px] bg-[#2d0a0a] transition-all duration-300 ease-in-out
      ${navopen ? "rotate-45" : "-translate-y-2"}
    `}
          />

          {/* Bottom line */}
          <span
            className={`absolute w-[40px] h-[4px] bg-[#2d0a0a] transition-all duration-300 ease-in-out
      ${navopen ? "-rotate-45" : "translate-y-2"}
    `}
          />
        </div>

        <div className="px-5 py-2 rounded-full bg-white hover:bg-amber-300 cursor-pointer">
          <span className="uppercase text-xl font-semibold ">
            find in store
          </span>
        </div>
      </div>
      <div
        className={`fixed h-screen bg-[#faeade] flex w-full left-0 z-900 transform transition-all duration-500 ${navopen ? "top-0" : "-translate-y-full"}`}
      >
        <div className="md:w-1/2 w-full flex flex-col items-center justify-center gap-2">
          {data.map((item, idx) => (
            <span
              key={idx}
              onMouseEnter={() => {
                setImage(item.img);
              }}
              className="hover:text-[#2d0a0a] text-[#2d0a0a]/50 text-8xl font-semibold"
            >
              {item.title}
            </span>
          ))}
        </div>
        <div className="md:w-1/2 hidden md:flex bg-red-500 relative">
          <img
            src={image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </>
  );
};

export default Navbar;
