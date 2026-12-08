"use client";

import React, { useState } from "react";
import { Package, Plus } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { CatalogProduct } from "@/types/safety";

export default function AdminProductManagementPage() {
  const { products, setProducts, showToast } = useDemo();
  const [openAdd, setOpenAdd] = useState(false);
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("29");
  const [stock, setStock] = useState("100");
  const [category, setCategory] = useState<CatalogProduct["category"]>("QR Tag");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !sku.trim()) return;
    const stockNum = Number(stock) || 0;
    const item: CatalogProduct = {
      id: `PRD-${Date.now().toString().slice(-3)}`,
      sku: sku.trim().toUpperCase(),
      name: name.trim(),
      category,
      price: Number(price) || 19,
      stock: stockNum,
      status: stockNum > 50 ? "In Stock" : stockNum > 0 ? "Low Stock" : "Out of Stock",
      salesCount: 0,
    };
    setProducts((prev) => [item, ...prev]);
    setOpenAdd(false);
    setName("");
    setSku("");
    showToast("Product Added (Demo)", `${item.name} added to catalog.`, "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Product Management</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage safety hardware, QR decals, GPS keychains, and AI Dashcam inventory.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpenAdd(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <div key={p.id} className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Package className="w-5 h-5 text-violet-400" />
                <Badge
                  variant={
                    p.status === "In Stock"
                      ? "safe"
                      : p.status === "Low Stock"
                        ? "caution"
                        : "sos"
                  }
                >
                  {p.status}
                </Badge>
              </div>
              <h3 className="text-sm font-semibold text-white">{p.name}</h3>
              <p className="text-[11px] font-mono text-slate-400">
                {p.sku} • {p.category}
              </p>
            </div>
            <div className="pt-3 border-t border-white/8 flex items-center justify-between text-xs">
              <span className="text-lg font-bold text-white">${p.price}</span>
              <span className="text-slate-400">
                {p.stock} left • {p.salesCount} sold
              </span>
            </div>
          </div>
        ))}
      </div>

      <Modal open={openAdd} onClose={() => setOpenAdd(false)} title="Add Hardware / QR Product">
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Product Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">SKU</label>
              <input
                type="text"
                required
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="AEG-NEW-01"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CatalogProduct["category"])}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              >
                <option value="QR Tag">QR Tag</option>
                <option value="GPS Hardware">GPS Hardware</option>
                <option value="AI Dashcam">AI Dashcam</option>
                <option value="Wearable">Wearable</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Price (USD)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Initial Stock</label>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpenAdd(false)}
              className="px-4 py-2 rounded-lg text-xs text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
            >
              Save Product
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
