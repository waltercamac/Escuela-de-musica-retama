import { Button } from "@/components/ui/button"
import { Facebook, Instagram } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { PiTiktokLogoLight } from "react-icons/pi";

const explora = [
  {name:"Inicio",url:'inicio'},
  {name:"Programas",url:'#programas'},
  {name:"Modalidades",url:'#programas'},
  {name:"Inscripciones",url:'#contacto'},

]
const institucion= [
 {name:"Nuestra Escuela",url:'#mision-vision'},
  {name:"Comunidad",url:'#mision-vision'}, 
]
const servicios = [
  {name:"Tienda",url:'/'},
  {name:"Aula virtual",url:'/'},


]

const legal=[
   {name:"Terminos de servicio",url:'/'},
   {name:"Politica de Privacidad",url:'/'},
   {name:"Protección de datos",url:'/'},

]

export const Footer = () => {
  return (
   <footer className="bg-sidebar  text-sidebar-foreground  px-6 py-16 sm:px-8 lg:px-24">
  <div className="max-w-7xl mx-auto space-y-16">
    {/* Misión + íconos */}
    <div className="flex flex-col items-center text-center space-y-6">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Image src={'/logo/logo-retamas.png'} alt="Logo Retama" width={200} height={50}></Image>
      
      </div>
      {/* Misión */}
      <p className="max-w-xl text-muted-foreground   text-sm sm:text-base">
       Hacemos del mundo un lugar más armonioso a través de la música, la inclusión y el aprendizaje emocional.
      </p>
      {/* Íconos sociales */}
      <div className="flex gap-4">
      <Button variant="ghost" size="icon" asChild>
        <Link href="https://www.facebook.com/share/1ACA3nqmDF/" aria-label="Facebook">
          <Facebook className="size-5 text-muted-foreground hover:text-primary transition-colors" />
        </Link>
      </Button>
      <Button variant="ghost" size="icon" asChild>
        <Link href="https://www.instagram.com/escuela_de_musica_retama/profilecard/?igsh=cGJmZDh1dGIxcGdo" aria-label="Instagram">
          <Instagram className="size-5 text-muted-foreground hover:text-primary transition-colors" />
        </Link>
      </Button>
      <Button variant="ghost" size="icon" asChild>
               <Link href="https://www.tiktok.com/@escuelademusicaretama" aria-label="TikTok">
          <PiTiktokLogoLight  className="size-5 text-muted-foreground hover:text-primary transition-colors" />
        </Link>
      </Button>
    </div>
    </div>

    {/* Enlaces por columna */}
   <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 text-sm">
  <div>
    <h3 className="font-semibold mb-4 text-sidebar-foreground">Explora</h3>
    <ul className="space-y-2 text-muted-foreground">
      {
        explora.map(val=>(
          <li key={val.name}><Link href={val.url} > {val.name} </Link></li>
        ) )
      }
    </ul>
  </div>
  <div>
    <h3 className="font-semibold mb-4 text-sidebar-foreground">Institución</h3>
    <ul className="space-y-2 text-muted-foreground">
      {
        institucion.map(val=> (
          <li key={val.name}><Link href={val.url}> {val.name} </Link></li>
        ) )
      }
     
    </ul>
  </div>
  <div>
    <h3 className="font-semibold mb-4 text-sidebar-foreground">Servicios</h3>
    <ul className="space-y-2 text-muted-foreground">
     {
      servicios.map(val=> (
         <li key={val.name}><Link href={val.url}>{val.name} </Link></li>
      ) )
     }
     
    </ul>
  </div>
  <div>
    <h3 className="font-semibold mb-4 text-sidebar-foreground">Legal</h3>
    <ul className="space-y-2 text-muted-foreground">
     {
      legal.map(val=> (
         <li key={val.name}><Link href={val.url}>{val.name} </Link></li>
      ) )
     }
  
    </ul>
  </div>
</div>


    {/* Copyright */}
    <div className="text-center text-xs text-muted-foreground  pt-10 border-t border-sidebar-border  ">
      © 2025 Escuela de música Retama, Inc. Todos los derechos reservados.
    </div>
  </div>
</footer>
  )
}
