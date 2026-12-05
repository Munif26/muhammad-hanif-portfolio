import { organizations, workExperiences, contentCreation } from "../data/portfolio";
import { publicAsset } from "../utils/assets";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import AnimatedCounter from "./AnimatedCounter";

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-800 dark:to-slate-900 relative overflow-hidden transition-colors">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-50 dark:bg-blue-900/20 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-10 sm:mb-12">
          <span className="inline-block px-4 py-1.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full mb-4">
            Pengalaman
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
            Organisasi & Pekerjaan
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            Perjalanan panjang dalam berbagai organisasi dan pengalaman kerja yang membentuk karakter saya
          </p>
        </AnimatedSection>

        {/* Work Experience */}
        <div className="mb-12 sm:mb-16">
          <AnimatedSection className="flex items-center gap-3 mb-6 sm:mb-8">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </motion.div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Pengalaman Kerja & Kepemimpinan</h3>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {workExperiences.map((exp, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="h-full bg-white dark:bg-slate-800 rounded-2xl p-5 sm:p-6 border border-slate-100 dark:border-slate-700 hover:shadow-lg hover:border-blue-100 dark:hover:border-blue-700 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center"
                    >
                      <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </motion.div>
                    <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full">
                      {exp.year}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1">{exp.title}</h4>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">{exp.organization}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{exp.description}</p>
                  {exp.documentation && exp.documentation.length > 0 && (
                    <div className="mt-5">
                      <h5 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">
                        Dokumentasi kegiatan
                      </h5>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {exp.documentation.map((image, imageIndex) => (
                          <a
                            key={image}
                            href={publicAsset(image)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Buka dokumentasi kegiatan ${imageIndex + 1} di tab baru`}
                            className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <img
                              src={publicAsset(image)}
                              alt={`Dokumentasi ${exp.title} ${imageIndex + 1}`}
                              loading="lazy"
                              className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-105"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Content Creation Experience */}
        <div className="mb-12 sm:mb-16">
          <AnimatedSection className="mb-8 sm:mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Video dan Konten
            </h3>
            <p className="text-slate-500 dark:text-slate-400 mt-3">
              Akun dan video yang saya kelola sebagai editor dan videografer.
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 items-stretch">
            <AnimatedSection delay={0.1} className="h-full">
              <motion.div
                whileHover={{ y: -5 }}
                className="flex h-full flex-col rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 sm:p-8 transition-shadow hover:shadow-xl"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-6">
                  Instagram {contentCreation.instagram.handle}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed mt-4">
                  {contentCreation.instagram.description}
                </p>
                <a
                  href={contentCreation.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-6 inline-flex"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700">
                    Buka akun
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </span>
                </a>
              </motion.div>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="h-full">
              <motion.div
                whileHover={{ y: -5 }}
                className="flex h-full flex-col rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 sm:p-8 transition-shadow hover:shadow-xl"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-6">
                  Video pembelajaran PPG Guru
                </h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed mt-4">
                  {contentCreation.ppgRole}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {contentCreation.youtubeLinks.map((link, index) => (
                    <motion.a
                      key={link}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buka video PPG nomor ${index + 1} di YouTube`}
                      title={`Video PPG ${index + 1}`}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/50 text-lg font-bold text-blue-700 dark:text-blue-300 transition-colors hover:bg-blue-600 hover:text-white"
                    >
                      {index + 1}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.3} className="mt-6">
            <motion.div
              whileHover={{ y: -3 }}
              className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 sm:p-8"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300 flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Podcast Production</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Editor & Kameramen</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {contentCreation.podcastLinks.map((podcast) => (
                  <div key={podcast.url} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 p-4">
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900 dark:text-white">{podcast.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{podcast.role}</p>
                    </div>
                    <a
                      href={podcast.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Putar ${podcast.name} di YouTube`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 transition-colors hover:bg-red-600 hover:text-white"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </a>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>
        </div>

        {/* Organizations */}
        <div>
          <AnimatedSection className="flex items-center gap-3 mb-6 sm:mb-8">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </motion.div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Pengalaman Organisasi</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                <AnimatedCounter end={organizations.length} /> pengalaman dari SMP hingga sekarang
              </p>
            </div>
          </AnimatedSection>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-100 dark:bg-blue-800 md:-translate-x-1/2 hidden sm:block" />

            <div className="space-y-3 sm:space-y-4">
              {organizations.map((org, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.03 }}
                  className={`relative flex items-start gap-3 sm:gap-4 md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-8" : "md:ml-auto md:pl-8"
                  } sm:pl-10 md:pl-0 ${index % 2 === 0 ? "md:pl-8" : ""} `}
                >
                  {/* Timeline Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.03 + 0.2, type: "spring", stiffness: 300 }}
                    className={`absolute left-2.5 sm:left-[9.5px] md:left-auto w-3 h-3 rounded-full bg-blue-500 ring-4 ring-blue-100 dark:ring-blue-900 hidden sm:block ${
                      index % 2 === 0 ? "md:right-[-5.5px] md:left-auto" : "md:left-[-5.5px]"
                    }`}
                  />

                  <motion.div
                    whileHover={{ scale: 1.02, y: -3 }}
                    className={`flex-1 bg-white dark:bg-slate-800 rounded-xl p-3 sm:p-4 border border-slate-100 dark:border-slate-700 hover:shadow-md hover:border-blue-100 dark:hover:border-blue-700 transition-all ${
                      index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{org.name}</h4>
                      <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full whitespace-nowrap flex-shrink-0">
                        {org.period}
                      </span>
                    </div>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">{org.role}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
