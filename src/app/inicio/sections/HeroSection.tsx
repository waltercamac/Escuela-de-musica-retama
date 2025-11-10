import { BackgroundRippleEffect } from '@/components/ui/background-ripple-effect'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'


export const HerpSection = () => {
  return (
 <div className="relative flex min-h-screen w-full flex-col items-start justify-start overflow-hidden px-6 bg-background">
  <div className="mt-50 w-full">
    <BackgroundRippleEffect />
    <h1 className="relative font-bold sm:text-7xl text-balance tracking-tight z-10 mx-auto max-w-4xl text-center text-4xl text-primary  md:text-4xl lg:text-7xl">
      Comienza tu camino musical hoy
    </h1>
    <p className="mt-8 text-lg font-medium text-pretty sm:text-xl/8 relative z-10 mx-auto max-w-xl text-center text-muted-foreground">
      Inscríbete en Retama y transforma tu talento en experiencia. Educación real, impacto duradero.
    </p>
    <div className="mt-10 relative z-10 flex items-center justify-center gap-x-6">
      <Button variant="destructiveVariant">
        <Link href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F">Comienza tu historia</Link>
      </Button>
      <Button variant="transparent">
        <Link href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F">Ver programas</Link>
      </Button>
    </div>
  </div>

  <div className="w-full h-auto max-w-5xl mx-auto mt-8">
    <Image
      src="/inicio/inicio.webp"
      alt="Concierto de Alumnos"
      width={600}
      height={600}
      className="w-full h-auto mt-10 object-cover rounded-xl shadow-md ring-1 ring-border"
    />
  </div>
</div>


  )
}


