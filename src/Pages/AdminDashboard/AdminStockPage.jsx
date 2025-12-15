import StockManagement from "./StockPage";

// Admin Stock Page
export function AdminStockPage() {
  const endpoint = userId ? `/api/products/seller/${userId}` : "/api/products";
<StockManagement apiEndpoint={endpoint} />
  return (
    <StockManagement 
      apiEndpoint="/api/products"
      pageTitle="All Products - Admin"
      dataKey="products"
      showAddButton={false}
    />
  );
}