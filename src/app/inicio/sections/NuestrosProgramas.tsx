import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export const NuestrosProgramas = () => {
  return (
<div className="py-24 sm:py-32" id='programas'>
  <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
    <h2 className="text-center text-base/7 font-semibold text-destructive">
      Transformamos talento en legado musical
    </h2>
    <p className="mx-auto mt-2 max-w-lg text-center text-4xl font-semibold tracking-tight text-balance text-primary sm:text-5xl">
      Nuestros programas musicales
    </p>

    <div className="mt-10 grid gap-4  sm:mt-16 lg:grid-cols-3 lg:grid-rows-2">
      {/* Bloque 1 */}
      <div className="relative lg:row-span-2 transition-transform ease-in-out duration-300 hover:scale-102 ">
        <div className="absolute inset-px rounded-lg bg-card lg:rounded-l-4xl "></div>
        <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius)+1px)] lg:rounded-l-[calc(2rem+1px)]">
          <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
            <p className="mt-2 text-lg font-medium tracking-tight text-card-foreground max-lg:text-center">
              Desde los 4 años
            </p>
            <p className="mt-2 max-w-lg text-sm/6 text-muted-foreground max-lg:text-center">
              Ofrecemos clases presenciales desde los 4 años, los más pequeños inician su camino musical con programas de estimulación e iniciación artística.
            </p>
          </div>
          <div className="@container relative min-h-120 w-full grow max-lg:mx-auto max-lg:max-w-sm">
            <div className="absolute inset-x-10 top-10 bottom-0 overflow-hidden rounded-t-[12cqw] border-x-[3cqw] border-t-[3cqw] border-background  bg-popover outline outline-muted">
              <Image src="/programa/estimulacion.webp" width={600} height={400} alt="" className="size-full object-cover object-top" />
            </div>
          </div>
          <div className="mt-auto flex justify-center p-4 pb-6 sm:pb-10">
            <Button variant="secondary" className="w-full max-w-30">
              <Link href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F"> Más información </Link>
            </Button>
          </div>
        </div>
        
        <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-muted lg:rounded-l-4xl"></div>
      </div>

      {/* Bloque 2 */}
      <div className="relative max-lg:row-start-1 transition-transform ease-in-out duration-300 hover:scale-102">
        <div className="absolute inset-px rounded-lg bg-card max-lg:rounded-t-4xl"></div>
        <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
          <div className="px-8 pt-8 sm:px-10 sm:pt-10">
            <p className="mt-2 text-lg font-medium tracking-tight text-card-foreground max-lg:text-center">
              Modalidades flexibles
            </p>
            <p className="mt-2 max-w-lg text-sm/6 text-muted-foreground max-lg:text-center">
              Clases presenciales en nuestra sede o virtuales desde cualquier lugar. Adaptamos la experiencia a tu ritmo, edad y disponibilidad.
            </p>
          </div>
          <div className="flex flex-1 items-center justify-center px-8 max-lg:pt-10 max-lg:pb-12 sm:px-10 lg:pb-2">
            <Image src="/programa/modalidad.png" alt="Nuestras Modalidades" width={400} height={200} className="w-full max-lg:max-w-xs" />
          </div>
            <div className="mt-auto flex justify-center p-4 pb-6 sm:pb-10">
            <Button variant="secondary" className="w-full max-w-30">
              <Link href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F"> Más información </Link>
            </Button>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-muted max-lg:rounded-t-4xl"></div>
      </div>

      {/* Bloque 3 */}
      <div className="relative max-lg:row-start-3 lg:col-start-2 lg:row-start-2 transition-transform ease-in-out duration-300 hover:scale-102">
        <div className="absolute inset-px rounded-lg bg-card"></div>
        <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius)+1px)]">
          <div className="px-8 pt-8 sm:px-10 sm:pt-10">
            <p className="mt-2 text-lg font-medium tracking-tight text-card-foreground max-lg:text-center">
              Instrumentos para todos los estilos
            </p>
            <p className="mt-2 max-w-lg text-sm/6 text-muted-foreground max-lg:text-center">
              Guitarra, batería, saxofón, violín, piano, canto y bajo. Cada clase es personalizada y guiada por docentes especializados.
            </p>
          </div>
          <div className="@container flex flex-1 items-center max-lg:py-6 lg:pb-2 p-4">
            <Image src="/programa/instru.png" alt="instrumentos" width={400} height={200} className="h-[min(152px,40cqw)] object-cover" />
          </div>
            <div className="mt-auto flex justify-center p-4 pb-6 sm:pb-10">
            <Button variant="secondary" className="w-full max-w-30">
              <Link href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F"> Más información </Link>
            </Button>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-muted"></div>
      </div>

      {/* Bloque 4 */}
      <div className="relative lg:row-span-2 transition-transform ease-in-out duration-300 hover:scale-102">
        <div className="absolute inset-px rounded-lg bg-card max-lg:rounded-b-4xl lg:rounded-r-4xl"></div>
        <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius)+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-r-[calc(2rem+1px)]">
          <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
            <p className="mt-2 text-lg font-medium tracking-tight text-card-foreground max-lg:text-center">
              Sin límite de edad, sin límite de expresión
            </p>
            <p className="mt-2 max-w-lg text-sm/6 text-muted-foreground max-lg:text-center">
              Nuestros programas están abiertos a todas las edades. Porque nunca es tarde para empezar, continuar o perfeccionar tu camino musical.
            </p>
          </div>
          <div className="relative min-h-120 w-full grow">
            <div className="absolute top-10 right-0 bottom-0 left-10 overflow-hidden rounded-tl-xl bg-[url('/programa/programa-canto.webp')] bg-cover bg-center outline outline-muted">
           
     
            </div>
            
          </div>
          <div className="mt-auto flex justify-center p-4 pb-6 sm:pb-10">
            <Button variant="secondary" className="w-full max-w-30">
              <Link href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F"> Más información </Link>
            </Button>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-muted max-lg:rounded-b-4xl lg:rounded-r-4xl"></div>
      </div>
    </div>
  </div>
</div>


  )
}
