import { motion } from "framer-motion";
import {
  ShoppingBag,
  Package,
  Users,
  Star,
  Truck,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router";

const stats = [
  {
    title: "Products",
    value: "20K+",
    icon: Package,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Happy Customers",
    value: "50K+",
    icon: Users,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Avg. Rating",
    value: "4.9",
    icon: Star,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "On-time Delivery",
    value: "99%",
    icon: Truck,
    color: "bg-purple-100 text-purple-600",
  },
];

export default function About() {
  const navigate = useNavigate();
  return (
    <div className="bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
      {/* HERO */}

      <section className="max-w-7xl mx-auto px-6 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-linear-to-r from-indigo-700 via-blue-600 to-cyan-500 text-white px-12 py-20"
        >
          {/* Floating Icon */}

          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="absolute right-14 top-10 opacity-20"
          >
            <ShoppingBag size={170} />
          </motion.div>

          <span className="inline-flex bg-white/20 px-4 py-2 rounded-full text-sm">
            🚀 About SkyMart
          </span>

          <h1 className="text-5xl lg:text-6xl font-extrabold mt-8 max-w-3xl leading-tight">
            Shopping made
            <br />
            smarter, faster,
            <br />
            and simpler.
          </h1>

          <p className="mt-8 text-lg text-blue-100 max-w-2xl leading-8">
            SkyMart is a next-generation e-commerce platform built to make
            online shopping fast, fair, and enjoyable — for everyone.
          </p>

          <div className="flex gap-5 mt-10 flex-wrap">
            <button
              onClick={() => navigate("/base/shop")}
              className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:scale-105 transition"
            >
              Shop Now
            </button>
          </div>
        </motion.div>
      </section>

      {/* STATS */}

      <section className="max-w-7xl mx-auto px-6 mt-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg dark:shadow-xl p-8 transition-colors duration-300"
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center ${item.color}`}
                >
                  <Icon size={30} />
                </div>

                <h2 className="text-4xl font-bold mt-6 text-gray-900 dark:text-white">{item.value}</h2>

                <p className="text-gray-500 dark:text-gray-300 mt-2">{item.title}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* OUR STORY */}

      <section className="max-w-7xl mx-auto px-6 mt-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-linear-to-br from-blue-600 to-indigo-700 rounded-3xl h-500px flex items-center justify-center shadow-2xl">
              <div className="grid grid-cols-2 gap-8">
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                  }}
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-md dark:shadow-xl p-8 text-center transition-colors duration-300"
                >
                  <div className="text-5xl">📦</div>

                  <p className="font-bold text-xl mt-4 text-gray-900 dark:text-white">20K+</p>
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, 12, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                  }}
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-md dark:shadow-xl p-6 text-center transition-colors duration-300"
                >
                  <div className="text-5xl">🛍️</div>

                  <p className="font-bold text-xl mt-4 text-gray-900 dark:text-white">Premium</p>
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, -12, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                  }}
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-md dark:shadow-xl p-8 text-center transition-colors duration-300"
                >
                  <div className="text-5xl">🚚</div>

                  <p className="text-xl font-bold mt-4 text-slate-900 dark:text-white">Fast Delivery</p>
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, 10, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                  }}
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-md dark:shadow-xl p-8 text-center transition-colors duration-300"
                >
                  <div className="text-5xl">⭐</div>

                  <p className="font-bold text-xl mt-4 text-gray-900 dark:text-white">Trusted</p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              Our Story
            </span>

            <h2 className="text-5xl font-bold mt-4 text-slate-900 dark:text-white">
              Built by shoppers,
              <br />
              for shoppers.
            </h2>

            <p className="mt-8 text-gray-600 dark:text-gray-300 leading-8 text-lg">
              SkyMart started in <strong>2022</strong> as a small side project
              by two engineers tired of slow, cluttered online shopping
              experiences.
            </p>

            <p className="mt-6 text-gray-600 dark:text-gray-300 leading-8 text-lg">
              Three years later, SkyMart proudly serves over
              <strong> 50,000 happy customers</strong> across the country,
              offering electronics, fashion, jewelry, furniture, and daily
              essentials at prices everyone can afford.
            </p>

            <p className="mt-6 text-gray-600 dark:text-gray-300 leading-8 text-lg">
              We remain committed to speed, transparency, quality, and customer
              satisfaction. Every feature we build is designed to make shopping
              simpler and more enjoyable.
            </p>

            <button
              onClick={() => navigate("/base/shop")}
              className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
            >
              Explore Products
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================= VALUES ================= */}

      <section className="max-w-7xl mx-auto px-6 mt-24">
        <div className="text-center">
          <span className="text-blue-600 font-semibold uppercase tracking-wider">
            What We Stand For
          </span>

          <h2 className="text-5xl font-bold mt-4 text-gray-900 dark:text-white">Values that drive SkyMart</h2>

          <p className="mt-5 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Everything we build revolves around creating the best shopping
            experience possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-14">
          {[
            {
              icon: "🛡️",
              title: "Trust",
              desc: "Every product is verified for quality and authenticity before listing.",
            },
            {
              icon: "⚡",
              title: "Speed",
              desc: "Fast website, fast checkout and lightning-fast delivery.",
            },
            {
              icon: "❤️",
              title: "Community",
              desc: "Built from customer feedback and continuously improving.",
            },
            {
              icon: "⭐",
              title: "Quality",
              desc: "Only curated premium products that we'd proudly use ourselves.",
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg dark:shadow-xl p-8 text-center transition-colors duration-300"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 dark:bg-slate-700 flex items-center justify-center text-5xl">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6 text-gray-900 dark:text-white">{item.title}</h3>

              <p className="text-gray-500 dark:text-gray-300 mt-4 leading-7">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= TEAM ================= */}

      <section className="max-w-7xl mx-auto px-6 mt-28">
        <div className="text-center">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Meet The Team
          </span>

          <h2 className="text-5xl font-bold mt-4 text-gray-900 dark:text-white">The people behind SkyMart</h2>
        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-16">
          {[
            {
              letter: "A",
              name: "Aryan Shah",
              role: "Founder & CEO",
            },
            {
              letter: "P",
              name: "Priya Mehta",
              role: "Head of Product",
            },
            {
              letter: "R",
              name: "Rohan Verma",
              role: "Lead Engineer",
            },
            {
              letter: "S",
              name: "Sneha Kapoor",
              role: "Design Director",
            },
          ].map((member) => (
            <motion.div
              key={member.name}
              whileHover={{
                y: -8,
              }}
              className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg dark:shadow-xl p-8 text-center transition-colors duration-300"
            >
              <div className="w-24 h-24 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 mx-auto flex items-center justify-center text-white text-4xl font-bold">
                {member.letter}
              </div>

              <h3 className="text-2xl font-bold mt-6 text-gray-900 dark:text-white">{member.name}</h3>

              <p className="text-blue-600 mt-2 font-medium">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}

      <section className="max-w-7xl mx-auto px-6 mt-28">
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="rounded-3xl overflow-hidden bg-linear-to-r from-blue-700 via-indigo-700 to-cyan-600 p-14 text-white relative"
        >
          <div className="absolute right-12 top-8 text-[140px] opacity-10">
            🛒
          </div>

          <h2 className="text-5xl font-bold">Ready to shop?</h2>

          <p className="mt-6 text-blue-100 text-lg max-w-2xl">
            Explore thousands of premium products at unbeatable prices and enjoy
            the SkyMart shopping experience today.
          </p>

          <button
            onClick={() => navigate("/base/shop")}
            className="mt-10 bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl hover:scale-105 transition"
          >
            Browse Products
          </button>
        </motion.div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="bg-slate-900 text-gray-300 mt-28">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-4 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-white">SkyMart</h2>

              <p className="mt-5 leading-7">
                Next-generation shopping platform focused on speed, transparency
                and customer satisfaction.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-5">Company</h3>

              <ul className="space-y-3">
                <li className="hover:text-white cursor-pointer">About</li>
                <li className="hover:text-white cursor-pointer">Careers</li>
                <li className="hover:text-white cursor-pointer">Blog</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-5">Support</h3>

              <ul className="space-y-3">
                <li className="hover:text-white cursor-pointer">Help Center</li>
                <li className="hover:text-white cursor-pointer">Contact</li>
                <li className="hover:text-white cursor-pointer">FAQs</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-5">Follow Us</h3>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-blue-600 transition">
                  📘
                </div>

                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-pink-600 transition">
                  📷
                </div>

                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-sky-500 transition">
                  🐦
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 mt-14 pt-8 flex flex-col md:flex-row justify-between">
            <p>SkyMart • Built with React +  Tailwindcss</p>

            <p className="mt-4 md:mt-0">Made with ❤️ for online shoppers</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
