'us client'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
const preguntas = [
  {title:'¿Necesito experiencia previa para inscribirme?', subtitle:'No. Contamos con programas para todos los niveles, desde principiantes hasta músicos avanzados.',valor:'item-1'},
  {title:'¿Qué edades aceptan en la escuela?', subtitle:'Nuestros programas están diseñados para niños desde los 4 años, jóvenes y adultos sin límite de edad..',valor:'item-2'},
  {title:'¿Puedo visitar la escuela antes de inscribirme?', subtitle:'Claro. Puedes agendar una visita guiada para conocer nuestras instalaciones y conversar con el equipo docente.',valor:'item-3'},
  {title:'¿Qué tipo de instrumentos enseñan?', subtitle:'Ofrecemos formación en piano, guitarra, violín, canto, percusión y más. Puedes elegir según tu interés.',valor:'item-4'},
  {title:'¿Hay becas o descuentos disponibles?', subtitle:'Sí. Tenemos programas de apoyo económico y becas por talento, compromiso o situación social.',valor:'item-5'},
  {title:'¿Cómo es el proceso de inscripción?', subtitle:'Solo necesitas llenar el formulario en nuestra plataforma y agendar una entrevista inicial.',valor:'item-6'},
  {title:'Puedo estudiar música de forma virtual?', subtitle:'Sí. Contamos con una plataforma interactiva que te permite aprender desde casa con clases en vivo, materiales exclusivos y seguimiento personalizado.',valor:'item-7'},
]
export const Preguntas = () => {
  return (
    <div className="  mx-auto px-5  py-24 sm:py-32 ">
	<div className="flex flex-col items-center">
		<h2 className="font-bold text-3xl text-primary sm:text-5xl mt-5 tracking-tight">
			Resuelve tus dudas
		</h2>
		<p className="text-neutral-500 text-[18px]   mt-3">
			Aquí respondemos las preguntas más comunes sobre nuestra escuela, programas y procesos.
		</p>
	</div>
	<div className="grid divide-y divide-neutral-200 max-w-xl mx-auto mt-8">
	  <Accordion
      type="single"
      collapsible
      className="w-full"
      defaultValue="item-1"
    >
     {
      preguntas.map(val=> (
           <AccordionItem key={val.valor} value={val.valor}>
        <AccordionTrigger>{val.title} </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
           {val.subtitle}
          </p>
        </AccordionContent>
      </AccordionItem>
      ) )
     }
    </Accordion>
	</div>
</div>
  )
}
