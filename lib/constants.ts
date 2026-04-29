export const STATUS_LABELS: Record<
  number,
  { label: string; color: string; bgColor?: string }
> = {
  0: {
    label: "Pendiente",
    color: "bg-amber-100 text-amber-800",
    bgColor: "bg-amber-100",
  },
  1: {
    label: "En preparación",
    color: "bg-blue-100 text-blue-800",
    bgColor: "bg-blue-100",
  },
  2: {
    label: "Listo",
    color: "bg-green-100 text-green-800",
    bgColor: "bg-green-100",
  },
  3: {
    label: "Entregado",
    color: "bg-slate-100 text-slate-800",
    bgColor: "bg-slate-100",
  },
  4: {
    label: "Cancelado",
    color: "bg-red-100 text-red-800",
    bgColor: "bg-red-100",
  },
};
