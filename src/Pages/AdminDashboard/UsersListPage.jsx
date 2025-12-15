import React, { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Edit, Trash2 } from "lucide-react";

import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import { useGet } from "@/Hooks/useGet";
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";
import { useDelete } from "@/Hooks/useDelete";
import Loader from "@/components/Loader";
import EditUserModal from "@/components/EditUserModal";

export default function UsersListPage() {
    const { data, isLoading, error, refetch } = useGet("/api/users/view-users", { auth: true });
    const { deleteItem } = useDelete();
const [openEdit, setOpenEdit] = useState(false);
const [selectedUserId, setSelectedUserId] = useState(null);

    const [selectedUser, setSelectedUser] = useState(null);
    const [openDelete, setOpenDelete] = useState(false);

    // 🗑 تنفيذ الحذف
const handleDelete = async () => {
  try {
    await deleteItem(`/api/users/${selectedUser.userid}`);
    toast.success(`User "${selectedUser.first_name} ${selectedUser.last_name}" deleted successfully`);
    refetch();
  } catch (err) {
    console.error(err);
    toast.error("Failed to delete user. Please try again!");
  }
};

// بعد استخدام useGet
const users = data?.users || [];

    if (isLoading) return <Loader/>;
    if (error) return <p className="p-6 text-red-600">Error: {error.message}</p>;

    return (
        <div className="p-6">
            {/* Delete Confirmation */}
            <ConfirmDeleteDialog
                open={openDelete}
                onClose={setOpenDelete}
                onConfirm={handleDelete}
                title="Delete User"
                message={`Are you sure you want to delete user "${selectedUser?.first_name} ${selectedUser?.last_name}" ?`}
            />
            <EditUserModal
  open={openEdit}
  onClose={() => setOpenEdit(false)}
  userId={selectedUserId}
  refetch={refetch}
/>


            <div className="bg-white rounded-lg shadow-sm border">
                <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-100 text-sm font-semibold text-gray-600">
                    <div className="col-span-1"></div>
                    <div className="col-span-3">Name</div>
                    <div className="col-span-4">Email</div>
                    <div className="col-span-2">Role</div>
                    <div className="col-span-2 text-center">Action</div>
                </div>

                {users?.map((user, i) => (
                    <div
                        key={i}
                        className="grid grid-cols-12 gap-4 px-6 py-4 border-b last:border-0 hover:bg-gray-50 transition"
                    >
                        <div className="col-span-1 flex items-center">
                            <Avatar className="h-15 w-15">
                                <AvatarFallback className="bg-gray-200 text-gray-600 font-semibold">
                                    {user.first_name[0]}{user.last_name[0]}
                                </AvatarFallback>
                            </Avatar>
                        </div>

                        <div className="col-span-3 flex items-center font-medium">
                            {user.first_name} {user.last_name}
                        </div>

                        <div className="col-span-4 flex items-center text-gray-600">
                            {user.email}
                        </div>

                        <div className="col-span-2 flex items-center">
                            <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                                {user.role}
                            </Badge>
                        </div>

                        <div className="col-span-2 flex justify-center">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                        <MoreHorizontal className="h-5 w-5" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
<DropdownMenuItem
  className="cursor-pointer"
  onClick={() => {
    setSelectedUserId(user.userid);
    setOpenEdit(true);
  }}
>
  <Edit className="w-4 h-4 mr-2" />
  Edit
</DropdownMenuItem>


                                    <DropdownMenuItem
                                        className="cursor-pointer text-red-600"
                                        onClick={() => {
                                            setSelectedUser(user);
                                            setOpenDelete(true);
                                        }}
                                    >
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
