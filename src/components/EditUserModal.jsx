// src/components/EditUserModal.jsx
import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Loader from "@/components/Loader";
import { toast } from "react-toastify";
import { useGet } from "@/Hooks/useGet";
import { usePost } from "@/Hooks/usePost";

export default function EditUserModal({ open, onClose, userId, refetch }) {
  const { data, isLoading } = useGet(`/api/users/${userId}`, { auth: true, enabled: !!userId });

  const { postData } = usePost(); // سنستخدمه كـ PUT
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    role: "",
    isVerified: false,
  });

  // تحميل بيانات اليوزر داخل الفورم
  useEffect(() => {
    if (data?.user) {
      setForm(data.user);
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
    const token = localStorage.getItem("token");
const updateUser = async (id, data) => {
  const res = await fetch(`https://e-commerceback-production-71fa.up.railway.app/api/users/${id}`, {
    method: "PATCH",
    headers: { 
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}` 
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed");
  return res.json();
};
  const handleSubmit = async () => {
    try {
       await updateUser(userId, form); // خلاص بقى PATCH 100% // 🔥 PUT هنا
      toast.success("User updated successfully!");
      refetch();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update user.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <Loader />
        ) : (
          <div className="space-y-3">
            <Input
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
              placeholder="First Name"
            />

            <Input
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              placeholder="Last Name"
            />

            <Input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
            />

            <Input
              name="phone_number"
              value={form.phone_number}
              onChange={handleChange}
              placeholder="Phone Number"
            />

            <Input
              name="role"
              value={form.role}
              onChange={handleChange}
              placeholder="Role"
            />

            <Button className="w-full" onClick={handleSubmit}>
              Save Changes
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
