import ReviewsList from "../AdminDashboard/ReviewsPage";

// Buyer Dashboard Page
export function BuyerReviewsPage() {
  return (
    <ReviewsList 
      apiEndpoint="/api/reviews/UserReviews" 
      showEditButton={true}
      showDeleteButton={true}
    />
  );
}