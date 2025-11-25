const data = [
  {
    name: "Product 1",
  },
  {
    name: "Product 2",
  },
  {
    name: "Product 3",
  },
  {
    name: "Product 4",
  },
  {
    name: "Product 5",
  },
];

const Home = () => {
  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-6 gap-2">
      {data.map((e, i) => {
        let colSpan = "col-span-1 md:col-span-2 h-64 md:h-64"; // default = 1/3 width (2/6)
        if (data.length > 3 && data.length % 2 !== 0 && i >= data.length - 2)
          colSpan = "col-span-1 md:col-span-3 h-64 md:h-96"; // last two boxes = 1/2 width (3/6)
        return (
          <div
            className={`${colSpan} relative group flex items-center justify-center text-white font-semibold rounded-sm`}
            key={i}
          >
            <img
              className="w-full h-full object-cover rounded-sm group-hover:scale-80 transition-all duration-300 brightness-50 group-hover:brightness-100"
              src="https://t3.ftcdn.net/jpg/03/34/79/68/360_F_334796865_VVTjg49nbLgQPG6rgKDjVqSb5XUhBVsW.jpg"
              alt=""
            />
            <button className="absolute text-2xl border-2 bg-black/20 backdrop-blur-xs border-white px-6 py-2 cursor-pointer">
              SHOP NOW
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Home;
