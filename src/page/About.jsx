import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import LightRays from "@/components/LightRays";
import biodata from "../data/biodata.json";
import ShinyText from "@/components/ShinyText";
import RotatingText from "@/components/RotatingText";
import SpotlightCard from "@/components/SpotlightCard";
import SpecularButton from "@/components/SpecularButton";
import DecryptedText from "@/components/DecryptedText";

const About = () => {
  return (
    <div className="relative min-h-screen text-white pt-24 pb-20 px-4 md:px-8 font-sans overflow-x-hidden">
      {/* Background LightRays */}
      <div className="fixed inset-0 z-0 bg-black pointer-events-none">
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={0.8}
          lightSpread={0.5}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.08}
          noiseAmount={0}
          distortion={0}
          pulsating={false}
          fadeDistance={1}
          saturation={1}
        />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {/* Title Section (Header) */}
        <div className="text-center mb-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900/80 border border-neutral-800 text-xs text-neutral-400 mb-4 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            Available for collaboration
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-3">
            <DecryptedText
              text="ABOUT ME"
              animateOn="view"
              revealDirection="center"
              speed={50}
              className="text-white font-mono tracking-widest font-black uppercase"
              encryptedClassName="text-neutral-600 font-mono tracking-widest"
            />
          </h1>
          <p className="text-neutral-400 text-xs md:text-sm max-w-md">
            Discover my background, skills, and education as a Software & Game Developer.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-4">
          {/* Card 1: Bio Story */}
          <SpotlightCard className="col-span-1 md:col-span-2 md:row-span-2 bg-neutral-900/60 border-neutral-800/80 backdrop-blur-md flex flex-col justify-between h-full space-y-6">
            <div>
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <span className="text-xs uppercase tracking-widest text-neutral-500 font-bold block mb-1">
                    {biodata.title}
                  </span>
                  <h2 className="text-3xl font-extrabold text-white">
                    <ShinyText
                      text={biodata.name}
                      speed={3}
                      className="font-bold"
                      color="#ffffff"
                      shineColor="#a3a3a3"
                    />
                  </h2>
                  <span className="text-sm text-neutral-400 font-mono mt-1 block">
                    @{biodata.nickname.toLowerCase()}
                  </span>
                </div>
                <div className="px-3 py-1 bg-neutral-800/80 rounded-xl border border-neutral-700/50 text-xs font-mono text-neutral-300">
                  <RotatingText
                    texts={biodata.skills}
                    mainClassName="overflow-hidden py-0.5"
                    staggerFrom="last"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-120%" }}
                    staggerDuration={0.025}
                    splitLevelClassName="overflow-hidden"
                    transition={{ type: "spring", damping: 30, stiffness: 400 }}
                    rotationInterval={2000}
                    splitBy="characters"
                    auto
                    loop
                  />
                </div>
              </div>

              <div className="mt-8 space-y-4 text-neutral-300 text-sm md:text-base leading-relaxed">
                <p>
                  Halo! Saya adalah seorang siswa di <strong className="text-white">{biodata.education[0].school}</strong>, mendalami keahlian di bidang <strong className="text-white">{biodata.education[0].major}</strong>. Saya memiliki passion yang mendalam dalam merancang sistem web yang estetis, cepat, dan mudah digunakan.
                </p>
                <p>
                  Dengan fokus pada pengembangan modern, saya terus memperkuat kemampuan saya dalam menggunakan <strong className="text-white">React</strong> dan <strong className="text-white">Tailwind CSS</strong> untuk antarmuka pengguna, serta <strong className="text-white">Laravel</strong> untuk manajemen server dan basis data. Saya percaya bahwa kode yang bersih dan antarmuka yang dipoles dengan baik adalah kunci utama dalam menciptakan produk digital yang sukses.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-800/60 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-neutral-500 block uppercase tracking-wider mb-0.5">Location</span>
                <span className="font-medium text-neutral-200">{biodata.contact.location}</span>
              </div>
              <div>
                <span className="text-neutral-500 block uppercase tracking-wider mb-0.5">Experience</span>
                <span className="font-medium text-neutral-200">
                  {biodata.stats.experience === "-" ? "Learning & Building" : biodata.stats.experience}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-neutral-500 block uppercase tracking-wider mb-0.5">Current Focus</span>
                <span className="font-medium text-neutral-200">Interactive Web Apps</span>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Stats */}
          <SpotlightCard className="col-span-1 bg-neutral-900/60 border-neutral-800/80 backdrop-blur-md flex flex-col justify-between h-full min-h-[220px]">
            <span className="text-xs uppercase tracking-widest text-neutral-500 font-bold block mb-4">
              Key Metrics
            </span>
            <div className="grid grid-cols-2 gap-4 my-auto">
              <div className="bg-neutral-950/40 p-4 rounded-2xl border border-neutral-800/60 hover:border-neutral-700/60 transition-all flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-black text-white bg-gradient-to-br from-indigo-400 to-purple-600 bg-clip-text text-transparent">
                  {biodata.stats.projects}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 mt-1 font-mono">
                  Projects
                </span>
              </div>
              <div className="bg-neutral-950/40 p-4 rounded-2xl border border-neutral-800/60 hover:border-neutral-700/60 transition-all flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-black text-white bg-gradient-to-br from-pink-400 to-rose-600 bg-clip-text text-transparent">
                  {biodata.stats.certificates}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 mt-1 font-mono">
                  Certificates
                </span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-neutral-850 text-center">
              <p className="text-[11px] text-neutral-500 italic">
                "The best way to predict the future is to invent it."
              </p>
            </div>
          </SpotlightCard>

          {/* Card 3: Tech Stack */}
          <SpotlightCard className="col-span-1 bg-neutral-900/60 border-neutral-800/80 backdrop-blur-md flex flex-col h-full justify-between space-y-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-neutral-500 font-bold block">
                Skills & Tech Stack
              </span>
              <div className="flex flex-wrap gap-2 pt-4">
                {biodata.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 text-xs font-mono font-semibold bg-neutral-950/60 text-neutral-300 rounded-xl border border-neutral-800 hover:border-indigo-500 hover:text-white transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-2">
              <p className="text-[11px] text-neutral-500 leading-relaxed">
                Specialized in building fullstack apps with modern design patterns and performant code.
              </p>
            </div>
          </SpotlightCard>

          {/* Card 4: Education */}
          <SpotlightCard className="col-span-1 bg-neutral-900/60 border-neutral-800/80 backdrop-blur-md flex flex-col h-full justify-between space-y-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-neutral-500 font-bold block mb-4">
                Education
              </span>
              <div className="relative pl-4 border-l border-neutral-800 space-y-5 py-1">
                {biodata.education.map((edu, index) => (
                  <div key={index} className="relative pl-2">
                    <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-indigo-500 border-2 border-neutral-950" />
                    <div>
                      <span className="text-[9px] font-mono text-indigo-400 font-bold px-2 py-0.5 bg-indigo-500/10 rounded-full border border-indigo-500/20">
                        {edu.year.trim()}
                      </span>
                      <h4 className="text-xs font-bold text-white mt-1 leading-snug">
                        {edu.school}
                      </h4>
                      {edu.major !== "-" && (
                        <p className="text-[10px] text-neutral-400 mt-0.5">
                          {edu.major}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[10px] text-neutral-500 leading-relaxed">
              Perjalanan akademik saya dalam menuntut ilmu dari sekolah dasar hingga kejuruan.
            </p>
          </SpotlightCard>

          {/* Card 5: Connect */}
          <SpotlightCard className="col-span-1 bg-neutral-900/60 border-neutral-800/80 backdrop-blur-md flex flex-col h-full justify-between space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-neutral-500 font-bold block mb-4">
                Get in Touch
              </span>
              <div className="space-y-2.5">
                <a
                  href={`mailto:${biodata.contact.email}`}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-neutral-950/40 border border-neutral-800 hover:border-neutral-700 transition-all text-xs text-neutral-300 group"
                >
                  <Mail className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                  <span className="truncate">{biodata.contact.email}</span>
                </a>
                <a
                  href={`tel:${biodata.contact.phone}`}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-neutral-950/40 border border-neutral-800 hover:border-neutral-700 transition-all text-xs text-neutral-300 group"
                >
                  <Phone className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                  <span>{biodata.contact.phone}</span>
                </a>
                <div
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-neutral-950/40 border border-neutral-800 text-xs text-neutral-300"
                >
                  <MapPin className="w-4 h-4 text-neutral-400" />
                  <span>{biodata.contact.location}</span>
                </div>
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold block mb-2">
                Social Networks
              </span>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <a
                  href={biodata.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center p-2 rounded-xl bg-neutral-950/60 border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900 transition-all group"
                  title="GitHub"
                >
                  <svg className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                </a>
                <a
                  href={biodata.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center p-2 rounded-xl bg-neutral-950/60 border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900 transition-all group"
                  title="LinkedIn"
                >
                  <svg className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a
                  href={biodata.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center p-2 rounded-xl bg-neutral-950/60 border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900 transition-all group"
                  title="Instagram"
                >
                  <svg className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
              </div>
              <SpecularButton
                size="sm"
                radius={12}
                textColor="#f5f5f5"
                lineColor="#ffffff"
                baseColor="#171717"
                className="w-full text-center py-2.5 justify-center font-bold"
                autoAnimate={true}
                onClick={() => window.location.href = `mailto:${biodata.contact.email}`}
              >
                Send Email
              </SpecularButton>
            </div>
          </SpotlightCard>

          {/* Card 6: Interactive Portals */}
          <SpotlightCard className="col-span-1 bg-neutral-900/60 border-neutral-800/80 backdrop-blur-md flex flex-col h-full justify-between space-y-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-neutral-500 font-bold block mb-4">
                Interactive Portals
              </span>
              <div className="space-y-3">
                <a
                  href="/project"
                  className="group block p-3 rounded-xl bg-neutral-950/40 border border-neutral-800 hover:border-indigo-500/50 hover:bg-neutral-900/40 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-200 group-hover:text-indigo-400 transition-colors">
                      My Projects
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-500 group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <p className="text-[11px] text-neutral-400 mt-1">
                    Explore the projects I have developed and deployed.
                  </p>
                </a>
                <a
                  href="/todo"
                  className="group block p-3 rounded-xl bg-neutral-950/40 border border-neutral-800 hover:border-purple-500/50 hover:bg-neutral-900/40 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-200 group-hover:text-purple-400 transition-colors">
                      Todo Planner
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-500 group-hover:text-purple-400 transition-colors" />
                  </div>
                  <p className="text-[11px] text-neutral-400 mt-1">
                    Check or manage real-time tasks using my custom planner.
                  </p>
                </a>
              </div>
            </div>
            <p className="text-[10px] text-neutral-500">
              Built with React, React Router, and ReactBits.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
};

export default About;
