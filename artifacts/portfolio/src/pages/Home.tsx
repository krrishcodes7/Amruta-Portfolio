import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import profilePhoto from "@assets/IMG-20260225-WA0013_1779857293295.jpg";
import sscImg from "@assets/IMG-20260526-WA0011_1779857293311.jpg";
import hscImg from "@assets/IMG-20260526-WA0012_1779857293326.jpg";
import baImg from "@assets/IMG-20260526-WA0013_1779857293340.jpg";
import maImg from "@assets/IMG-20260526-WA0010_1779857293276.jpg";
import teaching1 from "@assets/IMG-20260526-WA0005_1779857293400.jpg";
import teaching2 from "@assets/IMG-20260526-WA0006_1779857293379.jpg";
import teaching3 from "@assets/IMG-20260526-WA0007_1779857293361.jpg";

const topics = [
  {
    id: "internship",
    titleMr: "इंटर्नशिप",
    titleEn: "Internship",
    desc: "शाळेतील अध्यापन सराव, निरीक्षण आणि व्यावसायिक अनुभवाचे अभिलेख",
    pdf: "/Internship.pdf",
    color: "from-indigo-600 to-indigo-800",
  },
  {
    id: "learning-teaching",
    titleMr: "अध्ययन आणि अध्यापन",
    titleEn: "201 — Learning and Teaching",
    desc: "बी.एड. अभ्यासक्रम - विषय २०१: अध्ययन-अध्यापन प्रक्रिया, सिद्धांत आणि व्यवहार",
    pdf: "/201_Learning_Teaching.pdf",
    color: "from-violet-600 to-violet-800",
  },
  {
    id: "assessment",
    titleMr: "मूल्यमापन आणि अध्ययन मूल्यांकन",
    titleEn: "202 — Assessment and Evaluation",
    desc: "बी.एड. अभ्यासक्रम - विषय २०२: अध्ययनासाठी मूल्यमापन पद्धती",
    pdf: "/202_Assessment_Evaluation.pdf",
    color: "from-purple-600 to-purple-800",
  },
  {
    id: "iks",
    titleMr: "भारतीय ज्ञान परंपरा",
    titleEn: "203 — Indian Knowledge System (IKS)",
    desc: "बी.एड. अभ्यासक्रम - विषय २०३: भारतीय ज्ञान प्रणाली, संस्कृती आणि तत्त्वज्ञान",
    pdf: "/203_IKS.pdf",
    color: "from-amber-600 to-amber-800",
  },
  {
    id: "ict",
    titleMr: "ICT — माहिती व तंत्रज्ञान",
    titleEn: "ICT in Education",
    desc: "शिक्षणात माहिती व संप्रेषण तंत्रज्ञानाचा वापर, डिजिटल साधने आणि ई-लर्निंग",
    pdf: "/ICT.pdf",
    color: "from-teal-600 to-teal-800",
  },
  {
    id: "samuday",
    titleMr: "समुदाय उपक्रम",
    titleEn: "Samuday Upkram",
    desc: "सामाजिक जबाबदारी, समुदायाशी संवाद आणि शालेय परिसरातील सामाजिक उपक्रम",
    pdf: "/Samuday_Upkram.pdf",
    color: "from-green-600 to-green-800",
  },
  {
    id: "sarav-path",
    titleMr: "सराव पाठ",
    titleEn: "Sarav Path — Practice Lessons",
    desc: "नियोजित पाठ योजना, अध्यापन सराव आणि वर्ग अनुभवाचे दस्तावेजीकरण",
    pdf: "/Sarav_Path.pdf",
    color: "from-rose-600 to-rose-800",
  },
];

export default function Home() {
  const [activePdf, setActivePdf] = useState<{ title: string; pdf: string } | null>(null);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex flex-wrap justify-center gap-4 md:gap-8 text-sm md:text-base font-medium">
          <a href="#hero" onClick={(e) => scrollTo(e, "hero")} className="hover:text-secondary transition-colors duration-200">मुखपृष्ठ</a>
          <a href="#intro" onClick={(e) => scrollTo(e, "intro")} className="hover:text-secondary transition-colors duration-200">प्रस्तावना</a>
          <a href="#details" onClick={(e) => scrollTo(e, "details")} className="hover:text-secondary transition-colors duration-200">वैयक्तिक माहिती</a>
          <a href="#philosophy" onClick={(e) => scrollTo(e, "philosophy")} className="hover:text-secondary transition-colors duration-200">अध्यापन तत्त्वज्ञान</a>
          <a href="#goals" onClick={(e) => scrollTo(e, "goals")} className="hover:text-secondary transition-colors duration-200">उद्दिष्टे</a>
          <a href="#education" onClick={(e) => scrollTo(e, "education")} className="hover:text-secondary transition-colors duration-200">पात्रता</a>
          <a href="#gallery" onClick={(e) => scrollTo(e, "gallery")} className="hover:text-secondary transition-colors duration-200">उपक्रम</a>
          <a href="#documents" onClick={(e) => scrollTo(e, "documents")} className="hover:text-secondary transition-colors duration-200">कागदपत्रे</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 relative overflow-hidden flex flex-col items-center justify-center text-center border-b border-border/50">
        <div className="absolute inset-0 bg-primary/5 pattern-diagonal-lines opacity-20 pointer-events-none" />
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
        >
          <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-background shadow-xl shadow-primary/20 mb-8 ring-2 ring-primary ring-offset-4 ring-offset-background">
            <img 
              src={profilePhoto} 
              alt="अमृता दत्तात्रय जाधव" 
              className="w-full h-full object-cover object-top"
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-primary">
            अमृता दत्तात्रय जाधव
          </h1>
          <p className="text-lg md:text-2xl text-foreground/80 font-medium max-w-2xl leading-relaxed">
            श्री शिवाजी शिक्षण प्रसारक मंडळाचे, शिक्षण शास्त्र महाविद्यालय सासवड ची विद्यार्थी शिक्षक
          </p>
          <div className="mt-8 h-1 w-24 bg-secondary rounded-full" />
        </motion.div>
      </section>

      {/* Portfolio Introduction */}
      <section id="intro" className="py-20 md:py-32 px-4 bg-white/50">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-primary flex items-center gap-4">
            <span className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm">०१</span>
            Portfolio प्रस्तावना
          </h2>
          <div className="prose prose-lg text-foreground/80 leading-loose">
            <p>नमस्कार,</p>
            <p>मी अमृता दत्तात्रय जाधव — श्री शिवाजी शिक्षण प्रसारक मंडळाचे, शिक्षण शास्त्र महाविद्यालय सासवड ची विद्यार्थी शिक्षक.</p>
            <p>हा ई-पोर्ट पोलिओ प्रथम वर्ष बी. एड शैक्षणिक वर्ष २०२५-२६ दरम्यानचा माझा शैक्षणिक प्रवास, अध्यापन कौशल्ये, चिंतन आणि व्यावसायिक वाढ दर्शवतो.</p>
            <p>यात माझ्या शिकण्याचे पुरावे, पाठ नियोजन, अध्यापन सराव, उपक्रम, डिजिटल अध्यापन कौशल्ये आणि भविष्यातील शिक्षक म्हणून माझ्या विकासाचे प्रतिबिंब दर्शवणारे विचार यांचा समावेश आहे.</p>
          </div>
        </motion.div>
      </section>

      {/* Personal Details */}
      <section id="details" className="py-20 md:py-32 px-4 border-t border-border/50">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-primary flex items-center gap-4">
            <span className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm">०२</span>
            वैयक्तिक माहिती
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "पूर्ण नाव", value: "Jadhav Amruta Dattatray" },
              { label: "जन्मतारीख", value: "28/12/1999" },
              { label: "पत्ता", value: "At Nasrapur, Tal-Bhor, Dist - Pune" },
              { label: "मोबाईल नंबर", value: "9075376806" },
              { label: "ईमेल आयडी", value: "amrutajadhav2812@gmail.com" },
              { label: "आवडते छंद", value: "वाचन, चित्रकला" }
            ].map((item, i) => (
              <div key={i} className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <p className="text-sm text-foreground/50 font-medium mb-1">{item.label}</p>
                <p className="text-lg font-semibold text-primary">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Teaching Philosophy */}
      <section id="philosophy" className="py-24 md:py-40 px-4 bg-primary text-primary-foreground relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent pointer-events-none" />
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-secondary">माझे अध्यापन तत्त्वज्ञान</h2>
          <blockquote className="text-2xl md:text-4xl leading-relaxed md:leading-normal font-light italic">
            "माझ्या मते, शिक्षण म्हणजे केवळ पुस्तकी ज्ञान देणे नव्हे, तर विद्यार्थ्यांचा सर्वांगीण विकास करणे होय. मी माझ्या वर्गात प्रत्येक विद्यार्थ्याला समजून घेऊन, आधुनिक तंत्रज्ञानाचा (ICT) वापर करून आनंददायी वातावरणात शिकवण्यावर भर देईन. विद्यार्थ्यांना केवळ घोकंपट्टी न शिकवता, त्यांच्यात क्रिटिकल थिंकिंग (विचार करण्याची क्षमता) वाढवणे हे माझे ध्येय असेल."
          </blockquote>
        </motion.div>
      </section>

      {/* Career Goals */}
      <section id="goals" className="py-20 md:py-32 px-4 border-b border-border/50 bg-white/30">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-primary flex items-center gap-4">
            <span className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm">०३</span>
            व्यावसायिक उद्दिष्टे
          </h2>
          <ul className="space-y-6">
            {[
              "B.Ed चा अभ्यासक्रम उत्कृष्ट गुणांनी पूर्ण करणे",
              "शिक्षक पात्रता परीक्षा (TET/TAIT) पास होणे",
              "आदर्श आणि तंत्रस्नेही (Tech-savvy) शिक्षक म्हणून काम करणे"
            ].map((goal, i) => (
              <li key={i} className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border shadow-sm">
                <div className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-lg md:text-xl font-medium text-foreground/90">{goal}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* Education & Academic Records */}
      <section id="education" className="py-20 md:py-32 px-4">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-primary flex items-center gap-4">
            <span className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm">०४</span>
            शैक्षणिक पात्रता
          </h2>
          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {[
              { title: "SSC (2016)", desc: "DISTINCTION, 79.40%", img: sscImg },
              { title: "HSC (2018)", desc: "69.85%", img: hscImg },
              { title: "B.A. (2021)", desc: "First Class with Distinction", img: baImg },
              { title: "M.A. English (2023)", desc: "CGPA 7.19, Grade B+", img: maImg }
            ].map((edu, i) => (
              <motion.div key={i} variants={fadeInUp} className="group flex flex-col bg-card rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="p-6 bg-primary text-primary-foreground">
                  <h3 className="text-xl font-bold">{edu.title}</h3>
                  <p className="text-primary-foreground/80 mt-1">{edu.desc}</p>
                </div>
                <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                  <img 
                    src={edu.img} 
                    alt={edu.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Teaching Activities Gallery */}
      <section id="gallery" className="py-20 md:py-32 px-4 bg-muted/30 border-t border-border/50">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-primary flex items-center gap-4">
            <span className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm">०५</span>
            शैक्षणिक प्रवास आणि उपक्रम
          </h2>
          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { title: "वर्गातील अध्यापन", img: teaching1 },
              { title: "ICT आधारित अध्यापन", img: teaching2 },
              { title: "शालेय उपक्रम", img: teaching3 }
            ].map((activity, i) => (
              <motion.div key={i} variants={fadeInUp} className="group relative rounded-2xl overflow-hidden shadow-lg aspect-square">
                <img 
                  src={activity.img} 
                  alt={activity.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white text-xl font-bold drop-shadow-md">{activity.title}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Documents Section */}
      <section id="documents" className="py-20 md:py-32 px-4 border-t border-border/50">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary flex items-center gap-4">
            <span className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary text-sm">०६</span>
            अभ्यासक्रम विषय आणि कागदपत्रे
          </h2>
          <p className="text-foreground/60 mb-12 text-lg">
            बी.एड. प्रथम वर्षातील विविध विषयांचे कार्य, उपक्रम आणि अहवाल
          </p>
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {topics.map((topic) => (
              <motion.div
                key={topic.id}
                variants={fadeInUp}
                data-testid={`card-topic-${topic.id}`}
                className="group flex flex-col rounded-2xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`bg-gradient-to-br ${topic.color} p-6 text-white`}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/70 mb-1">{topic.titleEn}</p>
                  <h3 className="text-xl font-bold leading-snug">{topic.titleMr}</h3>
                </div>
                <div className="flex flex-col flex-1 p-5 gap-4">
                  <p className="text-sm text-foreground/70 leading-relaxed flex-1">{topic.desc}</p>
                  <div className="flex gap-3 pt-2">
                    <button
                      data-testid={`btn-view-${topic.id}`}
                      onClick={() => setActivePdf({ title: topic.titleMr, pdf: topic.pdf })}
                      className="flex-1 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors duration-200"
                    >
                      पहा
                    </button>
                    <a
                      data-testid={`link-download-${topic.id}`}
                      href={topic.pdf}
                      download
                      className="flex-1 px-4 py-2.5 rounded-xl border border-border text-sm font-semibold text-foreground/70 hover:bg-muted transition-colors duration-200 text-center"
                    >
                      डाउनलोड
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* PDF Viewer Modal */}
      <AnimatePresence>
        {activePdf && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setActivePdf(null)}
            data-testid="modal-pdf-overlay"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-border"
              data-testid="modal-pdf-content"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-primary text-primary-foreground">
                <h3 className="text-lg font-bold">{activePdf.title}</h3>
                <div className="flex items-center gap-3">
                  <a
                    href={activePdf.pdf}
                    download
                    className="text-sm px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 transition-colors"
                    data-testid="modal-btn-download"
                  >
                    डाउनलोड
                  </a>
                  <button
                    onClick={() => setActivePdf(null)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors text-primary-foreground font-bold text-lg"
                    data-testid="modal-btn-close"
                  >
                    ×
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <iframe
                  src={activePdf.pdf}
                  className="w-full h-full min-h-[70vh]"
                  title={activePdf.title}
                  data-testid="modal-iframe-pdf"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-4 text-center border-t-4 border-secondary">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg md:text-xl font-medium mb-2">© 2026 अमृता दत्तात्रय जाधव</p>
          <p className="text-primary-foreground/70">B.Ed प्रथम वर्ष | शिक्षण शास्त्र महाविद्यालय सासवड</p>
        </div>
      </footer>
    </div>
  );
}
