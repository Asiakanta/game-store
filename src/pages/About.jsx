import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-16 px-6"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
          About GameHub 🎮
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Welcome to <span className="text-primary font-semibold">GameHub</span>{" "}
          — your online game library built for players and developers. Discover,
          explore, and support amazing games from around the world, all in one
          place.
        </p>
      </motion.div>

      {/* Mission Section */}
      <div className="container mx-auto px-6 py-10 grid md:grid-cols-2 gap-8 items-center">
        <motion.img
          src="data:image/jpeg;base64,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"
          alt="Gaming setup"
          className="rounded-xl shadow-lg"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        />

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold text-primary mb-3">Our Mission</h2>
          <p className="text-gray-300 leading-relaxed">
            At GameHub, our mission is to connect gamers with creators through
            an easy, engaging platform. We believe games are more than fun —
            they’re stories, experiences, and creativity brought to life. Join
            us to celebrate the art of gaming and empower developers across the
            globe.
          </p>
        </motion.div>
      </div>

      {/* Why Choose Us */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-16 px-6 bg-gray-800"
      >
        <h2 className="text-3xl font-bold text-center text-primary mb-8">
          Why Choose GameHub?
        </h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8 container mx-auto">
          {[
            {
              title: " Curated Game Library",
              desc: "Discover the best indie and trending games from every genre.",
            },
            {
              title: " Easy Installation",
              desc: "Download games directly from verified sources, instantly.",
            },
            {
              title: " Developer Support",
              desc: "Follow your favorite creators and support their next big project.",
            },
            {
              title: " Global Community",
              desc: "Join thousands of players and developers worldwide.",
            },
            {
              title: " Smart Recommendations",
              desc: "Get personalized game suggestions based on your interests.",
            },
            {
              title: " Clean Interface",
              desc: "Enjoy a smooth, responsive, and gamer-focused design.",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow hover:border-primary transition"
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-xl font-semibold text-primary mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center py-16 px-6"
      >
        <h2 className="text-3xl font-bold text-primary mb-4">
          Join GameHub Today
        </h2>
        <p className="text-gray-300 mb-6 max-w-lg mx-auto">
          Be part of a growing gaming community where players and creators
          unite. Explore, play, and share your love for games!
        </p>
        <Link to="/register" className="btn btn-primary text-white">
          Get Started
        </Link>
      </motion.div>
    </div>
  );
};

export default About;
