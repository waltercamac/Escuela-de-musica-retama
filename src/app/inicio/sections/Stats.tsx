
export const Stats = () => {
  return (
<div className="bg-background py-24 sm:py-32">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
      <div className="mx-auto flex max-w-xs flex-col gap-y-4">
        <dt className="text-base text-muted-foreground">
          Clases impartidas este año
        </dt>
        <dd className="order-first text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          +1,200
        </dd>
      </div>
      <div className="mx-auto flex max-w-xs flex-col gap-y-4">
        <dt className="text-base text-muted-foreground">
          Estudiantes 
        </dt>
        <dd className="order-first text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          +380
        </dd>
      </div>
      <div className="mx-auto flex max-w-xs flex-col gap-y-4">
        <dt className="text-base text-muted-foreground">
          Horas de formación musical
        </dt>
        <dd className="order-first text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          +8,000
        </dd>
      </div>
    </dl>
  </div>
</div>

  )
}
