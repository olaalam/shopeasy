import React, { useState } from "react";
import ProductCard from "@/Pages/Product/ProductCard";
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";
import EditProductDialog from "./EditProductDialog";
import AddProductDialog from "./AddProductDialog";
import { useGet } from "@/Hooks/useGet";
import { useDelete } from "@/Hooks/useDelete";
import Loader from "@/components/Loader";
import { toast } from "react-toastify";
import { Plus } from "lucide-react";

// Reusable Stock Management Component
function StockManagement({ 
  apiEndpoint, 
  showAddButton = false,
  pageTitle = "Stock Management",
  dataKey = "products"
}) {
  console.log("StockManagement rendered with apiEndpoint:", apiEndpoint);
  console.log("Full props:", { apiEndpoint, pageTitle});
  const effectiveEndpoint = apiEndpoint || "/api/products";
  const { data, isLoading, error, refetch } = useGet(effectiveEndpoint, { auth: true });
  const { deleteItem } = useDelete();

  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    productId: null,
  });

  const [editDialog, setEditDialog] = useState({
    open: false,
    productId: null,
  });

  const [addDialog, setAddDialog] = useState(false);

  const products = data?.[dataKey] || [];

  const handleEditProduct = (id) => {
    setEditDialog({
      open: true,
      productId: id,
    });
  };

  const handleDeleteProduct = (productId) => {
    setDeleteDialog({
      open: true,
      productId,
    });
  };

  const confirmDelete = async () => {
    try {
      await deleteItem(`/api/products/${deleteDialog.productId}`);
      toast.success("Product deleted successfully!");
      refetch();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product.");
    } finally {
      setDeleteDialog({ open: false, productId: null });
    }
  };

  if (isLoading) return <Loader />;
  if (error) return <p className="p-6 text-red-600">Error: {error.message}</p>;

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{pageTitle}</h2>
          <p className="text-gray-600 mt-1">Total Products: {products.length}</p>
        </div>

        {showAddButton && (
          <button
            onClick={() => setAddDialog(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Product
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.productid}
            product={{
              id: product.productid,
              name: product.title,
              image: product.img?.[0],
              category: product.categoryid,
              code: product.productid,
              stock: product.stock,
              price: product.price,
            }}
            variant="admin"
            onDelete={() => handleDeleteProduct(product.productid)}
            onEdit={() => handleEditProduct(product.productid)}
          />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products available</p>
          {showAddButton && (
            <button
              onClick={() => setAddDialog(true)}
              className="mt-4 text-teal-600 hover:text-teal-700 font-medium"
            >
              Add your first product
            </button>
          )}
        </div>
      )}

      <ConfirmDeleteDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, productId: null })}
        onConfirm={confirmDelete}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
      />

      <EditProductDialog
        open={editDialog.open}
        onClose={() => setEditDialog({ open: false, productId: null })}
        productId={editDialog.productId}
        onUpdated={() => refetch()}
      />

      {showAddButton && (
        <AddProductDialog
          open={addDialog}
          onClose={() => setAddDialog(false)}
          onAdded={() => {
            refetch();
            setAddDialog(false);
          }}
        />
      )}
    </div>
  );
}

export default StockManagement;