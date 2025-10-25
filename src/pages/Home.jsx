import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router";

const Home = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch games from public/games.json
  useEffect(() => {
    fetch("/game.json")
      .then((res) => res.json())
      .then((data) => {
        setGames(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error loading games:", err));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white text-xl">
        Loading games...
      </div>
    );
  }

  // Sort games by rating (high to low)
  const popularGames = [...games].sort((a, b) => b.ratings - a.ratings);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* 🎮 Banner Slider */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop
          className="h-full"
        >
          {games.map((game) => (
            <SwiperSlide key={game.id}>
              <div
                className="w-full h-full bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: `url(${game.coverPhoto})` }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="bg-black/60 p-6 rounded-2xl text-center"
                >
                  <h2 className="text-4xl font-bold mb-2">{game.title}</h2>
                  <p className="text-gray-300 max-w-md mx-auto">
                    {game.description}
                  </p>
                </motion.div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* 🔥 Popular Games Section */}
      <section className="py-16 px-6 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-extrabold text-center mb-12"
        >
          🌟 Popular Games
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularGames.map((game) => (
            <Link to={`games/${game.id}`}>
              <motion.div
                key={game.id}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg cursor-pointer hover:shadow-cyan-500/30"
              >
                <img
                  src={game.coverPhoto}
                  alt={game.title}
                  className="w-full h-48 object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-2">{game.title}</h3>
                  <p className="text-sm text-gray-400 mb-3">{game.category}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-yellow-400">⭐ {game.ratings}</span>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-1 rounded-full text-sm font-medium"
                    >
                      View Details
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* 📰 Newsletter Section */}
      <section className="bg-gradient-to-r from-cyan-700 via-purple-700 to-pink-700 py-20 text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-6"
        >
          Subscribe to Our Newsletter
        </motion.h2>
        <p className="text-gray-200 mb-8 max-w-md mx-auto">
          Join our gaming community to receive the latest updates, exclusive
          deals, and hot releases every week.
        </p>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-4 px-4"
        >
          <input
            type="email"
            placeholder="Enter your email..."
            className="px-4 py-3 w-full sm:w-96 rounded-full text-gray-800 focus:outline-none"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-full font-semibold"
          >
            Subscribe
          </motion.button>
        </motion.form>
      </section>
    </div>
  );
};

export default Home;
