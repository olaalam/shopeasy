// components/EditProductDialog.jsx
import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useGet } from "@/Hooks/useGet";
import { toast } from "react-toastify";
import { usePatch } from "@/Hooks/usePatch";

export default function EditProductDialog({ open, onClose, productId, onUpdated }) {
  const { data, isLoading } = useGet(`/api/products/${productId}`, { auth: true });
  const { patchData, loading } = usePatch();

  const [form, setForm] = useState({
    title: "",
    price: "",
    stock: "",
  });

  useEffect(() => {
    if (data?.product) {
      setForm({
        title: data.product.title,
        price: data.product.price,
        stock: data.product.stock,
      });
    }
  }, [data]);

  const updateProduct = async () => {
    try {
      await patchData(`/api/products/${productId}`, form); // PATCH API
      toast.success("Product updated!");
      onUpdated();
      onClose();
    } catch (err) {
      toast.error("Update failed!");
      console.error(err);
    }
  };

  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <>
            <Input
              className="mb-2"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Product Title"
            />
            <Input
              className="mb-2"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="Price"
              type="number"
            />
            <Input
              className="mb-2"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              placeholder="Stock"
              type="number"
            />

            <Button className="w-full mt-3" onClick={updateProduct} disabled={loading}>
              Save Changes
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
