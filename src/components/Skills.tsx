import { skills } from "../data/portfolio";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import SkillBar from "./SkillBar";
import Marquee from "./Marquee";

// Skill levels for progress bars
const skillLevels: Record<string, number> = {
  "Manajemen Konten Instagram": 90,
  "Editing Video (CapCut)": 85,
  "Live Streaming & Recording (OBS Studio)": 80,
  "Desain Grafis (Canva, Pixellab)": 90,
  "Desain Logo & Konten Media Sosial": 85,
  "Videografi & Storytelling Konten": 80,
  "Social Media Marketing": 85,
  "HTML / CSS": 75,
  "Python (Streamlit, Data Science)": 80,
  "Analisis Data & Machine Learning": 75,
  "Web Development (Dasar Pemrograman Web)": 70,
  "Basis Data": 75,
  "Sertifikasi BNSP (Sosial Media Marketing)": 90,
};

const skillColors: Record<string, string> = {
  creative: "from-pink-500 to-rose-500",
  technical: "from-blue-500 to-blue-600",
};

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-800 dark:to-slate-900 relative overflow-hidden transition-colors">
      {/* Decorative */}
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-50 dark:bg-blue-900/20 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-10 sm:mb-12">
          <span className="inline-block px-4 py-1.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full mb-4">
            Keahlian
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
            Skills & Kemampuan
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            Kombinasi kemampuan teknis dan kreatif yang saya kembangkan selama perkuliahan dan pengalaman organisasi
          </p>
        </AnimatedSection>

        {/* Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12 py-4 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl text-white overflow-hidden"
        >
          <Marquee items={skills.tools} speed={25} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Digital Content & Creative */}
          <AnimatedSection delay={0.1} className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 dark:border-slate-700">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center mb-6"
            >
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </motion.div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">Digital Content & Creative</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Kemampuan kreatif dalam produksi konten digital</p>
            <div className="space-y-4">
              {skills.creative.slice(0, 5).map((skill, index) => (
                <SkillBar
                  key={index}
                  name={skill}
                  level={skillLevels[skill] || 80}
                  color={skillColors.creative}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </AnimatedSection>

          {/* Technical */}
          <AnimatedSection delay={0.2} className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 dark:border-slate-700">
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-6"
            >
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </motion.div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">Technical</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Kemampuan teknis di bidang informatika</p>
            <div className="space-y-4">
              {skills.technical.slice(0, 5).map((skill, index) => (
                <SkillBar
                  key={index}
                  name={skill}
                  level={skillLevels[skill] || 75}
                  color={skillColors.technical}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Tools Grid */}
        <AnimatedSection delay={0.3} className="mt-8">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-4 mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center"
              >
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </motion.div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Tools & Software</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Perangkat yang sering saya gunakan</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {skills.tools.map((tool, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="px-3 sm:px-4 py-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm font-medium rounded-xl hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors cursor-default"
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Certifications */}
        <AnimatedSection delay={0.2} className="mt-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 right-0 w-64 h-64 border border-white/10 rounded-full -translate-y-1/2 translate-x-1/2"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-0 left-0 w-48 h-48 border border-white/10 rounded-full translate-y-1/2 -translate-x-1/2"
            />
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0"
                >
                  <svg className="w-7 h-7 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </motion.div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold">Sertifikasi BNSP</h3>
                  <p className="text-blue-100 text-sm sm:text-base">Sosial Media Marketing - Badan Nasional Sertifikasi Profesi</p>
                </div>
              </div>
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full"
              >
                <svg className="w-5 h-5 text-emerald-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Tersertifikasi</span>
              </motion.div>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
