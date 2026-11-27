import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  HiOutlineCode,
  HiOutlineDeviceMobile,
  HiOutlineServer,
  HiOutlineBadgeCheck,
} from "react-icons/hi";
import p from "../../assets/images/Team/photo_2025-11-25_01-40-06.png";
import p1 from "../../assets/images/Team/0326__23-09-2025__Ghandi_Mallouhi_-_Copy-removebg-preview.jpg";
import p2 from "../../assets/images/Team/photo_2026-01-14_01-44-48.png";
import p3 from "../../assets/images/Team/moo.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 16,
    },
  },
};

const TeamSection = () => {
  const { t } = useTranslation();

  const team = [
    {
      id: 1,
      name: "Mjd Hanna",
      title: t("Frontend Developer"),
      tech: "React",
      img: p1,
      icon: HiOutlineCode,
    },
    {
      id: 2,
      name: "Joy Yousef",
      title: t("Application Developer"),
      tech: "Flutter",
      img: p2,
      icon: HiOutlineDeviceMobile,
    },
    {
      id: 3,
      name: "Karam Anstas",
      title: t("Backend Developer"),
      tech: "Laravel",
      img: p,
      icon: HiOutlineServer,
    },
    {
      id: 4,
      name: "Mohammad Ali",
      title: t("Application Developer"),
      tech: "Flutter",
      img: p3,
      icon: HiOutlineDeviceMobile,
    },
  ];

  return (
    <section className="mt-24 sm:mt-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <span className="text-primary font-bold tracking-wider uppercase text-xs sm:text-sm">
          ( {t("Our Creative Family")} )
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-3">
          {t("Our Team")}
        </h2>
        <p className="text-gray-500 text-sm sm:text-base">
          {t(
            "A passionate collective united by creativity, precision, and the art of celebration.",
          )}
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 max-w-6xl mx-auto px-2"
      >
        {team.map((member) => {
          const RoleIcon = member.icon;

          return (
            <motion.div
              key={member.id}
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="group relative rounded-3xl p-[2px] overflow-hidden"
            >
              <motion.div
                aria-hidden="true"
                animate={{
                  opacity: [0.4, 0.85, 0.4],
                  scale: [0.98, 1.03, 0.98],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-2 bg-gradient-to-tr from-primary/60 via-primary/20 to-primary/70 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none will-change-transform"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-primary/50 via-primary/15 to-primary/60 rounded-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
              />

              <div className="relative h-full bg-white/95 backdrop-blur-xl rounded-[22px] p-6 sm:p-7 flex flex-col items-center text-center shadow-lg">
                <div className="relative mb-5">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 14,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-primary via-transparent to-primary opacity-75 blur-sm group-hover:opacity-100 group-hover:blur-md transition-all duration-500"
                  />
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-white shadow-md overflow-hidden">
                    <img
                      src={member.img}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shadow-md ring-4 ring-white group-hover:scale-110 transition-transform duration-300">
                    <RoleIcon className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 mb-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 group-hover:text-primary transition-colors duration-300">
                    {member.name}
                  </h3>
                  <HiOutlineBadgeCheck className="w-5 h-5 text-primary shrink-0" />
                </div>

                <p className="text-sm font-medium text-gray-600 mb-3">
                  {member.title}
                </p>

                <div className="mt-auto inline-flex items-center justify-center px-3.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold shadow-sm">
                  <span>( {member.tech} )</span>
                </div>

                <div className="mt-5 w-14 h-1 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-60 group-hover:w-28 group-hover:opacity-100 transition-all duration-500" />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default TeamSection;
