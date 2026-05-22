export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#d5efff] w-full">
        <div className="max-w-[1000px] mx-auto py-18 grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-[20px] md:text-[30px] font-normal tracking-tight text-black">
              Triveni IT Product Design System & Guidelines
            </h2>
          </div>

          <div>
            <p className="text-[20px] md:text-[22px] leading-[1.45] tracking-[-0.5px] font-light text-black">
              This document serves as the single source of truth for all product
              design decisions at Triveni IT.
            </p>
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="w-full">
        <div className="max-w-[1000px] mx-auto py-18 grid grid-cols-1 md:grid-cols-3 gap-[2px]">
          {cards.map((card, index) => (
            <a
              href="#"
              key={index}
              className="relative block overflow-hidden group"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-auto object-cover"
              />

              <div className="absolute inset-0 flex flex-col justify-between p-6 text-[#1a1a1a]">
                <span className="text-[18px] font-medium">{card.title}</span>

                <div className="flex justify-end">
                  <span className="text-4xl transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

const cards = [
  {
    title: "Design",
    image: "/images/graphics-1.png",
  },
  {
    title: "Develop",
    image: "/images/graphics-2.png",
  },
  {
    title: "Migrate",
    image: "/images/graphics-3.png",
  },
];
