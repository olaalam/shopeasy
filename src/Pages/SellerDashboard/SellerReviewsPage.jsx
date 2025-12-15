import ReviewsList from "../AdminDashboard/ReviewsPage";

// Buyer Dashboard Page
export default function SellerReviewsPage() {
  return (
    <ReviewsList 
      apiEndpoint="/api/categories/SellerAllReviews" 
      showEditButton={true}
      showDeleteButton={true}
    />
  );
}