import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { designWorks, type DesignWork } from "../data/portfolio";
import { publicAsset } from "../utils/assets";
import AnimatedSection from "./AnimatedSection";

export default function DesignPortfolio() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedDesign, setSelectedDesign] = useState<DesignWork | null>(null);
  const categories = ["Semua", ...new Set(designWorks.map((design) => design.category))];
  const filteredDesigns =
    selectedCategory === "Semua"
      ? designWorks
      : designWorks.filter((design) => design.category === selectedCategory);

  useEffect(() => {
    if (!selectedDesign) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedDesign(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedDesign]);

  return (
    <section
      id="designs"
      className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-800/50 relative overflow-hidden transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-10 sm:mb-12">
          <span className="inline-block px-4 py-1.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full mb-4">
            Portofolio Desain
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
            Karya Desain Saya
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            Kumpulan desain yang telah saya buat dan edit.
          </p>
        </AnimatedSection>

        {designWorks.length === 0 ? (
          <AnimatedSection>
            <div className="max-w-2xl mx-auto rounded-3xl border border-dashed border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800 p-8 sm:p-12 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                <svg className="w-7 h-7 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Galeri desain siap diisi
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Tambahkan gambar desainmu untuk mulai menampilkan karya di sini.
              </p>
            </div>
          </AnimatedSection>
        ) : (
          <>
            <AnimatedSection delay={0.1} className="flex flex-wrap justify-center gap-2 mb-8">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700"
                  }`}
                >
                  {category}
                </button>
              ))}
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredDesigns.map((design, index) => (
                <AnimatedSection key={design.image} delay={index * 0.05}>
                  <motion.button
                    type="button"
                    onClick={() => setSelectedDesign(design)}
                    whileHover={{ y: -5 }}
                    className="group w-full overflow-hidden rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-left shadow-sm hover:shadow-lg transition-shadow"
                    aria-label={`Lihat desain ${design.title}`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-700">
                      <img
                        src={publicAsset(design.image)}
                        alt={design.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 sm:p-5">
                      <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {design.category}
                      </span>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white mt-1">
                        {design.title}
                      </h3>
                      {design.description && (
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                          {design.description}
                        </p>
                      )}
                      {design.tools && design.tools.length > 0 && (
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-3">
                          {design.tools.join(" · ")}
                        </p>
                      )}
                    </div>
                  </motion.button>
                </AnimatedSection>
              ))}
            </div>
          </>
        )}

        <AnimatePresence>
          {selectedDesign && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4"
              onClick={() => setSelectedDesign(null)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="selected-design-title"
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelectedDesign(null)}
                  className="absolute top-3 right-3 z-10 rounded-full bg-slate-950/70 p-2 text-white hover:bg-slate-950"
                  aria-label="Tutup gambar"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="bg-slate-100 dark:bg-slate-800 p-2 sm:p-4">
                  <img
                    src={publicAsset(selectedDesign.image)}
                    alt={selectedDesign.title}
                    className="mx-auto max-h-[70vh] w-full object-contain"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {selectedDesign.category}
                  </p>
                  <h3 id="selected-design-title" className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                    {selectedDesign.title}
                  </h3>
                  {selectedDesign.description && (
                    <p className="text-slate-600 dark:text-slate-300 mt-2">{selectedDesign.description}</p>
                  )}
                  {selectedDesign.tools && selectedDesign.tools.length > 0 && (
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
                      {selectedDesign.tools.join(" · ")}
                    </p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
