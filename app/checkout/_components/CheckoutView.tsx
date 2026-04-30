"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, Store, Truck, Plus, Minus, Trash2, Wifi, Loader2, Save, CreditCard } from "lucide-react";
import {
  AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogFooter,
  AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel,
  AlertDialogMedia,
} from "@/components/ui/alert-dialog";
import type { CartItem } from "@/types/menu";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useUserProfile } from "@/context/UserProfileContext";
import { ordersAPI, productsAPI } from "@/lib/api";
import { getEffectivePrice } from "@/lib/utils";
import type { UserProfile, Invoice } from "@/types/user";
import InvoiceView from "./InvoiceView";

/* ─── Vista previa de tarjeta ──────────────────────────────────────────────── */
const CreditCardPreview = ({
  cardNumber,
  expiryDate,
  cardHolder,
}: {
  cardNumber: string;
  expiryDate: string;
  cardHolder: string;
}) => {
  const formatCardDisplay = (num: string) => {
    const clean = num.replace(/\D/g, "").padEnd(16, "0");
    return `${clean.slice(0, 4)}   ${clean.slice(4, 8)}   ${clean.slice(8, 12)}   ${clean.slice(12, 16)}`;
  };

  return (
    <div className="w-full aspect-[1.6/1] bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-5 flex flex-col justify-between text-white shadow-xl mb-6 max-w-sm">
      <div className="flex justify-between items-start">
        <div className="w-10 h-7 bg-amber-400 rounded-md" />
        <div className="text-right">
          <Wifi className="w-5 h-5 rotate-90 opacity-60" />
          <p className="text-[10px] font-medium opacity-80 mt-1">BANK NAME</p>
        </div>
      </div>
      <p className="text-sm font-mono tracking-[0.15em]">{formatCardDisplay(cardNumber)}</p>
      <div className="flex justify-between items-end text-[10px] opacity-80">
        <div>
          <p className="uppercase">Valid thru</p>
          <p className="text-xs font-medium">{expiryDate || "12/34"}</p>
        </div>
        <p className="uppercase text-xs">{cardHolder || "CARDHOLDER NAME"}</p>
      </div>
    </div>
  );
};

/* ─── CheckoutView ─────────────────────────────────────────────────────────── */
interface CheckoutViewProps {
  cartItems: CartItem[];
  onBack: () => void;
  onUpdateQuantity: (dishId: number, delta: number) => void;
  onRemoveItem: (dishId: number) => void;
}

const CheckoutView = ({
  cartItems,
  onBack,
  onUpdateQuantity,
  onRemoveItem,
}: CheckoutViewProps) => {
  const router = useRouter();
  const { user } = useAuth();
  const { clearCart } = useCart();
  const { profile, saveProfile } = useUserProfile();

  const [deliveryMethod, setDeliveryMethod] = useState<"store" | "delivery">("delivery");
  const [discountCode, setDiscountCode] = useState("");
  const [paying, setPaying] = useState(false);
  const [saveProfileCheckbox, setSaveProfileCheckbox] = useState(false);
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  type FormErrors = { cardNumber?: string; ccv?: string; expiryDate?: string; phone?: string };
  const [formErrors, setFormErrors] = useState<FormErrors>({});

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    postalCode: "",
    cardNumber: "",
    expiryDate: "",
    ccv: "",
  });

  // Auto-llenar con datos del perfil guardado
  useEffect(() => {
    if (profile) {
      setFormData((prev) => ({
        ...prev,
        firstName: profile.firstName,
        lastName: profile.lastName,
        phone: profile.phone,
        email: profile.email,
        city: profile.city,
        address: profile.address,
        postalCode: profile.postalCode,
      }));
    } else if (user?.email) {
      setFormData((prev) => ({
        ...prev,
        email: user.email || "",
      }));
    }
  }, [profile, user]);

  const handleChange = (field: string, value: string) => {
    let masked = value;

    if (field === "cardNumber") {
      const digits = value.replace(/\D/g, "").slice(0, 16);
      masked = digits.replace(/(.{4})/g, "$1 ").trimEnd();
    }

    if (field === "ccv") {
      masked = value.replace(/\D/g, "").slice(0, 4);
    }

    if (field === "expiryDate") {
      const digits = value.replace(/\D/g, "").slice(0, 4);
      masked =
        digits.length >= 3
          ? digits.slice(0, 2) + "/" + digits.slice(2)
          : digits;
      if (value.endsWith("/") && digits.length === 2) masked = digits + "/";
    }

    if (field === "phone") {
      const digits = value.replace(/\D/g, "").slice(0, 10);
      if (digits.length <= 3) {
        masked = digits;
      } else if (digits.length <= 6) {
        masked = digits.slice(0, 3) + "-" + digits.slice(3);
      } else {
        masked = digits.slice(0, 3) + "-" + digits.slice(3, 6) + "-" + digits.slice(6);
      }
    }

    setFormData((prev) => ({ ...prev, [field]: masked }));
    if (field in formErrors) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + getEffectivePrice(item) * item.quantity,
    0
  );
  // positivo = ahorro (quitaron), negativo = extra (añadieron)
  const ingredientDelta = cartItems.reduce(
    (sum, item) => sum + (item.dish.price - getEffectivePrice(item)) * item.quantity,
    0
  );
  const discount = 10;
  const total = subtotal - subtotal * (discount / 100);

  const validatePaymentFields = (): FormErrors => {
    const errors: FormErrors = {};

    const rawCard = formData.cardNumber.replace(/\s/g, "");
    if (!/^\d{16}$/.test(rawCard)) {
      errors.cardNumber = "El número de tarjeta debe tener exactamente 16 dígitos";
    }

    if (!/^\d{3,4}$/.test(formData.ccv)) {
      errors.ccv = "El CCV debe tener 3 o 4 dígitos";
    }

    if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) {
      errors.expiryDate = "Formato inválido (MM/AA)";
    } else {
      const [mm, yy] = formData.expiryDate.split("/").map(Number);
      const now = new Date();
      const fullYear = 2000 + yy;
      if (mm < 1 || mm > 12) {
        errors.expiryDate = "Mes inválido";
      } else if (
        fullYear < now.getFullYear() ||
        (fullYear === now.getFullYear() && mm < now.getMonth() + 1)
      ) {
        errors.expiryDate = "La tarjeta está vencida";
      }
    }

    if (!/^\d{3}-\d{3}-\d{4}$/.test(formData.phone)) {
      errors.phone = "Formato requerido: 809-123-4321";
    }

    return errors;
  };

  const handlePayClick = () => {
    if (!user) {
      toast.error("Debes iniciar sesión para pagar");
      router.push("/login");
      return;
    }
    if (cartItems.length === 0) {
      toast.error("Tu carrito está vacío");
      return;
    }

    if (!formData.firstName || !formData.phone || !formData.email) {
      toast.error("Por favor completa: nombre, teléfono y email");
      return;
    }

    if (deliveryMethod === "delivery" && (!formData.address || !formData.city)) {
      toast.error("Por favor completa la dirección de entrega");
      return;
    }

    const errors = validatePaymentFields();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.error("Revisa los campos marcados en rojo");
      return;
    }

    setConfirmOpen(true);
  };

  const handlePayConfirmed = async () => {
    setConfirmOpen(false);

    if (!user) {
      toast.error("Debes iniciar sesión para pagar");
      return;
    }

    // Validar que todos los items tengan ID válido
    if (cartItems.some((item) => !item.dish.id)) {
      toast.error("Error: Algunos productos no tienen ID válido");
      return;
    }

    // Construir array de IDs (repetido por cantidad para que backend decremente stock)
    const productIds = cartItems.flatMap((item) =>
      Array<number>(item.quantity).fill(item.dish.id)
    );

    try {
      setPaying(true);

      // Crear orden en la base de datos
      const res = await ordersAPI.create(user.id, productIds);
      const orderId = res.order?.id || 0;

      // Actualizar stock de cada producto
      for (const item of cartItems) {
        if (!item.dish.id) continue;
        try {
          // Obtenemos el producto actual para no perder otros datos
          const allProducts = await productsAPI.getAll();
          const product = allProducts.find(p => p.id === item.dish.id);

          if (product && item.dish.id) {
            const newStock = Math.max(0, product.stock - item.quantity);
            await productsAPI.update(item.dish.id, {
              name: product.name,
              price: product.price || 0,
              stock: newStock,
              product_type: product.product_type || 1,
              image_url: product.image_url ?? null,
              description: product.description ?? null,
            });
          }
        } catch (err) {
          console.error(`Error actualizando stock del producto ${item.dish.id}:`, err);
          // Continuamos aunque falle la actualización de stock
        }
      }

      // Guardar perfil si está marcado el checkbox
      if (saveProfileCheckbox) {
        const newProfile: UserProfile = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone,
          email: formData.email,
          city: formData.city,
          address: formData.address,
          postalCode: formData.postalCode,
        };
        saveProfile(newProfile);
      }

      // Crear objeto de factura
      const newInvoice: Invoice = {
        id: `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        orderId: orderId,
        userId: user.id,
        userEmail: user.email || "",
        profile: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone,
          email: formData.email,
          city: formData.city,
          address: formData.address,
          postalCode: formData.postalCode,
        },
        items: cartItems.map((item) => ({
          name: item.dish.name,
          quantity: item.quantity,
          price: getEffectivePrice(item),
          removed: item.removedIngredients?.map((i) => i.name),
          added: item.addedIngredients?.map((i) => i.name),
        })),
        subtotal,
        discount,
        discountAmount: subtotal * (discount / 100),
        total,
        deliveryMethod,
        createdAt: new Date(),
      };

      setInvoice(newInvoice);
      clearCart();
      toast.success("¡Pedido realizado con éxito!");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Error al procesar el pedido"
      );
    } finally {
      setPaying(false);
    }
  };

  // Si hay factura, mostrarla
  if (invoice) {
    return (
      <div className="min-h-screen bg-muted">
        <InvoiceView
          invoice={invoice}
          onClose={() => {
            router.push("/menu");
          }}
        />
      </div>
    );
  }

  const inputClass =
    "w-full mt-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30";
  const labelClass = "text-xs text-muted-foreground uppercase tracking-wider";

  return (
    <div className="min-h-screen bg-muted">
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-6">
        <div className="flex gap-6">

          {/* ── Formulario ── */}
          <div className="flex-1 bg-card rounded-3xl p-8 shadow-sm">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Volver al menú</span>
            </button>

            <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

            {/* Card preview */}
            <CreditCardPreview
              cardNumber={formData.cardNumber}
              expiryDate={formData.expiryDate}
              cardHolder={`${formData.firstName} ${formData.lastName}`.trim()}
            />

            {/* Datos de tarjeta */}
            <section className="mb-8">
              <h2 className="text-sm font-semibold text-foreground mb-4">Datos de tarjeta</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Número de tarjeta</label>
                  <input
                    type="text"
                    value={formData.cardNumber}
                    onChange={(e) => handleChange("cardNumber", e.target.value)}
                    placeholder="2392 8332 4808 0000"
                    maxLength={19}
                    className={`${inputClass} ${formErrors.cardNumber ? "border-destructive" : "border-border"}`}
                  />
                  {formErrors.cardNumber && (
                    <p className="text-xs text-destructive mt-1">{formErrors.cardNumber}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>CCV</label>
                  <input
                    type="text"
                    value={formData.ccv}
                    onChange={(e) => handleChange("ccv", e.target.value)}
                    placeholder="123"
                    maxLength={4}
                    className={`${inputClass} ${formErrors.ccv ? "border-destructive" : "border-border"}`}
                  />
                  {formErrors.ccv && (
                    <p className="text-xs text-destructive mt-1">{formErrors.ccv}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>Expiry date</label>
                  <input
                    type="text"
                    value={formData.expiryDate}
                    onChange={(e) => handleChange("expiryDate", e.target.value)}
                    placeholder="12/26"
                    maxLength={5}
                    className={`${inputClass} ${formErrors.expiryDate ? "border-destructive" : "border-border"}`}
                  />
                  {formErrors.expiryDate && (
                    <p className="text-xs text-destructive mt-1">{formErrors.expiryDate}</p>
                  )}
                </div>
              </div>
            </section>

            {/* Datos de contacto */}
            <section className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-foreground">Datos de contacto</h2>
                {profile && (
                  <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                    <Save className="w-3 h-3" />
                    Datos guardados
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Nombre</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    placeholder="Fernando"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Apellido</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    placeholder="Holguin"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Teléfono</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="809-123-4321"
                    maxLength={12}
                    className={`${inputClass} ${formErrors.phone ? "border-destructive" : "border-border"}`}
                  />
                  {formErrors.phone && (
                    <p className="text-xs text-destructive mt-1">{formErrors.phone}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>E-mail</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder={user?.email ?? "correo@ejemplo.com"}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Método de entrega</label>
                  <div className="flex gap-2 mt-1">
                    <button
                      onClick={() => setDeliveryMethod("store")}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
                        deliveryMethod === "store"
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/50"
                      }`}
                    >
                      <Store className="w-4 h-4" />
                      Recoger
                    </button>
                    <button
                      onClick={() => setDeliveryMethod("delivery")}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
                        deliveryMethod === "delivery"
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/50"
                      }`}
                    >
                      <Truck className="w-4 h-4" />
                      Delivery
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Dirección */}
            {deliveryMethod === "delivery" && (
              <section className="mb-8">
                <h2 className="text-sm font-semibold text-foreground mb-4">Datos de entrega</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Ciudad</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      placeholder="Santo Domingo"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Dirección</label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleChange("address", e.target.value)}
                      placeholder="Manoguayabo, San Miguel"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Código postal</label>
                    <input
                      type="text"
                      value={formData.postalCode}
                      onChange={(e) => handleChange("postalCode", e.target.value)}
                      placeholder="10103"
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>
            )}

            {/* Checkbox guardar perfil */}
            {user && (
              <section className="mb-8 bg-secondary/40 rounded-xl p-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={saveProfileCheckbox}
                    onChange={(e) => setSaveProfileCheckbox(e.target.checked)}
                    className="w-4 h-4 rounded border-border cursor-pointer"
                  />
                  <span className="text-sm text-foreground">
                    Guardar datos para próximas compras
                  </span>
                </label>
              </section>
            )}
          </div>

          {/* ── Resumen del carrito ── */}
          <div className="w-80 bg-card rounded-3xl shadow-sm p-6 flex flex-col h-fit sticky top-10">
            <h3 className="text-lg font-bold text-foreground mb-5">Mi carrito</h3>

            <div className="flex flex-col gap-3 mb-5 max-h-[340px] overflow-y-auto scrollbar-hide">
              {cartItems.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-6">
                  Tu carrito está vacío
                </p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.dish.id}
                    className="flex items-center gap-3 bg-secondary/60 rounded-xl px-4 py-3 border border-border/50"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.dish.image}
                      alt={item.dish.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-muted"
                      loading="lazy"
                      width={44}
                      height={44}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-foreground font-medium truncate">
                        {item.dish.name}
                      </p>
                      {item.removedIngredients && item.removedIngredients.length > 0 && (
                        <p className="text-[10px] text-destructive truncate mt-0.5">
                          Sin: {item.removedIngredients.map((i) => i.name).join(", ")}
                        </p>
                      )}
                      {item.addedIngredients && item.addedIngredients.length > 0 && (
                        <p className="text-[10px] text-orange-500 truncate mt-0.5">
                          +{item.addedIngredients.map((i) => i.name).join(", ")}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={() =>
                            item.quantity === 1
                              ? onRemoveItem(item.dish.id)
                              : onUpdateQuantity(item.dish.id, -1)
                          }
                          className="w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors"
                        >
                          {item.quantity === 1 ? (
                            <Trash2 className="w-3 h-3" />
                          ) : (
                            <Minus className="w-3 h-3" />
                          )}
                        </button>
                        <span className="text-sm font-bold text-foreground w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.dish.id, 1)}
                          className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/80 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="text-sm font-semibold text-foreground whitespace-nowrap">
                        RD$ {(getEffectivePrice(item) * item.quantity * 150).toFixed(2)}
                      </span>
                      {((item.removedIngredients?.length ?? 0) > 0 || (item.addedIngredients?.length ?? 0) > 0) && (
                        <p className="text-[10px] text-muted-foreground line-through">
                          RD$ {(item.dish.price * item.quantity * 150).toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-border pt-4 space-y-2 mb-4 bg-secondary/40 rounded-xl p-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Sub total</span>
                <span className="text-foreground font-semibold">
                  RD$ {(subtotal * 150).toFixed(2)}
                </span>
              </div>
              {ingredientDelta !== 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {ingredientDelta > 0 ? "Ahorro ingredientes" : "Extra ingredientes"}
                  </span>
                  <span className={ingredientDelta > 0 ? "text-green-600 font-semibold" : "text-orange-500 font-semibold"}>
                    {ingredientDelta > 0 ? "- " : "+ "}
                    RD$ {Math.abs(ingredientDelta * 150).toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-sm items-center">
                <span className="text-muted-foreground">Código</span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    placeholder="Código"
                    className="w-20 px-2 py-1 text-xs rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary/30"
                  />
                  <button className="px-3 py-1 text-xs rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90">
                    Reclamar
                  </button>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Descuento</span>
                <span className="text-primary font-semibold">- {discount}%</span>
              </div>
              <div className="flex justify-between text-sm font-bold border-t border-border/50 pt-2 mt-1">
                <span className="text-foreground">Total</span>
                <span className="text-success text-base">
                  RD$ {(total * 150).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Indicador de sesión */}
            {!user && (
              <p className="text-xs text-destructive text-center mb-2">
                Inicia sesión para completar tu pedido
              </p>
            )}

            <button
              onClick={handlePayClick}
              disabled={paying || cartItems.length === 0}
              className="w-full py-3 rounded-full bg-green-600 text-white font-semibold text-base hover:bg-green-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {paying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Procesando...
                </>
              ) : (
                "Pagar"
              )}
            </button>
          </div>

        </div>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia>
              <CreditCard className="w-5 h-5 text-primary" />
            </AlertDialogMedia>
            <AlertDialogTitle>¿Confirmar pedido?</AlertDialogTitle>
            <AlertDialogDescription>
              <span className="block">
                Método: {deliveryMethod === "delivery" ? "Delivery" : "Recoger en tienda"}
              </span>
              <span className="block font-semibold text-foreground mt-1">
                Total: RD$ {(total * 150).toFixed(2)}
              </span>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handlePayConfirmed} disabled={paying}>
              {paying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Procesando...
                </>
              ) : (
                "Confirmar y pagar"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default CheckoutView;
