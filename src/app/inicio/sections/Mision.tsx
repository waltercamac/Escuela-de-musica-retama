import { Button } from "@/components/ui/button"
import { LucideFlame, LucideMountain } from "lucide-react"
import Image from "next/image"
import Link from "next/link"


export const Mision = () => {
  return (
    <section className="relative isolate overflow-hidden px-6 py-24 sm:py-32 lg:overflow-visible lg:px-0 bg-background" id="mision-vision">
      {/* Patrón decorativo institucional */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <svg
          aria-hidden="true"
          className="absolute top-0 left-[max(50%,25rem)] h-256 w-512 -translate-x-1/2 mask-[radial-gradient(64rem_64rem_at_top,white,transparent)] stroke-muted opacity-50"
        >
          <defs>
            <pattern
              id="retama-grid"
              width="200"
              height="200"
              x="50%"
              y="-1"
              patternUnits="userSpaceOnUse"
            >
              <path d="M100 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          <svg x="50%" y="-1" className="overflow-visible fill-muted/50">
            <path d="M-100.5 0h201v201h-201Z M699.5 0h201v201h-201Z M499.5 400h201v201h-201Z M-300.5 600h201v201h-201Z" strokeWidth="0" />
          </svg>
          <rect width="100%" height="100%" fill="url(#retama-grid)" strokeWidth="0" />
        </svg>
      </div>
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
        {/* Título y descripción */}
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="lg:max-w-lg">
              <p className="text-base font-semibold text-destructive  ">Misión y Visión</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-primary  sm:text-5xl">
                Formamos músicos con alma, identidad y propósito
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Fomentamos la formación musical integral en Ayacucho, impulsando el arte como medio de desarrollo personal y social.
              </p>
            </div>
          </div>
        </div>

        {/* Imagen sticky */}
        <div className="-mt-12 -ml-12 p-12 lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:overflow-hidden">
          <Image
            src="/img-profesores/equipo.jpg"
            alt="Captura del programa"
            className="w-3xl max-w-none rounded-xl bg-card shadow-xl ring-1 ring-border/10 sm:w-[912px]"
            width={300}
            height={600}
          />
        </div>

        {/* Lista de beneficios */}
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="max-w-xl text-base text-muted-foreground lg:max-w-lg">

              <ul role="list" className="mt-8 space-y-8">
                <li className="flex gap-x-3">
                  
                  <LucideFlame  className="mt-1 size-5 flex-none text-primary"/>
                  <span>
                    <h2 className="text-2xl font-bold text-foreground">Nuestra Misión</h2>
                    <p className="mt-4">
                      promover una formación musical integral basada en la sensibilidad, la disciplina y el compromiso social.
                    </p>
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <LucideMountain className="mt-1 size-5 flex-none text-primary"/>
                  <span>
                    <h2 className="text-2xl font-bold text-foreground">Nuestra Visión</h2>
                    <p className="mt-4">
                       consolidarnos como la principal escuela de música de Ayacucho, reconocida por su excelencia artística, inclusión y compromiso con la formación integral de cada estudiante.
                    </p>
                  </span>
                </li>

             


              </ul>


              <h2 className="mt-16 text-2xl font-bold tracking-tight text-foreground">
                Más que enseñar música, sembramos esperanza y propósito.
              </h2>
              <p className="mt-6 text-muted-foreground">
                En Retama entendemos la música como un lenguaje que une, inspira y transforma.
                Formamos artistas con propósito y corazón.
              </p>
                
            </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 px-6">
          <Button variant="secondary" className="w-full sm:w-auto"><Link href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F"
          >Nuestra historia</Link></Button>
          <Button variant="transparent" className="w-full sm:w-auto"> <Link href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F">Únete hoy</Link></Button>
        </div>
          </div>
        </div>
      </div>

    </section>

  )
}
