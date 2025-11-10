'use client'
import { NavbarGeneral } from "@/components/NavbarGeneral";
import { HerpSection } from "./sections/HeroSection";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SiWhatsapp } from "react-icons/si";
import { FeatureSection } from "./sections/FeatureSection";
import { Stats } from "./sections/Stats";
import { Testimonials } from "./sections/Testimonials";
import { Mision } from "./sections/Mision";
import { NuestrosProgramas } from "./sections/NuestrosProgramas";
import { Preguntas } from "./sections/Preguntas";
import { Cta } from "./sections/Cta";
import { Footer } from "./sections/Footer";
import { motion } from "motion/react";

export default function page() {
  return (
    <div>
 
      <NavbarGeneral/>
      <motion.div
      initial={{opacity:0}}
    transition={{duration:1}}
    whileInView={{opacity:1}}
    >
      <HerpSection/>
      </motion.div>
      <motion.div
      initial={{opacity:0}}
    transition={{duration:1}}
    whileInView={{opacity:1}}
      >
      <Stats/>
      </motion.div>
      <motion.div
      initial={{opacity:0}}
    transition={{duration:1}}
    whileInView={{opacity:1}}
      >
      <FeatureSection/>
      </motion.div>
      <motion.div
      initial={{opacity:0}}
    transition={{duration:1}}
    whileInView={{opacity:1}}
      >
      <NuestrosProgramas/>
      </motion.div>
      <motion.div
      initial={{opacity:0}}
    transition={{duration:1}}
    whileInView={{opacity:1}}
      >
      <Mision/>
      </motion.div>
      <motion.div
      initial={{opacity:0}}
    transition={{duration:1}}
    whileInView={{opacity:1}}
      >
      <Testimonials/>
      </motion.div>
      <motion.div
      initial={{opacity:0}}
    transition={{duration:1}}
    whileInView={{opacity:1}}
      >
      <Preguntas/>
      </motion.div>
      <motion.div
      initial={{opacity:0}}
    transition={{duration:1}}
    whileInView={{opacity:1}}
    >
      <Cta/>
      </motion.div>
      <motion.div
      initial={{opacity:0}}
    transition={{duration:1}}
    whileInView={{opacity:1}}
    >
      <Footer/>
      </motion.div>
    <motion.div
    animate={{scale:[1,1.1,1], rotate:[0,20,0]}}
    transition={{ease:'easeInOut',duration:2.5 , repeat: Infinity}}
    className="fixed bottom-6 right-6 z-50">
      <Button
        variant="ghost"
        size="icon"
        className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-xl transition-all duration-300 ease-in-out"
        asChild
      >
      <Link
        href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F"
        target="_blank"
        aria-label="WhatsApp Retama Escuela de Música"
      >
        <SiWhatsapp className="size-6" />
      </Link>
      </Button>
    </motion.div>

    </div>
  )
}
