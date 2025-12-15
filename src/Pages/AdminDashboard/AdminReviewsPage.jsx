import ReviewsList from "./ReviewsPage";

// Admin Dashboard Page
export default function AdminReviewsPage() {
  return <ReviewsList apiEndpoint="/api/reviews" showDeleteButton={true} />;
}
