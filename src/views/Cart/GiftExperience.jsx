import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { HiGift, HiCalendar, HiUser, HiCheck } from "react-icons/hi";
import RecipientSelector from "./RecipientSelector";
import { useGetGiftWrappersQuery } from "../../redux/features/apiSlice";

const GiftExperience = ({ giftData, setGiftData }) => {
  const { t, i18n } = useTranslation();
  const { data: wrappersData, isLoading: isWrappersLoading } =
    useGetGiftWrappersQuery();

  const covers = wrappersData?.data || [];
  const isRTL = i18n.language === "ar";
  const todayDate = new Date().toISOString().split("T")[0];

  const handleToggleGift = () => {
    setGiftData((prev) => {
      const nextState = !prev.enabled;
      return {
        ...prev,
        enabled: nextState,
        // تصفير غلاف الهدية وسعره عند تعطيل الخيار لتفادي حسابه في الـ Subtotal
        coverId: nextState ? prev.coverId : null,
        coverPrice: nextState ? prev.coverPrice : 0,
      };
    });
  };

  const handleSelectCover = (cover) => {
    setGiftData((prev) => {
      if (prev.coverId === cover.id) {
        return {
          ...prev,
          coverId: null,
          coverPrice: 0,
        };
      }
      return {
        ...prev,
        coverId: cover.id,
        coverPrice: Number(cover.price) || 0,
      };
    });
  };

  return (
    <motion.div
      layout
      dir={isRTL ? "rtl" : "ltr"}
      className="bg-white rounded-[32px] p-6 sm:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
            <HiGift className="w-6 h-6 sm:w-7 sm:h-7 text-[#7e2553]" />
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900">
              {t("Gift Experience")}
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
              {t("Turn your order into a luxury gift")}
            </p>
          </div>
        </div>

        <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={Boolean(giftData.enabled)}
            onChange={handleToggleGift}
          />
          <div
            className={`w-14 h-8 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-primary relative`}
          >
            <span
              className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-200 ease-in-out ${
                isRTL
                  ? "right-1 peer-checked:-translate-x-6"
                  : "left-1 peer-checked:translate-x-6"
              }`}
            />
          </div>
        </label>
      </div>

      <AnimatePresence>
        {giftData.enabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden space-y-10 pt-8"
          >
            <div>
              <div className="mb-5">
                <h3 className="text-lg sm:text-xl font-black text-gray-800">
                  {t("Gift Wrapping")}
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
                  {t("Choose premium wrapping style")}
                </p>
              </div>

              {isWrappersLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="h-72 rounded-[24px] bg-gray-100 animate-pulse"
                    />
                  ))}
                </div>
              ) : covers.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-sm border border-dashed border-gray-200 rounded-2xl">
                  {t("No gift wrappers available at the moment")}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {covers.map((cover) => {
                    const isSelected = giftData.coverId === cover.id;

                    return (
                      <motion.button
                        key={cover.id}
                        type="button"
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelectCover(cover)}
                        className={`relative text-start overflow-hidden rounded-[24px] border-2 bg-white transition-all shadow-sm ${
                          isSelected
                            ? "border-primary shadow-lg shadow-primary/10 ring-2 ring-primary/20"
                            : "border-gray-100 hover:border-gray-200"
                        }`}
                      >
                        {isSelected && (
                          <div
                            className={`absolute top-3.5 z-10 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-md ${
                              isRTL ? "left-3.5" : "right-3.5"
                            }`}
                          >
                            <HiCheck className="w-4 h-4 stroke-2" />
                          </div>
                        )}

                        <div className="h-48 w-full overflow-hidden bg-gray-50">
                          <img
                            src={cover.img}
                            alt={cover.name}
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                            loading="lazy"
                          />
                        </div>

                        <div className="p-4 flex items-center justify-between">
                          <h4 className="font-bold text-gray-800 text-sm sm:text-base truncate">
                            {cover.name}
                          </h4>
                          <span className="text-lg font-black text-primary">
                            ${Number(cover.price).toFixed(2)}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="font-bold text-base sm:text-lg text-gray-800">
                  {t("Greeting Message")}
                </label>
                <span className="text-xs font-semibold text-gray-400">
                  {(giftData.message || "").length}/250
                </span>
              </div>

              <textarea
                rows={4}
                maxLength={250}
                placeholder={t("Write something beautiful...")}
                value={giftData.message || ""}
                onChange={(e) =>
                  setGiftData((prev) => ({
                    ...prev,
                    message: e.target.value,
                  }))
                }
                className="w-full rounded-2xl border border-gray-200 bg-[#fafafa] p-4 text-sm sm:text-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 pt-8 border-t border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
            <HiCalendar className="w-5 h-5 text-[#7e2553]" />
          </div>

          <div>
            <label className="font-bold text-base sm:text-lg block text-gray-900">
              {t("Delivery Date")}
            </label>
            <p className="text-gray-500 text-xs">
              {t("Required before completing order")}
            </p>
          </div>
        </div>

        <input
          type="date"
          min={todayDate}
          value={giftData.deliveryDate || ""}
          onChange={(e) =>
            setGiftData((prev) => ({
              ...prev,
              deliveryDate: e.target.value,
            }))
          }
          className="w-full rounded-xl border border-gray-200 bg-white p-3.5 text-sm sm:text-base text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer"
        />
      </div>

      <div className="mt-8 pt-8 border-t border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
            <HiUser className="w-5 h-5 text-[#7e2553]" />
          </div>

          <div>
            <h3 className="font-bold text-base sm:text-lg text-gray-900">
              {t("Recipient Information")}
            </h3>
            <p className="text-gray-500 text-xs">
              {t("Required before placing order")}
            </p>
          </div>
        </div>

        <RecipientSelector giftData={giftData} setGiftData={setGiftData} />
      </div>
    </motion.div>
  );
};

export default GiftExperience;
