import { SignupForm } from "@/components/FormularioCta"



export const Cta = () => {
  return (
    <section className="bg-background " id="contacto">
  <div className="mx-auto max-w-7xl  py-24 sm:px-6 sm:py-32 lg:px-8">
 <div className="grid min-h-svh lg:grid-cols-1">
      <div className="flex flex-col gap-4 p-6 md:p-10 ">
        <div className="flex flex-1 items-center justify-center ">
          <div className="w-full max-w-xs ">
            <SignupForm />
          </div>
        </div>
      </div>
     
    </div>
  </div>
</section>
  )
}
