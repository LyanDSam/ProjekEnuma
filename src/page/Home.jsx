import { motion } from "motion/react";
import { HoleBackground } from "@/components/animate-ui/components/backgrounds/hole";
import { LiquidButton } from "@/components/animate-ui/components/buttons/liquid";
import DecryptedText from "@/components/DecryptedText";
import ShinyText from "@/components/ShinyText";

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black font-sans">
      {/* Background remains exactly the same */}
      <HoleBackground
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        strokeColor="#737373"
      />

      {/* Animated Content Container (Centered) */}
      <div className="z-10 p-4 max-w-2xl flex flex-col gap-5 text-center items-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white w-full">
        
        {/* Welcome Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/80 border border-neutral-800 text-xs text-neutral-400 mb-2 backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
          Welcome to my workspace
        </motion.div>

        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="space-y-3"
        >
          <h1 className="font-medium text-lg md:text-xl text-neutral-400">
            Hello, My Name is{" "}
            <span className="text-3xl md:text-5xl font-black block mt-2 text-white tracking-tight">
              <DecryptedText
                text="Samuel Lyandro Saputra"
                animateOn="view"
                revealDirection="center"
                speed={45}
                className="font-black"
                encryptedClassName="text-neutral-500 font-black"
              />
            </span>
          </h1>

          <h2 className="font-semibold text-sm md:text-base text-neutral-400 italic">
            <ShinyText
              text="Building modern, fast, and user-focused web experiences."
              speed={4}
              className="text-neutral-400"
            />
          </h2>
        </motion.div>

        {/* Bio Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="max-w-lg text-xs md:text-sm text-neutral-300 leading-relaxed font-normal"
        >
          Saya adalah siswa SMK yang berfokus pada pengembangan aplikasi web
          modern menggunakan <strong className="text-white">React</strong>, <strong className="text-white">Next.js</strong>, <strong className="text-white">Laravel</strong>, dan <strong className="text-white">Supabase</strong>. Saya
          menikmati memecahkan masalah melalui logika, desain yang bersih, dan
          pengalaman pengguna yang nyaman. Saat ini saya menempuh pendidikan di{" "}
          <span className="font-bold italic text-neutral-100">
            SMK Negeri 2 Surakarta
          </span>{" "}
          jurusan{" "}
          <span className="font-bold italic text-neutral-100">PPLG</span>.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex gap-4 mt-2"
        >
          <a href="/protofolio">
            <LiquidButton className="px-6 py-2">
              Protofolio
            </LiquidButton>
          </a>
          <a href="/about">
            <LiquidButton className="px-6 py-2">
              About Me
            </LiquidButton>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
