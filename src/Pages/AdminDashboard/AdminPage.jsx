import React, { useState, useEffect } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
// Import your page components
import UsersListPage from "./UsersListPage";
import StockPage from "./StockPage";
import RequestsPage from "./RequestsPage";
import CategoryPage from "./CategoryPage";
import AdminReviewsPage from "./AdminReviewsPage";
import MyOrdersPage from "@/Pages/BuyerDahboard/StockPage";
import { Button } from "@/components/ui/button";
// import OrdersPage from "./OrdersPage"; // uncomment when you have this
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "react-toastify";
import { usePost } from "@/Hooks/usePost";
import { BuyerReviewsPage } from "../BuyerDahboard/ReviewsPage";
import SellerReviewsPage from "../SellerDashboard/SellerReviewsPage";
import SellerStockPage from "../SellerDashboard/SellerStockPage";
import SellerOrder from "../SellerDashboard/SellerOrder";

export default function DynamicDashboard() {
  const [userRole, setUserRole] = useState("");
  const [userInfo, setUserInfo] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { postData } = usePost();

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    brandName: "",
    message: "",
  });

  useEffect(() => {
    // Get user info from localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"))?.user || {};
    
    setUserInfo(storedUser);
    setUserRole(storedUser.role?.toLowerCase() || "buyer");
    
    // Pre-fill form with user data
    setFormData({
      name: `${storedUser.first_name || ""} ${storedUser.last_name || ""}`.trim(),
      phone: storedUser.phone_number || "",
      brandName: "",
      message: "",
    });
  }, []);

  const firstName = userInfo.first_name || "";
  const lastName = userInfo.last_name || "";
  const email = userInfo.email || "";

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.phone || !formData.brandName) {
      toast.error("Please fill all required fields!");
      return;
    }

    setIsSubmitting(true);

    try {
      await postData("/api/requests", {
        role: "seller",
        brand_name: formData.brandName,
        phone_number: formData.phone,
      });

      toast.success("Request submitted successfully!");
      setIsModalOpen(false);

      // Reset Form
      setFormData({
        name: `${firstName} ${lastName}`.trim(),
        phone: userInfo.phone_number || "",
        brandName: "",
        message: "",
      });

    } catch (error) {
      console.error("Submit error:", error);
      toast.error(error?.response?.data?.message || "Failed to submit request");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Define which tabs are available for each role
  const rolePermissions = {
    admin: [
      { value: "users", label: "Users list", component: UsersListPage },
      { value: "stock", label: "Stock", component: StockPage },
      { value: "requests", label: "Requests", component: RequestsPage },
      { value: "category", label: "Category", component: CategoryPage },
      { value: "reviews", label: "Reviews", component: AdminReviewsPage },
    ],
    seller: [
      { value: "stock", label: "Stock", component: SellerStockPage },
      { value: "requests", label: "Orders", component: SellerOrder },
      { value: "reviews", label: "Reviews", component: SellerReviewsPage },
    ],
    buyer: [
      { value: "orders", label: "History Orders", component: MyOrdersPage },
      { value: "reviews", label: "Reviews", component: BuyerReviewsPage },
    ],
  };

  // Get tabs based on current user role
  const availableTabs = rolePermissions[userRole] || rolePermissions.buyer;
  const defaultTab = availableTabs[0]?.value || "orders";
  const [activeTab, setActiveTab] = useState(defaultTab);

  // لو مافيش role معروف
  if (!userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-10">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="flex items-center gap-6 w-full py-6">
          {/* Avatar */}
          <Avatar className="h-40 w-40 border-2 border-gray-200">
            <AvatarFallback className="bg-gray-100 text-4xl font-semibold text-gray-600">
              {firstName.charAt(0)}{lastName.charAt(0)}
            </AvatarFallback>
          </Avatar>

          {/* Info Fields */}
          <div className="flex flex-col gap-4 w-full">
            {/* First Name */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-primary font-bold w-28 text-right">
                First Name :
              </span>
              <div className="relative flex-1 max-w-[50%]">
                <Input
                  value={firstName}
                  readOnly
                  className="h-11 bg-gray-50 border-gray-300 font-medium"
                />
              </div>
            </div>

            {/* Last Name */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-primary font-bold w-28 text-right">
                Last Name :
              </span>
              <div className="relative flex-1 max-w-[50%]">
                <Input
                  value={lastName}
                  readOnly
                  className="h-11 bg-gray-50 border-gray-300 font-medium"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-primary font-bold w-28 text-right">
                Email :
              </span>
              <div className="relative flex-1 max-w-[50%]">
                <Input
                  value={email}
                  readOnly
                  className="h-11 bg-gray-50 border-gray-300 font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* I Want to be a Seller Button - Only for Buyers */}
        {userRole === "buyer" && (
          <div className="flex justify-center pb-6">
            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-primary/10 text-gray-500 hover:bg-primary hover:text-white 
                        border-2 border-primary rounded-full px-8 py-6 text-lg font-semibold 
                        transition-all duration-300"
            >
              I Want to be a Seller
            </Button>
          </div>
        )}
      </header>

      {/* Tabs Section */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="bg-white border-b">
          <TabsList className="w-full h-auto bg-transparent p-0 rounded-none">
            <div 
              className={`grid gap-4 px-6 py-3 text-xl w-full`}
              style={{ gridTemplateColumns: `repeat(${availableTabs.length}, minmax(0, 1fr))` }}
            >
              {availableTabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="py-4 border-b-2 border-transparent 
                    data-[state=active]:border-primary data-[state=active]:text-primary"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </div>
          </TabsList>
        </div>

        {/* Tab Contents - Lazy Rendering */}
        {availableTabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="m-0">
            <React.Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
              {activeTab === tab.value && <tab.component />}
            </React.Suspense>
          </TabsContent>
        ))}
      </Tabs>

      {/* Seller Request Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-primary">
              Become a Seller
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="text-sm font-semibold text-primary mb-2 block">
                  Name
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Mohamed Ahmed"
                  required
                  className="border-gray-300"
                />
              </div>

              {/* Phone (Mop) */}
              <div>
                <label className="text-sm font-semibold text-primary mb-2 block">
                  Mop
                </label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="01123456789"
                  required
                  className="border-gray-300"
                />
              </div>
            </div>

            {/* Brand Name */}
            <div>
              <label className="text-sm font-semibold text-primary mb-2 block">
                Brand Name
              </label>
                <Input
                  name="brandName"
                  value={formData.brandName}
                  onChange={handleInputChange}
                  placeholder="Dema"
                  required
                  className="border-gray-300"
                />
              </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-2 rounded-lg"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}