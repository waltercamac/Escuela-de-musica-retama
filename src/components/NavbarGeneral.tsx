'use client'

import {
  NavigationMenu,
  NavigationMenuItem,

} from "@/components/ui/navigation-menu"


import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
} from "@/components/ui/drawer"
import Link from 'next/link'
import Image from 'next/image'
import { Button } from "@/components/ui/button"

import { AnimateIcon } from "./animate-ui/icons/icon"
import { Menu } from "./animate-ui/icons/menu"
import { ChevronDown, LucideShoppingCart, LucideUser,} from "lucide-react"
import { useRef, useState } from "react"
import { NavBarMobile } from "./NavBarMobile";
import { DialogTitle } from "@radix-ui/react-dialog";
import { useDrawerStore } from '@/lib/drawerStore'

const popover = [
 
  {
    id: "Porgramas",
    label: "Porgramas",
    items: [
      { title: "Canto", url: '#programas' },
      { title: "Guitarra", url: '#programas' },
      { title: "Bajo Electrónico", url: '#programas'  },
      { title: "Violín", url: '#programas'  },
      { title: "Piano", url: '#programas'  },
      { title: "Saxofón", url: '#programas'  },
      { title: "Estimulacion Temprana", url: '#programas'  },
      { title: "Bateria", url: '#programas'  },
    ]

  },
  {
    id: "Modalidades",
    label: "modalidades",
    items: [
      { title: "Presencial", url: '#programas'  },
      { title: "Virtual", url: '#programas'  },
    ]
  },
   {
    id: "Nuestra Escuela",
    label: "nuestraEscuela",
    items: [
      { title: "historia", url: '#mision-vision' },
      { title: "Misión", url: '#mision-vision'  },
      { title: "Vision", url: '#mision-vision'  },
      { title: "Valores", url: '#mision-vision'  },
      { title: "Equipo Docente", url: '#mision-vision'  },
    ]
  },
  {
    id: "Comunidad",
    label: "Comunidad",
    items: [
      { title: "Testimonios", url: '#testimonios' },
      { title: "Blog", url:'#testimonios' },
      { title: "Noticias", url: '#testimonios' },
    ]
  },
]
export const NavbarGeneral = () => {
  const { mainDrawerOpen, setMainDrawerOpen,closeAllDrawers } = useDrawerStore()
  const [activePopover, setActivePopover] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActivePopover(id);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActivePopover(null);
    }, 150);
  };


  return (
    <div>
      <div className="hidden md:flex shadow-sm justify-between font-semibold items-center fixed top-0 left-0 right-0  z-50 p-6 bg-background/80 backdrop-blur-md border-b border-border/30 px-10">
        <div>
          <Link href={'/inicio'}><Image src={'/logo/logo.webp'} alt="Logo Retama" width={200} height={10} /></Link>
        </div>
        <NavigationMenu className="flex ">
          <NavigationMenuItem className="list-none   ">
            <Button variant={'ghostVariant'}><Link className="text-foreground  hover:text-primary transition-colors "
              href='/inicio' >Inicio
            </Link></Button>
          </NavigationMenuItem>

          <NavigationMenuItem className="list-none">
            {popover.map(val => (
              <Popover key={val.id} open={activePopover === val.label} onOpenChange={() => { }}>
                <PopoverTrigger className="p-5 group" asChild>
                  <Button onMouseEnter={() => handleMouseEnter(val.label)}
                    onMouseLeave={handleMouseLeave} variant="ghostVariant">{val.id}<ChevronDown className="transition-transform duration-300 ease-in-out group-hover:rotate-180 " /> </Button>
                </PopoverTrigger>
                <PopoverContent
                  onMouseEnter={() => handleMouseEnter(val.label)}
                  onMouseLeave={handleMouseLeave} className="bg-background/80   shadow-md ">
                  <div className="grid gap-3 ">
                    {val.items.map(item => (
                      <Link key={item.title} className="hover:bg-primary p-3  font-semibold  rounded-2xl hover:text-primary-foreground  " href={item.url}>{item.title} </Link>
                    ))}

                  </div>
                </PopoverContent>
              </Popover>

            ))}

          </NavigationMenuItem>
          <NavigationMenuItem className="list-none   ">
            <Button variant={'ghostVariant'}><Link className="text-foreground hover:text-primary transition-colors "
              href='#contacto' >Inscripciones
            </Link></Button>
          </NavigationMenuItem>
        </NavigationMenu>
        <div className="flex gap-2">
          <Button variant={'transparent'} ><Link className="flex gap-2" href='/tienda'><LucideShoppingCart /> Tienda </Link> </Button>
          <Button variant={'action'}> <Link href='/portal-estudiante' className="flex gap-2"><LucideUser /> Aula Virtual </Link> </Button>
        </div>
      </div>

      {/* MOBILE NAVBAR */}
      <div className="flex md:hidden py-5 px-2 justify-between items-center font-semibold w-full shadow-md  fixed top-0 left-0 right-0  z-50 bg-background/80 backdrop-blur-md border-b border-border/30 ">

        <div className="flex gap-5 px-4">
          <Drawer direction="left" open={mainDrawerOpen} onOpenChange={setMainDrawerOpen}>
            <DrawerTrigger asChild>
              <AnimateIcon animateOnHover>
                <Menu />
              </AnimateIcon>
            </DrawerTrigger>

            <DrawerContent >
              <DrawerHeader className="flex flex-row justify-between items-center bg-background/80 backdrop-blur-md border-b border-border/30 py-6">

                <div>
                  <Link onClick={closeAllDrawers} href={'/inicio'}><Image src={'/logo/logo.webp'} alt="Logo Retama" width={120} height={10} /></Link>
                </div>
                <div className="flex gap-3">
                 <Button variant={'transparent'} ><Link className="flex gap-2" href='/tienda'><LucideShoppingCart /> </Link> </Button>
                 <Button variant={'action'}> <Link href='/portal-estudiante' className="flex gap-2"><LucideUser /></Link> </Button>
                </div>


              </DrawerHeader>
               <DialogTitle></DialogTitle>
              <div className="flex flex-col bg-accent-foreground rounded-3xl overflow-auto  w-full py-10">
                <div className=" ">
                  
                  <NavBarMobile />
                </div>

              </div>
              <DrawerFooter className="pt-2">
                <DrawerClose asChild>
                  <Button variant="transparent">Cerrar</Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>

          </Drawer>
          <div>
            <Link href={'/inicio'}><Image src={'/logo/logo-icono.png'} alt="Logo Retama" width={25} height={10} /></Link>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant={'transparent'} ><Link className="flex gap-2" href='/tienda'><LucideShoppingCart /> Tienda </Link> </Button>
          <Button variant={'action'}> <Link href='/portal-estudiante' className="flex gap-2"><LucideUser /> Aula Virtual </Link> </Button>
        </div>

      </div>

    </div>
  )
}
