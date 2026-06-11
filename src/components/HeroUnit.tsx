import heroBg from "../assets/hero4.png";

const HeroUnit = () => {
  return (
    <section
      className="min-h-screen flex items-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <div className="container mx-auto px-6">
        <h4 className="text-3xl mb-4">Trade-in-offer</h4>

        <h2 className="text-5xl md:text-6xl font-bold">Super value deals</h2>

        <h1 className="text-6xl md:text-7xl font-extrabold text-[#088178]">
          On all products
        </h1>

        <p className="text-[#465b52] text-lg mt-3">
          Save more coupons & up to 70% off!
        </p>

        <button className="mt-6 px-8 py-3 rounded-lg bg-[#088178] text-white font-semibold hover:opacity-90 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default HeroUnit;
