import { achievements } from "../data/portfolio";
import { publicAsset } from "../utils/assets";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function Achievements() {
  return (
    <section id="achievements" className="py-16 sm:py-20 bg-white dark:bg-slate-900 relative overflow-hidden transition-colors">
      {/* Decorative */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-10 w-32 h-32 bg-amber-50 dark:bg-amber-900/20 rounded-full blur-2xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 right-10 w-40 h-40 bg-amber-50 dark:bg-amber-900/20 rounded-full blur-2xl"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-10 sm:mb-12">
          <span className="inline-block px-4 py-1.5 bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 text-sm font-medium rounded-full mb-4">
            Prestasi
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
            Pencapaian & Penghargaan
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            Beberapa pencapaian yang berhasil diraih dalam kompetisi tingkat nasional
          </p>
        </AnimatedSection>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {achievements.map((achievement, index) => (
            <AnimatedSection key={index} delay={index * 0.15} direction="scale">
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-3xl p-6 sm:p-8 border border-amber-100 dark:border-amber-800 hover:shadow-xl hover:shadow-amber-100 dark:hover:shadow-amber-900/20 transition-all overflow-hidden"
              >
                {/* Background Decoration */}
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-10 -right-10 w-32 h-32 bg-amber-100 dark:bg-amber-800/30 rounded-full"
                />

                <div className="relative">
                  {/* Medal Icon */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mb-6 shadow-lg shadow-amber-200 dark:shadow-amber-900/50"
                  >
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </motion.div>

                  {/* Badge */}
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500 text-white text-sm font-bold rounded-full mb-4"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    BRONZE MEDAL
                  </motion.div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">{achievement.title}</h3>
                  <p className="text-base sm:text-lg font-semibold text-amber-700 dark:text-amber-400 mb-1">{achievement.event}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Kategori: {achievement.category}</p>
                  {achievement.location && (
                    <p className="text-sm text-slate-500 dark:text-slate-500">📍 {achievement.location}</p>
                  )}
                  {achievement.essayTitle && (
                    <div className="mt-4 rounded-2xl border border-amber-100 bg-white/70 p-4 dark:border-amber-800/60 dark:bg-slate-900/40">
                      <p className="text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                        Judul esai
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {achievement.essayTitle}
                      </p>
                    </div>
                  )}
                  <p className="text-sm text-slate-400 dark:text-slate-500 mt-2">{achievement.year}</p>

                  <div className="mt-5 border-t border-amber-200/70 pt-5 dark:border-amber-800/60">
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Sertifikat</h4>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {achievement.certificates.map((certificate) => (
                        <a
                          key={certificate.image}
                          href={publicAsset(certificate.image)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group min-w-0"
                        >
                          <div className="overflow-hidden rounded-xl border border-amber-100 bg-white dark:border-amber-800 dark:bg-slate-800">
                            <img
                              src={publicAsset(certificate.image)}
                              alt={`Sertifikat ${certificate.label} - ${achievement.event}`}
                              loading="lazy"
                              decoding="async"
                              className="h-36 w-full object-contain transition-transform group-hover:scale-105 sm:h-40"
                            />
                          </div>
                          <p className="mt-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                            Sertifikat {certificate.label}
                          </p>
                        </a>
                      ))}
                    </div>

                    <h4 className="mt-5 text-sm font-semibold text-slate-800 dark:text-slate-200">Foto kegiatan</h4>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {achievement.eventPhotos.map((photo, photoIndex) => (
                        <a
                          key={photo}
                          href={publicAsset(photo)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Buka foto kegiatan ${photoIndex + 1} - ${achievement.event}`}
                          className="group min-w-0 overflow-hidden rounded-xl border border-amber-100 dark:border-amber-800"
                        >
                          <img
                            src={publicAsset(photo)}
                            alt={`Foto kegiatan ${photoIndex + 1} - ${achievement.event}`}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-105"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
