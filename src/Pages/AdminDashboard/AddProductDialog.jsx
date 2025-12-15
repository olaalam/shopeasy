import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "react-toastify";

// Hook للـ fetch
function useGet(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_BASE_URL;
        const token = localStorage.getItem("token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        
        const response = await fetch(`${baseUrl}${url}`, { headers });
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

function AddProductDialog({ open, onClose, onAdded }) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  // Fetch categories
  const { data: categories, loading: categoriesLoading } = useGet("/api/categories");

  const [formData, setFormData] = useState({
    categoryid: "",
    title: "",
    p_description: "",
    price: "",
    stock: "",
    availability_status: "In stock",
    discount_percent: "0",
  });

  const [imageFiles, setImageFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles((prev) => [...prev, ...files]);
  };

  const removeImage = (index) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.title || !formData.price || !formData.stock || !formData.categoryid) {
      toast.warn("Please fill in all required fields");
      return;
    }

    if (imageFiles.length === 0) {
      toast.warn("Please upload at least one image");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      // إنشاء FormData
      const formDataToSend = new FormData();
      formDataToSend.append("categoryid", Number(formData.categoryid));
      formDataToSend.append("title", formData.title);
      formDataToSend.append("p_description", formData.p_description);
      formDataToSend.append("price", Number(formData.price));
      formDataToSend.append("stock", Number(formData.stock));
      formDataToSend.append("availability_status", formData.availability_status);
      formDataToSend.append("discount_percent", Number(formData.discount_percent) || 0);

      // إضافة الصور
      imageFiles.forEach((file) => {
        formDataToSend.append("images", file);
      });

      const response = await fetch(`${baseUrl}/api/products`, {
        method: "POST",
        headers: headers,
        body: formDataToSend,
      });

      if (!response.ok) {
        throw new Error("Failed to add product");
      }

      toast.success("Product added successfully!");

      // Reset form
      setFormData({
        categoryid: "",
        title: "",
        p_description: "",
        price: "",
        stock: "",
        availability_status: "In stock",
        discount_percent: "0",
      });
      setImageFiles([]);

      onAdded();
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Product</DialogTitle>
          <DialogDescription>
            Fill in the details to add a new product to your inventory.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Title */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Product Title <span className="text-red-500">*</span>
            </label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Apple Watch Series 9"
            />
          </div>

          {/* Category Dropdown */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Category <span className="text-red-500">*</span>
            </label>
            {categoriesLoading ? (
              <div className="text-sm text-gray-500">Loading categories...</div>
            ) : (
              <select
                name="categoryid"
                value={formData.categoryid}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a category</option>
                {categories?.map((category) => (
                  <option key={category.categoryid} value={category.categoryid}>
                    {category.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Textarea
              name="p_description"
              value={formData.p_description}
              onChange={handleChange}
              placeholder="Describe your product..."
              className="min-h-[100px]"
            />
          </div>

          {/* Price & Stock */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Price <span className="text-red-500">*</span>
              </label>
              <Input
                name="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Stock <span className="text-red-500">*</span>
              </label>
              <Input
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                placeholder="0"
              />
            </div>
          </div>

          {/* Discount & Availability */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Discount %</label>
              <Input
                name="discount_percent"
                type="number"
                step="0.01"
                value={formData.discount_percent}
                onChange={handleChange}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <select
                name="availability_status"
                value={formData.availability_status}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="In stock">In stock</option>
                <option value="Out of stock">Out of stock</option>
                <option value="Limited">Limited</option>
              </select>
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Product Images <span className="text-red-500">*</span>
            </label>
            <Input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="cursor-pointer"
            />
            
            {/* عرض الصور المختارة */}
            {imageFiles.length > 0 && (
              <div className="space-y-2 mt-2">
                <p className="text-sm text-gray-600">{imageFiles.length} image(s) selected:</p>
                <div className="space-y-1">
                  {imageFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                      <span className="text-sm truncate flex-1">{file.name}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeImage(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button className={"!text-black"} variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-primary hover:bg-teal-600"
          >
            {loading ? "Adding..." : "Add Product"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddProductDialog;