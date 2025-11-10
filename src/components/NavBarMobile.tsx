"use client"


import { Button } from "@/components/ui/button"

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import Link from "next/link"
import { useDrawerStore } from '@/lib/drawerStore'
import { AudioWaveform, Baby, BookOpenText, Brain, Drum, Globe, GraduationCap, Guitar, GuitarIcon, Home, HouseHeart, MessageCircleMore, Mic, MonitorCheck, Music, NotebookPen, PcCase, Piano, Scroll, ShieldCheck, University, UserPlus, Users } from "lucide-react"

const handleDrawer = [

  {
    id: "Programas",
    label: "Programas",
    icon: <PcCase />,
    items: [
      { title: "Canto", url: '#programas' , icons:<Mic className="text-primary " /> },
      { title: "Guitarra", url: '#programas'  , icons:<Guitar className="text-primary "/>},
      { title: "Bajo Electrónico", url: '#programas'  , icons:<GuitarIcon className="text-primary "/> },
      { title: "Violín", url: '#programas' , icons:<Music className="text-primary "/> },
      { title: "Piano", url: '#programas' , icons:<Piano className="text-primary "/> },
      { title: "Saxofón", url: '#programas' , icons:<AudioWaveform className="text-primary "/> },
      { title: "Estimulacion Temprana", url: '#programas' , icons:<Baby className="text-primary "/> },
      { title: "Bateria", url: '#programas' , icons:<Drum className="text-primary "/> },
    ]

  },
  {
    id: "Modalidades",
    label: "Modalidades",
    icon: <Globe />,
    items: [
      { title: "Presencial", url: '#programas' , icons:<HouseHeart className="text-primary "/> },
      { title: "Virtual", url: '#programas' , icons:<MonitorCheck className="text-primary "/> },
    ]
  },
    {
    id: "Nuestra Escuela",
    label: "Nuestra Escuela",
    icon: <University />,
    items: [
      { title: "historia", url: '#mision-vision', icons:<Scroll className="text-primary"/> },
      { title: "Misión", url: '#mision-vision', icons:<ShieldCheck className="text-primary"/> },
      { title: "Vision", url: '#mision-vision', icons:<Brain className="text-primary"/> },
      { title: "Equipo Docente", url: '#mision-vision', icons:<GraduationCap className="text-primary"/> },
    ]
  },
  {
    id: "Comunidad",
    label: "Comunidad",
    icon: <Users />,
    items: [
      { title: "Testimonios", url: '#testimonios' , icons:<MessageCircleMore className="text-primary " /> },
      { title: "Blog", url: '#testimonios' , icons:<NotebookPen className="text-primary "/> },
      { title: "Noticias", url: '#testimonios' , icons:<BookOpenText className="text-primary " /> },
    ]
  },
]

export function NavBarMobile() {
const { openSubDrawerId, setOpenSubDrawerId, closeAllDrawers } = useDrawerStore()

  return (
    <div   >
      <Button className="flex mt-5  text-[16px] p-4" variant="ghostVariant"><Link onClick={closeAllDrawers} className="flex gap-5 -mx-1 items-center" href='/inicio'><Home />Inicio  </Link> </Button>
      {handleDrawer.map(val => (
        <Drawer key={val.id}
    open={openSubDrawerId === val.id}
    onOpenChange={(open) => setOpenSubDrawerId(open ? val.id : null)} >

          <DrawerTrigger asChild className="flex mt-5 gap-5 text-[16px] p-4">
            <Button variant="ghostVariant">{val.icon} {val.label} </Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerTitle className="text-center text-foreground text-2xl"> {val.label} </DrawerTitle>
            <div className="flex flex-col gap-5 px-8 py-10 justify-center h-full">

              {val.items.map(item => (

                <DrawerClose asChild key={item.title}>
                <Link className="flex gap-5" onClick={closeAllDrawers} href={item.url}>
                  {item.icons} {item.title}
                </Link>
              </DrawerClose>
              ))}

            </div>
            <DrawerFooter className="pt-2">
              <DrawerClose asChild>
                <Button variant="transparent">Cerrar</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
      <Button className="flex mt-5 gap-5 text-[16px] p-4" variant="ghostVariant"><Link href='#contacto' className="flex gap-5 -mx-1 items-center justify-start "><UserPlus />Inscripciones</Link> </Button>
    </div>
  )
}


