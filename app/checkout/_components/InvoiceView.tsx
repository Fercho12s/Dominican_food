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
    <div className="print:bg-white print:p-0 bg-background">
      {/* Header de cierre (solo pantalla) */}
      {onClose && (
        <div className="hidden print:hidden flex items-center justify-between bg-card border-b border-border p-4 rounded-t-2xl">
          <h2 className="text-lg font-bold text-foreground">Factura #{invoice.id.slice(0, 8).toUpperCase()}</h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90"
            >
              <Printer className="w-4 h-4" />
              Imprimir
            </button>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted hover:bg-muted/80"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Factura */}
      <div className="print:p-8 p-8 bg-white print:bg-white max-w-2xl mx-auto">
        {/* Header */}
        <div className="border-b-2 border-gray-300 pb-6 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">AUREON</h1>
              <p className="text-sm text-gray-600">Restaurante Dominicano</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-900">FACTURA</p>
              <p className="text-sm text-gray-600">#{invoice.id.slice(0, 8).toUpperCase()}</p>
            </div>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <p className="text-gray-600 font-semibold mb-2">Información de Factura</p>
              <p className="text-gray-900">
                <strong>Fecha:</strong> {invoice.createdAt.toLocaleDateString("es-DO")}
              </p>
              <p className="text-gray-900">
                <strong>Hora:</strong> {invoice.createdAt.toLocaleTimeString("es-DO")}
              </p>
            </div>
            <div>
              <p className="text-gray-600 font-semibold mb-2">Cliente</p>
              <p className="text-gray-900">{invoice.profile.firstName} {invoice.profile.lastName}</p>
              <p className="text-gray-900">{invoice.profile.email}</p>
              <p className="text-gray-900">{invoice.profile.phone}</p>
            </div>
          </div>
        </div>

        {/* Dirección de entrega */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-600 mb-2">
            Método de Entrega: <span className="text-gray-900 capitalize">{invoice.deliveryMethod}</span>
          </p>
          {invoice.deliveryMethod === "delivery" && (
            <div className="bg-gray-50 p-4 rounded-lg text-sm">
              <p className="text-gray-900">{invoice.profile.address}</p>
              <p className="text-gray-900">{invoice.profile.city}, {invoice.profile.postalCode}</p>
            </div>
          )}
        </div>

        {/* Tabla de ítems */}
        <div className="mb-8">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-3 font-semibold text-gray-900">Descripción</th>
                <th className="text-center py-3 font-semibold text-gray-900 w-16">Qty</th>
                <th className="text-right py-3 font-semibold text-gray-900 w-24">Precio</th>
                <th className="text-right py-3 font-semibold text-gray-900 w-24">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => {
                const rdPrice = item.price * 150;
                const rdSubtotal = rdPrice * item.quantity;
                return (
                  <tr key={idx} className="border-b border-gray-200">
                    <td className="py-3 text-gray-900">
                      <p className="font-medium">{item.name}</p>
                      {item.removed && item.removed.length > 0 && (
                        <p className="text-xs text-red-600">Sin: {item.removed.join(", ")}</p>
                      )}
                      {item.added && item.added.length > 0 && (
                        <p className="text-xs text-orange-600">+{item.added.join(", ")}</p>
                      )}
                    </td>
                    <td className="text-center py-3 text-gray-900">{item.quantity}</td>
                    <td className="text-right py-3 text-gray-900">RD$ {rdPrice.toFixed(2)}</td>
                    <td className="text-right py-3 text-gray-900 font-medium">RD$ {rdSubtotal.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Resumen */}
        <div className="flex justify-end mb-8">
          <div className="w-80">
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-900 font-medium">RD$ {rdSubtotal.toFixed(2)}</span>
            </div>
            {invoice.discount > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Descuento ({invoice.discount}%)</span>
                <span className="text-green-600 font-medium">- RD$ {rdDiscount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between py-3 border-t-2 border-gray-300 mt-2">
              <span className="font-bold text-gray-900 text-lg">TOTAL</span>
              <span className="font-bold text-gray-900 text-lg">RD$ {rdTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-2 border-gray-300 pt-6 text-center text-xs text-gray-600">
          <p>¡Gracias por su compra!</p>
          <p className="mt-1">Aureon Restaurante - Cocina Dominicana Auténtica</p>
          <p className="mt-4 text-gray-400">Factura generada digitalmente</p>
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
