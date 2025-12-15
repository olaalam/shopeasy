// EditCategoryDialog.jsx → نعدل الملف ده (أو نغير اسمه إلى CategoryDialog.jsx)

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CategoryDialog = ({ 
  open, 
  onClose, 
  onConfirm, 
  currentName = "", 
  currentImageUrl = null   // null يعني add جديد
}) => {
  const isEditMode = !!currentName; // لو في اسم → edit، لو لا → add

  const [name, setName] = useState("");
  const [imagePreview, setImagePreview] = useState(currentImageUrl || null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (open) {
      setName(currentName || "");
      setImagePreview(currentImageUrl || null);
      setSelectedImage(null);
    }
  }, [open, currentName, currentImageUrl]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setSelectedImage(null);
    // نرست الـ input file
    const input = document.getElementById("image");
    if (input) input.value = "";
  };

  const handleSave = () => {
    if (!name.trim()) {
      alert("Category name is required!");
      return;
    }

    onConfirm({
      name: name.trim(),
      image: selectedImage, // File أو null
      removeImage: !imagePreview && currentImageUrl, // كان في صورة قديمة ومسحها
    });

    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditMode ? "Edit Category" : "Add New Category"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Name Input */}
          <div className="space-y-2">
            <Label htmlFor="name">Category Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter category name"
              autoFocus
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-3">
            <Label htmlFor="image">Category Image {isEditMode ? "(optional)" : ""}</Label>
            
            {/* معاينة الصورة */}
            {imagePreview ? (
              <div className="relative inline-block">
                <img
                  src={imagePreview}
                  alt="Category preview"
                  className="w-full max-w-xs h-48 object-cover rounded-lg border"
                />
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2"
                  onClick={handleRemoveImage}
                >
                  Remove
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-center w-full">
                <div className="bg-gray-100 border-2 border-dashed rounded-lg p-8 text-center text-gray-500">
                  No image selected
                </div>
              </div>
            )}

            {/* File Input */}
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="cursor-pointer"
            />
            <p className="text-xs text-gray-500">
              {isEditMode 
                ? "Upload a new image to replace the current one" 
                : "Upload an image for the category"}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            {isEditMode ? "Save Changes" : "Add Category"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CategoryDialog;