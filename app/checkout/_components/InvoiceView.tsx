"use client";

import { Printer, X } from "lucide-react";
import type { Invoice } from "@/types/user";

interface InvoiceViewProps {
  invoice: Invoice;
  onClose?: () => void;
}

export default function InvoiceView({ invoice, onClose }: InvoiceViewProps) {
  const handlePrint = () => {
    window.print();
  };

  const rdTotal = invoice.total * 150;
  const rdSubtotal = invoice.subtotal * 150;
  const rdDiscount = invoice.discountAmount * 150;

  return (
    <div className="print:bg-white print:p-0 bg-muted min-h-screen">
      {/* Header de controles (solo pantalla) */}
      {onClose && (
        <div className="hidden print:hidden sticky top-0 z-10 flex items-center justify-between bg-white border-b border-gray-200 px-8 py-4 shadow-sm">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Factura #{invoice.id.slice(0, 8).toUpperCase()}</h2>
            <p className="text-xs text-gray-500 mt-0.5">{new Date(invoice.createdAt).toLocaleDateString("es-DO")}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition-colors"
            >
              <Printer className="w-4 h-4" />
              Imprimir
            </button>
            <button
              onClick={onClose}
              className="inline-flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Contenido de Factura */}
      <div className="print:p-0 p-8 flex items-center justify-center min-h-screen print:min-h-auto">
        <div className="print:max-w-full max-w-2xl w-full bg-white rounded-none print:rounded-none shadow-lg print:shadow-none">
          {/* Encabezado */}
          <div className="px-8 py-8 print:py-6 border-b-2 border-gray-200">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-3xl print:text-2xl font-bold text-gray-900 tracking-tight">AUREON</h1>
                <p className="text-sm text-gray-600 mt-1">Restaurante Dominicano</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Factura</p>
                <p className="text-xl print:text-lg font-bold text-gray-900 mt-1">#{invoice.id.slice(0, 8).toUpperCase()}</p>
              </div>
            </div>

            {/* Información de Factura y Cliente */}
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <p className="text-gray-500 uppercase text-xs font-semibold tracking-widest mb-3">Información de Factura</p>
                <div className="space-y-1.5">
                  <p className="text-gray-900"><span className="font-medium">Fecha:</span> {invoice.createdAt.toLocaleDateString("es-DO")}</p>
                  <p className="text-gray-900"><span className="font-medium">Hora:</span> {invoice.createdAt.toLocaleTimeString("es-DO", { hour: "2-digit", minute: "2-digit" })}</p>
                </div>
              </div>
              <div>
                <p className="text-gray-500 uppercase text-xs font-semibold tracking-widest mb-3">Cliente</p>
                <div className="space-y-1.5">
                  <p className="text-gray-900 font-medium">{invoice.profile.firstName} {invoice.profile.lastName}</p>
                  <p className="text-gray-700 text-xs">{invoice.profile.email}</p>
                  <p className="text-gray-700 text-xs">{invoice.profile.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Detalles de Entrega */}
          {invoice.deliveryMethod === "delivery" && (
            <div className="px-8 py-6 border-b border-gray-100">
              <p className="text-xs uppercase tracking-widest font-semibold text-gray-500 mb-2">Dirección de Entrega</p>
              <div className="bg-gray-50 p-3 rounded text-sm">
                <p className="text-gray-900">{invoice.profile.address}</p>
                <p className="text-gray-700">{invoice.profile.city}, {invoice.profile.postalCode}</p>
              </div>
            </div>
          )}

          {/* Tabla de Productos */}
          <div className="px-8 py-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-3 font-semibold text-gray-900 text-xs uppercase tracking-wide">Descripción</th>
                  <th className="text-center py-3 font-semibold text-gray-900 text-xs uppercase tracking-wide w-20">Cantidad</th>
                  <th className="text-right py-3 font-semibold text-gray-900 text-xs uppercase tracking-wide w-28">Precio</th>
                  <th className="text-right py-3 font-semibold text-gray-900 text-xs uppercase tracking-wide w-32">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, idx) => {
                  const rdPrice = item.price * 150;
                  const rdSubtotal = rdPrice * item.quantity;
                  return (
                    <tr key={idx} className="border-b border-gray-100">
                      <td className="py-4 text-gray-900">
                        <p className="font-medium">{item.name}</p>
                        {item.removed && item.removed.length > 0 && (
                          <p className="text-xs text-red-600 mt-1">Sin: {item.removed.join(", ")}</p>
                        )}
                        {item.added && item.added.length > 0 && (
                          <p className="text-xs text-blue-600 mt-1">Más: {item.added.join(", ")}</p>
                        )}
                      </td>
                      <td className="py-4 text-center text-gray-900">{item.quantity}</td>
                      <td className="py-4 text-right text-gray-900">RD$ {rdPrice.toFixed(2)}</td>
                      <td className="py-4 text-right text-gray-900 font-semibold">RD$ {rdSubtotal.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Resumen de Montos */}
          <div className="px-8 py-6 border-t-2 border-gray-300">
            <div className="max-w-xs ml-auto space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900 font-medium">RD$ {rdSubtotal.toFixed(2)}</span>
              </div>
              {invoice.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Descuento ({invoice.discount}%)</span>
                  <span className="text-green-600 font-medium">- RD$ {rdDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between pt-3 border-t-2 border-gray-300">
                <span className="font-bold text-gray-900">TOTAL</span>
                <span className="font-bold text-gray-900 text-lg">RD$ {rdTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Pie de página */}
          <div className="px-8 py-6 bg-gray-50 text-center border-t border-gray-200 print:border-t-0">
            <p className="text-sm text-gray-700">Gracias por su compra</p>
            <p className="text-xs text-gray-500 mt-2">Aureon Restaurante | Cocina Dominicana Auténtica</p>
            <p className="text-xs text-gray-400 mt-3">Factura generada digitalmente</p>
          </div>
        </div>
      </div>

      {/* Estilos de impresión */}
      <style jsx>{`
        @media print {
          body {
            background: white;
            margin: 0;
            padding: 0;
          }
          .print\:hidden {
            display: none !important;
          }
          .print\:p-8 {
            padding: 2rem;
          }
          .print\:bg-white {
            background: white !important;
          }
        }
      `}</style>
    </div>
  );
}
