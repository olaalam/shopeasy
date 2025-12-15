// src/components/SuccessModal.jsx
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

// ===== Success Modal Component =====
const SuccessModal = ({ open, onClose, paymentDetails }) => {
  if (!paymentDetails) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto p-0 bg-transparent">
        <div className="relative">
          <Card className="shadow-2xl border-0">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <CheckCircle className="h-24 w-24 text-green-500 mx-auto animate-bounce" />
              </div>

              <h2 className="text-3xl font-bold text-gray-800 mb-2">Payment Successful!</h2>
              <p className="text-gray-600 mb-6">Your order has been placed successfully</p>

              <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-2 text-left">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Transaction ID:</span>
                  <span className="font-mono font-medium">{paymentDetails.transactionId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Card:</span>
                  <span className="font-medium">**** {paymentDetails.cardNumber}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-bold text-green-600">${paymentDetails.amount.toFixed(2)}</span>
                </div>
              </div>

              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                onClick={onClose}
              >
                Continue Shopping
              </Button>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SuccessModal;
