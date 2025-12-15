import React, { useEffect, useState } from "react";
import { Edit2, Trash2, Plus } from "lucide-react";
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";
import { useGet } from "@/Hooks/useGet";
import { usePatch } from "@/Hooks/usePatch";
import { useDelete } from "@/Hooks/useDelete";
import { usePost } from "@/Hooks/usePost"; // ← جديد
import { Button } from "@/components/ui/button"; // ← لزر الـ Add
import CategoryDialog from "./EditCategoryDialog"; // ← غيري الاسم لو سميتيه EditCategoryDialog برضو

function CategoryPage() {
  const { data, loading, error } = useGet("/api/categories", {
    auth: true,
  });
  const { patchData } = usePatch();
  const { deleteItem } = useDelete();
  const { postData } = usePost(); // ← جديد

  const [categories, setCategories] = useState([]);

  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    categoryId: null,
    categoryName: "",
  });

  // حالة الـ Dialog المشترك (Add / Edit)
  const [categoryDialog, setCategoryDialog] = useState({
    open: false,
    categoryId: null, // null → Add, غير null → Edit
    oldName: "",
    oldImage: "",
  });

  // sync API data
  useEffect(() => {
    if (Array.isArray(data)) {
      setCategories(
        data.map((c) => {
          let imageUrl = "";
          if (c.img && typeof c.img === "object") {
            if (Array.isArray(c.img) && c.img.length > 0) {
              imageUrl = c.img[0];
            } else if (c.img[0]) {
              imageUrl = c.img[0];
            }
          } else if (typeof c.img === "string") {
            imageUrl = c.img;
          }

          return {
            id: c.categoryid,
            name: c.name,
            image: imageUrl,
          };
        })
      );
    }
  }, [data]);

  // فتح نافذة الإضافة
  const handleAdd = () => {
    setCategoryDialog({
      open: true,
      categoryId: null,
      oldName: "",
      oldImage: "",
    });
  };

  // فتح نافذة التعديل
  const handleEdit = (category) => {
    setCategoryDialog({
      open: true,
      categoryId: category.id,
      oldName: category.name,
      oldImage: category.image,
    });
  };

  // الدالة الموحدة للـ Add والـ Edit
  const handleConfirm = async ({ name, image, removeImage }) => {
    if (!name.trim()) return;

    try {
      if (categoryDialog.categoryId === null) {
        // ====== Add Mode ======
        const formData = new FormData();
        formData.append("name", name);
        if (image instanceof File) {
          formData.append("image", image);
        }

        const response = await postData("/api/categories", formData);

        // افترضي إن الـ response بيرجع البيانات الجديدة
        const newCat = response?.data || {};
        const newCategory = {
          id: newCat.categoryid || newCat.id,
          name: newCat.name || name,
          image: image ? URL.createObjectURL(image) : "/placeholder-image.png",
        };

        setCategories((prev) => [...prev, newCategory]);
      } else {
        // ====== Edit Mode ======
        const formData = new FormData();
        formData.append("name", name);

        if (image instanceof File) {
          formData.append("image", image);
        } else if (removeImage) {
          formData.append("image", ""); // أو ابعتي removeImage=true لو الـ backend بيدعمه
        }
        // لو ما غيرش الصورة → ما نبعتش حقل image

        await patchData(`/api/categories/${categoryDialog.categoryId}`, formData);

        setCategories((prev) =>
          prev.map((c) =>
            c.id === categoryDialog.categoryId
              ? {
                  ...c,
                  name,
                  image:
                    image instanceof File
                      ? URL.createObjectURL(image)
                      : removeImage
                      ? "/placeholder-image.png"
                      : c.image,
                }
              : c
          )
        );
      }

      // إغلاق الـ Dialog بعد النجاح
      setCategoryDialog({ open: false, categoryId: null, oldName: "", oldImage: "" });
    } catch (err) {
      console.log("Operation error:", err);
    }
    
  };

  const handleDeleteClick = (category) => {
    setDeleteDialog({
      open: true,
      categoryId: category.id,
      categoryName: category.name,
    });
  };

  const confirmDelete = async () => {
    try {
      await deleteItem(`/api/categories/${deleteDialog.categoryId}`);

      setCategories((prev) =>
        prev.filter((c) => c.id !== deleteDialog.categoryId)
      );
    } catch (err) {
      console.log("Delete error:", err);
    } finally {
      setDeleteDialog({ open: false, categoryId: null, categoryName: "" });
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (error)
    return (
      <p className="p-6 text-red-500">
        {error.message || JSON.stringify(error)}
      </p>
    );

  return (
    <div className="p-6">
      {/* عنوان الصفحة + زر الإضافة */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
        <Button onClick={handleAdd} className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Category
        </Button>
      </div>

      {/* الهيدر الرمادي */}
      <div className="bg-gray-100 rounded-t-lg px-6 py-4">
        <div className="grid grid-cols-12 gap-4 text-sm font-semibold text-gray-600">
          <div className="col-span-2">Image</div>
          <div className="col-span-4">Type</div>
          <div className="col-span-2 text-center">Action</div>
        </div>
      </div>

      {/* قائمة الفئات */}
      <div className="space-y-3 mt-3">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-lg border border-gray-200 px-6 py-4 hover:shadow-md transition-shadow"
          >
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-2">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={category.image || "/placeholder-image.png"}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="col-span-4">
                <p className="text-gray-800 font-medium">{category.name}</p>
              </div>

              <div className="col-span-2 flex justify-center gap-2">
                <button
                  onClick={() => handleEdit(category)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Edit2 className="w-5 h-5 text-gray-600 hover:text-primary" />
                </button>

                <button
                  onClick={() => handleDeleteClick(category)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5 text-gray-600 hover:text-red-500" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* رسالة عدم وجود فئات */}
      {categories.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No categories available</p>
        </div>
      )}

      {/* Delete Dialog */}
      <ConfirmDeleteDialog
        open={deleteDialog.open}
        onClose={() =>
          setDeleteDialog({ open: false, categoryId: null, categoryName: "" })
        }
        onConfirm={confirmDelete}
        title="Delete Category"
        message={`Are you sure you want to delete "${deleteDialog.categoryName}" category?`}
      />

      {/* Dialog مشترك للـ Add والـ Edit */}
      <CategoryDialog
        open={categoryDialog.open}
        onClose={() =>
          setCategoryDialog({ open: false, categoryId: null, oldName: "", oldImage: "" })
        }
        onConfirm={handleConfirm}
        currentName={categoryDialog.oldName}
        currentImageUrl={categoryDialog.oldImage}
      />
    </div>
  );
}

export default CategoryPage;