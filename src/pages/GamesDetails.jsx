import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
const GamesDetails = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { details } = useParams();

  useEffect(() => {
    fetch("/game.json")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error loading games:", err));
  }, []);

  const singleData = data.find((item) => item.id === details);
  // const {
  //   title,
  //   coverPhoto,
  //   category,
  //   description,
  //   ratings,
  //   developer,
  //   downloadLink,
  // } = singleData;
  // console.log(singleData);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white text-xl">
        Loading games...
      </div>
    );
  }

  return (
    <div>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6 md:p-12 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl w-full bg-gray-950/70 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-gray-800"
        >
          <div className="relative">
            <img
              src={singleData.coverPhoto}
              alt={singleData.title}
              className="w-full h-72 object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute bottom-6 left-6 text-4xl md:text-5xl font-bold tracking-wide text-white"
            >
              {singleData.title}
            </motion.h1>
          </div>

          <div className="p-6 md:p-8 space-y-5">
            <div className="flex flex-wrap gap-3 items-center text-sm text-gray-300">
              <span className="bg-indigo-600/30 text-indigo-400 px-3 py-1 rounded-full border border-indigo-500">
                {singleData.category}
              </span>
              <span className="bg-pink-600/30 text-pink-400 px-3 py-1 rounded-full border border-pink-500">
                {singleData.developer}
              </span>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed">
              {singleData.description}
            </p>

            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={22}
                  fill={
                    i < Math.round(singleData.ratings)
                      ? "#FFD700"
                      : "transparent"
                  }
                  stroke="#FFD700"
                />
              ))}
              <span className="ml-2 text-gray-400">{singleData.ratings}/5</span>
            </div>

            <motion.a
              href={singleData.downloadLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block w-full text-center bg-gradient-to-r from-pink-500 to-purple-600 py-3 rounded-xl text-lg font-semibold hover:shadow-lg transition-all"
            >
              Download Now
            </motion.a>

            <div className="text-center mt-8">
              <Link
                to="/"
                className="text-indigo-400 hover:underline hover:text-indigo-300"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GamesDetails;
