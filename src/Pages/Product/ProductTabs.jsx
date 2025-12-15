// components/ProductTabs.jsx
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DealsOfTheDay from "../Deals";
import customBullet from "@/assets/icon.png";
import { useGet } from "@/Hooks/useGet";
import { usePost } from "@/Hooks/usePost";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";

const ProductTabs = ({ description, additionalInfo }) => {
  const { id: productId } = useParams();
  const [selectedRating, setSelectedRating] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [review, setReview] = useState("");

  // 🔥 جلب الـ Reviews (الـ API بيرجع array مباشرة)
  const { data: reviews = [], isLoading, refetch } = useGet(`/api/reviews/${productId}`, {
    auth: true,
    useCache: false,
  });

  const { postData, loading: submitting } = usePost();

  // لو الـ data مش array (لأي سبب)، نضمن إنه array
  const reviewsList = Array.isArray(reviews) ? reviews : [];

  // 🔥 إرسال Review جديد
  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (selectedRating === 0) {
      toast.error("Please select a rating!");
      return;
    }

    if (!review.trim()) {
      toast.error("Please write your review!");
      return;
    }

    try {
      await postData("/api/reviews", {
        productid: productId,
        review: review.trim(),
        rating: selectedRating,
      });

      toast.success("Review submitted successfully!");
      refetch(); // تحديث الـ reviews

      // مسح الفورم
      setSelectedRating(0);
      setName("");
      setEmail("");
      setReview("");
    } catch (error) {
      toast.error("Failed to submit review. Please try again.");
    }
  };

  // دالة لتنسيق التاريخ
  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "Recently";
    }
  };

  return (
    <div className="w-[80%] mx-auto my-10">
      <Tabs defaultValue="description" className="mt-4 m-auto flex justify-center items-center">
        <TabsList className="w-[80%] bg-transparent">
          <TabsTrigger
            value="description"
            className="text-secondary text-xl hover:text-primary !shadow-none data-[state=active]:!border-primary data-[state=active]:!text-primary transition-all border-none relative px-0"
          >
            <span className="border-b-2 !shadow-none border-secondary hover:border-primary pb-1">
              Description
            </span>
          </TabsTrigger>
          <TabsTrigger
            className="text-secondary text-xl hover:text-primary !shadow-none transition-all border-none relative px-0 data-[state=active]:!border-primary data-[state=active]:!text-primary "
            value="additional"
          >
            <span className="border-b-2 border-secondary hover:border-primary data-[state=active]:border-primary data-[state=active]:text-primary pb-1">
              Additional Information
            </span>
          </TabsTrigger>
          <TabsTrigger
            className="text-secondary text-xl hover:text-primary !shadow-none transition-all border-none relative px-0 data-[state=active]:!border-primary data-[state=active]:!text-primary"
            value="review"
          >
            <span className="border-b-2 border-secondary hover:border-primary data-[state=active]:border-primary data-[state=active]:text-primary pb-1">
              Reviews ({reviewsList.length})
            </span>
          </TabsTrigger>
        </TabsList>

        {/* Description */}
        <TabsContent value="description" className="mt-8">
          <div className="text-secondary space-y-6">
            <p className="text-lg leading-relaxed">{description}</p>
            <p className="text-lg leading-relaxed">
              Molestie nunc in mauris in risus fermentum. Sit venenatis et viverra id aliquet porta. Risus urna quis 
              amet libero id. Ut viverra sagittis nunc est molestie nunc nec. Cursus aliquet venenatis phasellus nunc 
              nam lacinia fames sit velit. Lectus commodo nibh mauris consectetur quis.
            </p>
            <ul className="space-y-4">
              {[
                "Lorem ipsum dolor sit amet consectetur.",
                "Lorem ipsum dolor sit amet consectetur.",
                "Lorem ipsum dolor sit amet consectetur.",
                "Lorem ipsum dolor sit amet consectetur.",
                "Lorem ipsum dolor sit amet consectetur.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <img src={customBullet} alt="bullet" className="w-5 h-5 mt-0.5 object-contain flex-shrink-0" />
                  <span className="text-lg leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>

        {/* Additional Information */}
        <TabsContent value="additional" className="">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-secondary my-6">
            {/* ... نفس الكود السابق للـ Additional Information ... */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">1. Shipping & Delivery Policy</h3>
              <ul className="space-y-3">
                {["Shipping Costs Based on Region", "Estimated delivery time", "Partner Shipping Companies", "Free Shipping policy (if applicable)"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <img src={customBullet} alt="" className="w-4 h-4 mt-1 object-contain" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">2. Return & Exchange Policy</h3>
              <ul className="space-y-3">
                {["The allowed period for returns", "Conditions for returns and acceptance", "Refund Method", "Products that cannot be returned"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <img src={customBullet} alt="" className="w-4 h-4 mt-1 object-contain" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">3. Available Payment Methods</h3>
              <ul className="space-y-3">
                {["Accepted Credit/Debit cards", "Cash on Delivery", "E-Wallets / Digital Wallets", "Installment plans (if available)"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <img src={customBullet} alt="" className="w-4 h-4 mt-1 object-contain" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </TabsContent>

        {/* Reviews */}
        <TabsContent value="review" className="w-full">
          <div className="my-8">
            {/* Rating Statistics (ثابتة دلوقتي) */}
            <div className="flex items-start gap-8 mb-12">
              <div className="flex-1 space-y-3">
                {[
                  { label: "five", count: 989 },
                  { label: "Four", count: "4.5k" },
                  { label: "Three", count: 50 },
                  { label: "Two", count: 16 },
                  { label: "One", count: 8 },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 w-12 capitalize">{item.label}</span>
                    <span className="text-[#CEB56466]">★</span>
                    <div className="flex-1 h-2.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#CEB56466] rounded-full" style={{ width: `${(5 - i) * 18 + 10}%` }} />
                    </div>
                    <span className="text-sm text-gray-600 w-12 text-right">{item.count}</span>
                  </div>
                ))}
              </div>
              <div className="bg-yellow-50 rounded-xl p-8 text-center min-w-[220px]">
                <div className="text-5xl font-bold text-gray-800 mb-3">4.3</div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#CEB56466] text-2xl">★</span>
                  ))}
                </div>
                <div className="text-sm text-gray-600 font-medium">50 Rating</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Recent Feedbacks */}
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Recent Feedbacks</h3>
                {isLoading ? (
                  <p className="text-gray-500">Loading reviews...</p>
                ) : reviewsList.length === 0 ? (
                  <p className="text-gray-500">No reviews yet. Be the first to review!</p>
                ) : (
                  <div className="space-y-4">
                    {reviewsList.map((reviewItem) => (
                      <div key={reviewItem.reviewid} className="border border-gray-200 rounded-xl p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold text-lg flex-shrink-0">
                            {reviewItem.userid?.toString().charAt(0) || "U"}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold text-gray-900 text-base">
                                User {reviewItem.userid || "Anonymous"}
                              </h4>
                              <div className="flex items-center gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                  <span
                                    key={i}
                                    className={`text-base ${i < reviewItem.rating ? "text-[#CEB56466]" : "text-gray-300"}`}
                                  >
                                    ★
                                  </span>
                                ))}
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">{reviewItem.review}</p>
                            <p className="text-xs text-gray-500 mt-2">
                              {formatDate(reviewItem.created_at)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Review Form */}
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Add a Review</h3>
                <form onSubmit={handleSubmitReview} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Add Your Rating</label>
                    <div className="flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSelectedRating(i + 1)}
                          className={`text-3xl transition-colors ${i < selectedRating ? "text-[#CEB56466]" : "text-gray-300"} hover:text-[#CEB56466]`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#CEB56466]" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#CEB56466]" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Write Your Review</label>
                    <textarea
                      rows="3"
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#CEB56466] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#CEB56466] hover:bg-yellow-500 text-white font-semibold py-2 rounded-lg transition-colors shadow-sm disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <div className="text-center py-5">
        <p className="text-lg font-semibold text-secondary mb-2">Related Product</p>
        <p className="text-2xl text-primary font-semibold">Explore Related product</p>
      </div>
      <DealsOfTheDay title={null} />
    </div>
  );
};

export default ProductTabs;