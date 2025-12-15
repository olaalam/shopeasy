import React from 'react';
import Loader from '@/components/Loader';
import { useGet } from '@/Hooks/useGet';

function SellerOrder() {
  const { data, loading } = useGet('/api/orders/seller/orders', { auth: true });
  const orders = Array.isArray(data) ? data : [];

  if (loading) {
    return <Loader />;
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-8">My Orders</h1>
        <div className="text-center py-12 text-gray-500">No orders found.</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-8">My Orders</h1>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Product
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Order Number
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Quantity
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Subtotal
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Total Amount
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Shipping Fee
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                  Order Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map((order, index) => (
                <tr key={`${order.orderid}-${order.productid}-${index}`} className="hover:bg-gray-50 transition-colors">
                  {/* Product Image & Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={order.product_img?.[0] || 'https://via.placeholder.com/50'}
                        alt={order.product_name}
                        className="w-12 h-12 object-cover rounded border"
                      />
                      <span className="text-sm font-medium text-gray-900">
                        {order.product_name}
                      </span>
                    </div>
                  </td>

                  {/* Order Number */}
                  <td className="px-6 py-4">
                    <span className="text-blue-600 font-medium">
                      #{order.orderid}
                    </span>
                  </td>

                  {/* Quantity */}
                  <td className="px-6 py-4">
                    <span className="text-gray-700">
                      {order.quantity}
                    </span>
                  </td>

                  {/* Subtotal */}
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900">
                      ${order.subtotal}
                    </span>
                  </td>

                  {/* Total Amount */}
                  <td className="px-6 py-4">
                    <span className="font-semibold text-gray-900">
                      ${order.total_amount}
                    </span>
                  </td>

                  {/* Shipping Fee */}
                  <td className="px-6 py-4">
                    <span className="text-gray-700">
                      ${order.shipping_fee}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
                        order.order_status === 'delivered'
                          ? 'border-green-300 bg-green-50 text-green-700'
                          : order.order_status === 'returned'
                          ? 'border-purple-300 bg-purple-50 text-purple-700'
                          : order.order_status === 'pending'
                          ? 'border-yellow-300 bg-yellow-50 text-yellow-700'
                          : order.order_status === 'shipped'
                          ? 'border-blue-300 bg-blue-50 text-blue-700'
                          : 'border-red-300 bg-red-50 text-red-700'
                      }`}
                    >
                      {order.order_status === 'delivered'
                        ? 'Delivered'
                        : order.order_status === 'returned'
                        ? 'Returned'
                        : order.order_status === 'pending'
                        ? 'Pending'
                        : order.order_status === 'shipped'
                        ? 'Shipped'
                        : 'Canceled'}
                    </span>
                  </td>

                  {/* Order Date */}
                  <td className="px-6 py-4">
                    <span className="text-gray-700 text-sm">
                      {new Date(order.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SellerOrder;