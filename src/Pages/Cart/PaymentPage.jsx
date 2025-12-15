
import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Lock } from 'lucide-react';
import { usePost } from '@/Hooks/usePost';

const PaymentModal = ({ open, onClose, orderTotal, cartItems, onPaymentSuccess }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState({});
  const [isCanceled, setIsCanceled] = useState(false);
  
  // ✅ استخدام useRef لحفظ الـ timer
  const timerRef = useRef(null);

  const { postData } = usePost();

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\s/g, '');
    return (cleaned.match(/.{1,4}/g)?.join(' ') || cleaned).slice(0, 19);
  };

  const formatExpiryDate = (value) => {
    const cleaned = value.replace(/\D/g, '');
    return cleaned.length >= 2 ? cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4) : cleaned;
  };

  const validateForm = () => {
    const newErrors = {};
    if (!cardName.trim()) newErrors.cardName = 'Card holder name is required';
    if (cardNumber.replace(/\s/g, '').length !== 16) newErrors.cardNumber = 'Card number must be 16 digits';
    if (expiryDate.length !== 5) newErrors.expiryDate = 'Invalid expiry date (MM/YY)';
    if (cvv.length !== 3) newErrors.cvv = 'CVV must be 3 digits';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ===========================
  // 🔥 Cancel Payment
  // ===========================
  const handleCancel = async () => {
    console.log('🛑 Canceling payment...');
    
    // ✅ إلغاء المؤقت
    if (timerRef.current) {
      clearTimeout(timerRef.current.timeout);
      timerRef.current.canceledRef.current = true; // تحديد إنه تم الإلغاء
    }
    
    const payload = {
      total_amount: orderTotal,
      btnVal: 'canceled',
      items: cartItems.map(item => ({
        productid: item.id,
        quantity: item.quantity,
        subtotal: item.price * item.quantity
      }))
    };
    
    await postData("/api/orders", payload);
    setIsProcessing(false);
    setIsCanceled(true);
    onClose();
  };

  // ===========================
  // 🔥 Normal Payment
  // ===========================
  const handlePayment = () => {
    if (!validateForm()) return;

    setIsProcessing(true);
    
    // ✅ استخدام ref للـ canceled بدل state عشان الـ closure
    const canceledRef = { current: false };

    // ⚡ بدء المؤقت - تخزينه في ref
    timerRef.current = {
      timeout: setTimeout(async () => {
        // لو المستخدم ما ضغطش Cancel
        if (!canceledRef.current) {
          const payload = {
            total_amount: orderTotal,
            btnVal: 'completed',
            items: cartItems.map(item => ({
              productid: item.id,
              quantity: item.quantity,
              subtotal: item.price * item.quantity
            }))
          };

          console.log('✅ Sending completed payment...', payload);
          await postData("/api/orders", payload);

          setIsProcessing(false);
          
          // ✅ إغلاق Payment Modal أولاً
          console.log('✅ Closing payment modal...');
          onClose();
          
          // ✅ انتظار 300ms ثم فتح Success Modal
          setTimeout(() => {
            console.log('✅ Opening success modal...');
            onPaymentSuccess({
              cardNumber: cardNumber.slice(-4),
              transactionId: `TXN${Date.now()}`,
              amount: orderTotal
            });
          }, 300);
        } else {
          console.log('❌ Payment was canceled');
        }
      }, 2000),
      canceledRef: canceledRef
    };
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto p-0 bg-transparent">
        <div className="relative">
          <Card className="shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-primary to-light-green text-white">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Lock className="h-6 w-6" /> Secure Payment
              </CardTitle>
              <p className="text-green-50 text-sm mt-2">This is a test payment - no real charges will be made</p>
            </CardHeader>

            <CardContent className="p-6">
              {/* Total */}
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Amount</span>
                  <span className="text-2xl font-bold text-primary">{orderTotal.toFixed(2)} EGP</span>
                </div>
              </div>

              {/* Inputs */}
              <div className="space-y-6">
                <div>
                  <Label>Card Number</Label>
                  <Input
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    maxLength={19}
                    className={errors.cardNumber ? 'border-red-500' : ''}
                  />
                  {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                </div>

                <div>
                  <Label>Card Holder Name</Label>
                  <Input
                    placeholder="JOHN DOE"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    className={errors.cardName ? 'border-red-500' : ''}
                  />
                  {errors.cardName && <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Expiry Date</Label>
                    <Input
                      placeholder="MM/YY"
                      value={expiryDate}
                      maxLength={5}
                      onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                      className={errors.expiryDate ? 'border-red-500' : ''}
                    />
                    {errors.expiryDate && <p className="text-red-500 text-xs mt-1">{errors.expiryDate}</p>}
                  </div>

                  <div>
                    <Label>CVV</Label>
                    <Input
                      placeholder="123"
                      type="password"
                      value={cvv}
                      maxLength={3}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                      className={errors.cvv ? 'border-red-500' : ''}
                    />
                    {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                  </div>
                </div>

                {/* Pay + Cancel */}
                <div className="flex flex-col gap-3">
                  <Button
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="w-full bg-primary hover:bg-light-green text-white text-lg py-6"
                  >
                    {isProcessing ? 'Processing Payment...' : `Pay ${orderTotal.toFixed(2)} EGP`}
                  </Button>

                  {isProcessing && (
                    <Button
                      onClick={handleCancel}
                      variant="destructive"
                      className="w-full text-lg py-6"
                    >
                      Cancel Payment
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;