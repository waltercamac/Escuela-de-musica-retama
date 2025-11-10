import Image from "next/image"
import { Handshake, HouseHeart, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export const FeatureSection = () => {
  return (
  <div className="overflow-hidden bg-background py-24 sm:py-32">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
      <div className="lg:pt-4 lg:pr-8">
        <div className="lg:max-w-lg">
          <h2 className="text-base font-semibold text-destructive  ">
            Impacto real, desde la primera clase.
          </h2>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-primary   sm:text-5xl">
            Tu talento merece una educación que deje huella.
          </p>
          <p className="mt-6 text-lg text-muted-foreground">
            En Retama, cada clase está diseñada para potenciar tu expresión, técnica y propósito musical. Nuestra metodología combina arte, pedagogía y emoción para que tu aprendizaje no solo se escuche, sino se sienta y permanezca.
          </p>
          <div className="mt-10 max-w-xl space-y-8 text-base text-muted-foreground lg:max-w-none">
            <div className="relative pl-9">
              <div className="inline font-semibold text-foreground">
                <Handshake className="absolute top-1 left-1 size-5 text-primary" />
                Clases que conectan.
              </div>
              <dd className="inline">
                Cada sesión está pensada para que aprendas con propósito, emoción y técnica. No solo tocas: te transformas.
              </dd>
            </div>
            <div className="relative pl-9">
              <dt className="inline font-semibold text-foreground">
                <HouseHeart className="absolute top-1 left-1 size-5 text-primary" />
                Ambiente seguro y profesional.
              </dt>
              <dd className="inline">
                Espacios protegidos, certificados y diseñados para que te enfoques en lo que importa: tu música.
              </dd>
            </div>
            <div className="relative pl-9">
              <dt className="inline font-semibold text-foreground">
                <TrendingUp className="absolute top-1 left-1 size-5 text-primary" />
                Tu progreso, siempre respaldado.
              </dt>
              <dd className="inline">
                Guardamos tu avance, tus materiales y tus logros. Porque tu crecimiento merece continuidad y cuidado.
              </dd>
            </div>
            <div className="mt-12">
            <Button variant="secondary"><Link href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F">Quiero formar parte </Link></Button>
          </div>
          </div>
        </div>
      </div>
      <div className="w-3xl max-w-none rounded-xl shadow-xl ring-1 ring-border sm:w-228 md:-ml-4 lg:ml-0">
        <Image
          src="/programa/programa.webp"
          alt="nuestros programas"
          width={2432}
          height={1442}
        />
      </div>
    </div>
  </div>
</div>


  )
}
