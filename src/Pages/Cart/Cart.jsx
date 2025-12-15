// src/pages/CartPage.jsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MyCartHeader from './MyCartHeader';
import ConfirmDialog from '@/components/ConfirmDeleteDialog';
import { useCart } from '@/context/CartContext';
import { toast } from 'react-toastify';
import PaymentModal from './PaymentPage';
import SuccessModal from './SuccessPage';

const CartItem = ({
  id,
  name,
  image,
  color,
  size,
  discountedPrice,
  originalPrice,
  quantity,
  onQuantityChange,
  onRemove,
}) => {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      <div className="flex items-center gap-4 py-4">
        <div className="bg-gray-200 border-2 border-dashed w-30 h-30">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>

        <div className="flex-1 space-y-1">
          <p className="text-primary font-semibold">{name}</p>
          {color && (
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Color:</span> {color}
            </p>
          )}
          {size && (
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Size:</span> {size}
            </p>
          )}
          <div className="flex items-center gap-2">
            <span className="text-gray-700 font-semibold text-sm">{discountedPrice} EGP</span>
            {originalPrice && (
              <span className="text-secondary text-sm line-through">{originalPrice} EGP</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            className="text-gray-950"
            size="icon"
            variant="outline"
            onClick={() => onQuantityChange(id, -1)}
            disabled={quantity <= 1}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-8 text-center font-medium">{quantity}</span>
          <Button
            size="icon"
            className="text-gray-950"
            variant="outline"
            onClick={() => onQuantityChange(id, 1)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <Button
          size="icon"
          variant="ghost"
          className="text-red-600 hover:text-red-700"
          onClick={() => setShowConfirm(true)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <ConfirmDialog
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => {
          onRemove(id);
          setShowConfirm(false);
          toast.success('Item removed from cart!');
        }}
        title="Remove item?"
        message={`Are you sure you want to remove "${name}" from your cart?`}
      />
    </>
  );
};

export default function CartPage() {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, totalCount, subtotal ,clearCart } = useCart();
  const [showPayment, setShowPayment] = useState(false);
const [showSuccess, setShowSuccess] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState(null);

  const shipping = 0;
  const taxes = 0;
  const total = subtotal + shipping + taxes;

  // 🔹 التوجه لصفحة الدفع
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }
setShowPayment(true);  };

const handlePaymentSuccess = (details) => {
  console.log('🎉 handlePaymentSuccess called', details);
  setPaymentDetails(details);
  setShowPayment(false);
  setShowSuccess(true);
  // ❌ لا تمسح السلة هنا!
  // clearCart(); 
};

const handleSuccessClose = () => {
  setShowSuccess(false);
  setPaymentDetails(null);
  // ✅ امسح السلة بعد ما Success Modal يقفل
  clearCart();
  // اختياري: ارجع للصفحة الرئيسية
  navigate('/');
};

  // 🔹 إذا السلة فاضية
  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        <MyCartHeader />
        <div className="max-w-7xl mx-auto px-6 py-20">
          <Card className="text-center p-12">
            <p className="text-2xl text-gray-500 mb-4">🛒 Your cart is empty</p>
            <p className="text-gray-400">Add some products to get started!</p>
            <Button 
              onClick={() => navigate('/')}
              className="mt-6 bg-primary hover:bg-primary/90"
            >
              Continue Shopping
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <MyCartHeader />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* 📦 قائمة المنتجات */}
          <div className="lg:col-span-2">
            <Card className="rounded-none px-4">
              <CardHeader className="pt-4">
                <CardTitle className="text-gray-500 font-bold text-2xl">
                  My Cart ({totalCount} items)
                </CardTitle>
              </CardHeader>
              <CardContent>
                {cartItems.map((item, index) => (
                  <div key={item.id}>
                    <CartItem
                      {...item}
                      onQuantityChange={updateQuantity}
                      onRemove={removeFromCart}
                    />
                    {index < cartItems.length - 1 && <Separator />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* 💳 القسم الجانبي */}
          <div className="space-y-6">


            {/* Order Summary */}
            <Card className="rounded-none px-4 shadow-2xl">
              <CardHeader className="py-4">
                <CardTitle className="text-gray-500 font-bold text-2xl">Order</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 rounded-none p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Subtotal ({totalCount} Items)</span>
                  <span className="font-medium">{subtotal.toFixed(2)} EGP</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Shipping</span>
                  <span className="font-medium">{shipping.toFixed(2)} EGP</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">Taxes</span>
                  <span className="font-medium">{taxes.toFixed(2)} EGP</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-secondary">Total</span>
                  <span>{total.toFixed(2)} EGP</span>
                </div>
                <Button 
                  className="w-full bg-primary hover:bg-light-green text-white text-lg py-6"
                  onClick={handleCheckout}
                >
                  Proceed to Payment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
            {/* Payment Modal */}
      <PaymentModal
        open={showPayment}
        onClose={() => setShowPayment(false)}
        orderTotal={total}
         cartItems={cartItems}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Success Modal */}
      <SuccessModal
        open={showSuccess}
        onClose={handleSuccessClose}
        paymentDetails={paymentDetails}
      />
    </div>
  );
}