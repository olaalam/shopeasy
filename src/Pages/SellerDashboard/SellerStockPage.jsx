import StockManagement from "../AdminDashboard/StockPage";

// Seller Stock Page
export default function SellerStockPage() {
  return (
    <StockManagement 
      apiEndpoint="/api/products/sellerProducts"
      pageTitle="My Products"
      dataKey="sellerProducts"
      showAddButton={true}
    />
  );
}