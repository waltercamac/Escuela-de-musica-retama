'use client'
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"




const testimonios = [
  {
    texto: "Yo solo quería cantar bien, pero acá descubrí que mi voz también puede emocionar. Me ayudaron a soltarme, a confiar. Ahora disfruto cada vez que canto.",
    nombre: "Herbert Amiquero",
    cargo: "Alumno de Canto",
    imagen: '/testimoni/testimonio-1.png',
  },
  {
    texto: "Cuando empecé, apenas sabía agarrar la guitarra. Acá me enseñaron a entenderla, a disfrutar cada acorde. Ahora tocar es parte de mí.",
    nombre: "Luis Mendoza",
    cargo: "Alumno de Guitarra",
    imagen: '/testimoni/testimonio-2.png',
  },
  {
    texto: "Llegué sin saber nada, solo con ganas. Hoy toco como nunca imaginé. Esta escuela me dio confianza, técnica… y amor por la música.",
    nombre: "Mayte",
    cargo: "Alumna de Guitarra",
    imagen: '/testimoni/testimonio-3.png',
  },
  {
    texto: "Nunca había tocado un instrumento, pero acá me sentí libre para aprender. El saxofón se volvió mi voz, y ahora no quiero soltarlo.",
    nombre: "Nilton",
    cargo: "Alumno de saxofón",
    imagen: '/testimoni/testimonio-4.png',
  },
  {
    texto: "Llegué con 8 años y apenas conocía las cuerdas. Hoy soy nivel avanzado y toco repertorios completos. Crecí con esta escuela, y la música ya es parte de mí.",
    nombre: "Benjamin Huaytalla",
    cargo: "Alumno de Guitarra",
    imagen: '/testimoni/testimonio-5.png',
  },
  // Agrega más testimonios aquí
];


export const Testimonials = () => {
  
  return (
 <section className="relative isolate  overflow-hidden bg-background   py-40 sm:py-52" id="testimonios">
  {/* Fondo decorativo institucional */}
  <div className="absolute inset-0  -z-10 bg-[radial-gradient(45rem_50rem_at_top,var(--accent))] opacity-10"></div>
  <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-transparent shadow-xl ring-1 shadow-primary/5 ring-foreground/5 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center"></div>

  <div className="mx-auto max-w-2xl lg:max-w-4xl">
    <h2 className="text-center text-3xl font-bold text-primary  ">Lo que dicen nuestros artistas</h2>

    <div className="relative w-full mt-10">
      <Carousel
      autoplay={3000}
       opts={{
        loop: true,
       }}
       
        className="w-full"
        
      >
        <CarouselContent>
          {testimonios.map((testimonio, index) => (
            <CarouselItem key={index}>
              <figure className="text-center px-4">
                <blockquote className="text-xl font-semibold text-foreground sm:text-2xl">
                  <p>“{testimonio.texto}”</p>
                </blockquote>
                <figcaption className="mt-6">
                  <Image
                    width={100}
                    height={100}
                    src={testimonio.imagen}
                    alt={testimonio.nombre}
                    className="mx-auto size-10 rounded-full ring-2 ring-primary"
                  />
                  <div className="mt-4 flex items-center justify-center space-x-3 text-base">
                    <div className="font-semibold text-foreground">{testimonio.nombre}</div>
                    <svg viewBox="0 0 2 2" width="3" height="3" aria-hidden="true" className="fill-foreground">
                      <circle r="1" cx="1" cy="1" />
                    </svg>
                    <div className="text-muted-foreground">{testimonio.cargo}</div>
                  </div>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Flechas adaptadas */}
        <div className=" hidden  sm:inline">

        <CarouselPrevious  variant={'action'} />
        <CarouselNext variant={'action'} />
        </div>
      </Carousel>
    </div>
  </div>
</section>



  )
}
