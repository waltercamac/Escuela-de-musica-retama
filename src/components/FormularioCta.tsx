import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "./ui/textarea"
import Link from "next/link"
export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  return (
 <form className={cn("flex flex-col gap-6", className)} {...props}>
  <FieldGroup>
    <div className="flex flex-col items-center gap-1 text-center">
      <h1 className="text-2xl font-bold text-primary">Contáctanos</h1>
      <p className="text-muted-foreground text-sm text-balance">
        Completa el formulario y nos pondremos en contacto contigo lo antes posible.
      </p>
    </div>

    <Field>
      <FieldLabel htmlFor="name">Nombre completo</FieldLabel>
      <Input id="name" type="text" placeholder="Walter Camac" required />
    </Field>

    <Field>
      <FieldLabel htmlFor="email">Correo electrónico</FieldLabel>
      <Input id="email" type="email" placeholder="escuelademusicaretama@gmail.com" required />
      <FieldDescription>
        Usaremos este correo para responderte. Nunca compartiremos tu información con terceros.
      </FieldDescription>
    </Field>

    <Field>
      <div className="w-full max-w-md">
        <Field>
          <FieldLabel>Programa de estudio musical</FieldLabel>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Selecciona un instrumento" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="guitarra">Guitarra</SelectItem>
              <SelectItem value="violin">Violín</SelectItem>
              <SelectItem value="piano">Piano</SelectItem>
              <SelectItem value="canto">Canto</SelectItem>
              <SelectItem value="bateria">Batería</SelectItem>
              <SelectItem value="bajo">Bajo Electrónico</SelectItem>
              <SelectItem value="saxofon">Saxofón</SelectItem>
              <SelectItem value="estimulacion">Estimulación Temprana</SelectItem>
            </SelectContent>
          </Select>
          <FieldDescription>
            Indica el instrumento que deseas aprender o en el que ya tienes experiencia.
          </FieldDescription>
        </Field>
      </div>
    </Field>

    <Field>
      <div className="w-full max-w-md">
        <FieldSet>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="feedback">Tu motivación musical</FieldLabel>
              <Textarea
                id="feedback"
                placeholder="Describe brevemente por qué deseas matricularte o matricular a tu hijo/a..."
                rows={4}
              />
              <FieldDescription>
                Cuéntanos por qué deseas unirte a nuestra comunidad musical. Valoramos tu historia.
              </FieldDescription>
            </Field>
          </FieldGroup>
        </FieldSet>
      </div>
    </Field>

    <Field>
      <Button type="submit"><Link href="https://wa.me/51923584471?text=Hola%20Retama%2C%20estoy%20interesado%20en%20las%20clases%20de%20música%20que%20ofrecen.%20¿Podrías%20darme%20más%20información%3F"
      >Enviar Solicitud</Link></Button>
    </Field>

    <FieldSeparator>Te contactaremos pronto</FieldSeparator>
  </FieldGroup>
</form>

  )
}
