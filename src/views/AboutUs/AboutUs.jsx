import React, { Suspense, lazy, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  HiOutlineGift,
  HiOutlineSparkles,
  HiOutlineHeart,
  HiOutlineUserGroup,
} from "react-icons/hi";
import team from "../../assets/images/Team/team.webp";
const TeamSection = lazy(
  () => import("../../components/TeamSection/TeamSection"),
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 18,
    },
  },
};

const TeamSkeleton = () => (
  <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 max-w-6xl mx-auto animate-pulse">
    {[...Array(4)].map((_, idx) => (
      <div
        key={idx}
        className="bg-white p-7 rounded-3xl border border-gray-100 flex flex-col items-center"
      >
        <div className="w-24 h-24 rounded-full bg-gray-200 mb-5" />
        <div className="h-4 bg-gray-200 rounded w-2/3 mb-2" />
        <div className="h-3 bg-gray-200 rounded w-1/2 mb-3" />
        <div className="h-6 bg-gray-200 rounded-full w-1/3" />
      </div>
    ))}
  </div>
);

const AboutUs = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const imageContainerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  const values = [
    {
      icon: HiOutlineGift,
      title: t("Creative Curation"),
      desc: t("Every gift is thoughtfully designed to tell a unique story."),
    },
    {
      icon: HiOutlineSparkles,
      title: t("Attention to Detail"),
      desc: t("From packaging to delivery, perfection is in every touch."),
    },
    {
      icon: HiOutlineHeart,
      title: t("Made with Passion"),
      desc: t("We turn simple moments into lifelong cherished memories."),
    },
  ];

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      className="relative min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden px-4 sm:px-6 py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[320px] bg-primary/10 rounded-full blur-3xl -z-0"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-3xl mx-auto"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20 shadow-sm"
          >
            <HiOutlineUserGroup className="w-4 h-4" />
            <span>{t("Meet the Minds Behind the Magic")}</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight"
          >
            {t("About Us")}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-gray-600 text-base sm:text-lg leading-relaxed"
          >
            {t(
              "We are a creative platform specialized in organizing and designing gifts for special occasions. Our goal is to make every moment unforgettable.",
            )}
          </motion.p>
        </motion.div>

        <motion.div
          ref={imageContainerRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          className="relative max-w-4xl mx-auto mt-12 sm:mt-16"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-xl border border-white/80 bg-white p-2 sm:p-3">
            <div className="overflow-hidden rounded-2xl aspect-[16/9] bg-gray-100">
              <motion.img
                style={{ y: imageY, scale: 1.06 }}
                src={team}
                alt={t("Our Team")}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover will-change-transform"
              />
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className={`hidden sm:flex items-center gap-3 absolute -bottom-6 ${
              isRTL ? "left-8" : "right-8"
            } bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-lg border border-primary/20`}
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <HiOutlineGift className="w-5 h-5" />
            </div>
            <div className={isRTL ? "text-right" : "text-left"}>
              <p className="text-xs text-gray-400 font-medium">
                {t("Our Mission")}
              </p>
              <p className="text-sm font-bold text-gray-800">
                {t("Crafting Joy & Memories")}
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 sm:mt-24"
        >
          {values.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 text-center flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        <Suspense fallback={<TeamSkeleton />}>
          <TeamSection />
        </Suspense>
      </div>
    </main>
  );
};

export default AboutUs;
