
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trash2, Edit2 } from "lucide-react";
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";
import EditReviewDialog from "./EditReviewDialog";
import { useGet } from "@/Hooks/useGet";
import { useDelete } from "@/Hooks/useDelete";
import Loader from "@/components/Loader";
import { toast } from "react-toastify";
import axios from "axios";

// Reusable Reviews Component
function ReviewsList({ apiEndpoint, showEditButton = false, showDeleteButton = true }) {
  const { data, isLoading, error, refetch } = useGet(apiEndpoint, { auth: true });
  const { deleteItem } = useDelete();
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    reviewId: null,
    userName: "",
  });

  const [editDialog, setEditDialog] = useState({
    open: false,
    reviewId: null,
    currentReview: "",
    currentRating: 0,
  });

  const reviews = data || [];

  const handleDeleteClick = (review) => {
    setDeleteDialog({
      open: true,
      reviewId: review.reviewid,
      userName: review.userName || "User",
    });
  };

  const handleEditClick = (review) => {
    setEditDialog({
      open: true,
      reviewId: review.reviewid,
      currentReview: review.review,
      currentRating: review.rating,
    });
  };

  const confirmDelete = async () => {
    try {
      await deleteItem(`/api/reviews/${deleteDialog.reviewId}`);
      toast.success("Review deleted successfully");
      refetch();
      setDeleteDialog({ open: false, reviewId: null, userName: "" });
    } catch (e) {
      toast.error("Error deleting review");
    }
  };

  const confirmEdit = async (newReview, newRating) => {
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      await axios.put(
        `${baseUrl}/api/reviews/${editDialog.reviewId}`,
        {
          review: newReview,
          rating: newRating,
        },
        { headers }
      );

      toast.success("Review updated successfully");
      refetch();
      setEditDialog({ open: false, reviewId: null, currentReview: "", currentRating: 0 });
    } catch (e) {
      toast.error(e.response?.data?.message || "Error updating review");
    }
  };

  if (isLoading) return <Loader />;
  if (error) return <p className="text-red-600 p-6">{error.message}</p>;

  return (
    <div className="p-6 space-y-4">
      {reviews.map((review) => (
        <div
          key={review.reviewid}
          className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow relative"
        >
          <div className="flex gap-4">
            {/* User Avatar */}
            <div className="flex-shrink-0">
              <Avatar className="h-12 w-12">
                <AvatarImage src={review.userImage} />
                <AvatarFallback className="bg-gray-200 text-gray-600">
                  {review.userName
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("") || "U"}
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Review Content */}
            <div className="flex-grow">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">
                  {review.userName || "User"}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-lg ${
                        i < review.rating ? "text-yellow-400" : "text-gray-300"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                {review.review}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                {new Date(review.created_at).toLocaleString()}
              </p>
            </div>

            {/* Product Image */}
            {review.productImage && (
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={review.productImage}
                    alt="Product"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            {showEditButton && (
              <button
                onClick={() => handleEditClick(review)}
                className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit2 className="w-4 h-4 text-blue-500 hover:text-blue-700" />
              </button>
            )}
            
            {showDeleteButton && (
              <button
                onClick={() => handleDeleteClick(review)}
                className="p-2 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4 text-red-400 hover:text-red-600" />
              </button>
            )}
          </div>
        </div>
      ))}

      {reviews.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No reviews available</p>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={deleteDialog.open}
        onClose={() =>
          setDeleteDialog({ open: false, reviewId: null, userName: "" })
        }
        onConfirm={confirmDelete}
        title="Delete Review"
        message={`Are you sure you want to delete the review by "${deleteDialog.userName}"?`}
      />

      {/* Edit Review Dialog */}
      {showEditButton && (
        <EditReviewDialog
          open={editDialog.open}
          onClose={() =>
            setEditDialog({ open: false, reviewId: null, currentReview: "", currentRating: 0 })
          }
          onConfirm={confirmEdit}
          currentReview={editDialog.currentReview}
          currentRating={editDialog.currentRating}
        />
      )}
    </div>
  );
}
export default ReviewsList;