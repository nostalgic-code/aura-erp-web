"use client";

import { FormEvent } from "react";
import { Badge, Button, Card, Field, PageHeader, Select, TextInput } from "@/components/ui";
import { formatDate, formatMoney, onHand } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { MovementType } from "@/lib/types";

export default function InventoryPage() {
  const { products, movements, addMovement } = useStore();

  function onMove(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    addMovement({
      productId: String(data.get("productId")),
      type: String(data.get("type")) as MovementType,
      quantity: Number(data.get("quantity") || 0),
      note: String(data.get("note") || "").trim() || "Manual movement",
    });
    form.reset();
  }

  const recent = [...movements].reverse().slice(0, 8);

  return (
    <div>
      <PageHeader
        title="Inventory"
        description="Products, on-hand stock, and simple in / out / adjust movements. Mock data only."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">SKU</th>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">On hand</th>
                <th className="px-4 py-3 font-medium">Reorder</th>
                <th className="px-4 py-3 font-medium">Price</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                const qty = onHand(product.id, movements);
                const low = qty <= product.reorderLevel;
                return (
                  <tr key={product.id} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-mono text-xs">{product.sku}</td>
                    <td className="px-4 py-3">{product.name}</td>
                    <td className="px-4 py-3">
                      <span className={low ? "font-medium text-rose-700" : ""}>
                        {qty} {product.unit}
                      </span>
                      {low ? (
                        <span className="ml-2">
                          <Badge tone="rose">low</Badge>
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      {product.reorderLevel}
                    </td>
                    <td className="px-4 py-3">{formatMoney(product.sellPrice)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="mb-4 font-medium">Record movement</h2>
            <form className="space-y-3" onSubmit={onMove}>
              <Field label="Product">
                <Select name="productId" required>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.sku} — {product.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Type">
                <Select name="type" defaultValue="out">
                  <option value="in">In</option>
                  <option value="out">Out</option>
                  <option value="adjust">Adjust (set on-hand)</option>
                </Select>
              </Field>
              <Field label="Quantity">
                <TextInput name="quantity" type="number" min={0} required />
              </Field>
              <Field label="Note">
                <TextInput name="note" placeholder="Optional" />
              </Field>
              <Button type="submit" className="w-full">
                Save movement
              </Button>
            </form>
          </Card>
          <Card className="p-5">
            <h2 className="mb-3 font-medium">Recent movements</h2>
            <ul className="space-y-3 text-sm">
              {recent.map((movement) => {
                const product = products.find((item) => item.id === movement.productId);
                return (
                  <li key={movement.id}>
                    <p className="font-medium">
                      {movement.type.toUpperCase()} · {movement.quantity} {product?.unit}
                    </p>
                    <p className="text-xs text-slate-500">
                      {product?.name} · {formatDate(movement.createdAt)}
                    </p>
                    <p className="text-xs text-slate-400">{movement.note}</p>
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
