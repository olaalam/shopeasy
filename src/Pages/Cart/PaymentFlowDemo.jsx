export default function PaymentFlowDemo() {
  const [currentPage, setCurrentPage] = useState('cart'); // cart | payment | success
  const [paymentDetails, setPaymentDetails] = useState(null);
  const orderTotal = 1250.50; // مثال

  const handleCheckout = () => {
    setCurrentPage('payment');
  };

  const handlePaymentSuccess = (details) => {
    setPaymentDetails(details);
    setCurrentPage('success');
  };

  const handleContinueShopping = () => {
    setCurrentPage('cart');
    setPaymentDetails(null);
  };

  // Cart Demo Page
  if (currentPage === 'cart') {
    return (
        <Card className="max-w-md w-full shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl">Your Cart</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Subtotal (3 items)</span>
                <span className="font-medium">1200.00 EGP</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">50.00 EGP</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">0.50 EGP</span>
              </div>
              <div className="border-t pt-4 flex justify-between items-center">
                <span className="text-xl font-bold">Total</span>
                <span className="text-2xl font-bold text-green-600">
                  {orderTotal.toFixed(2)} EGP
                </span>
              </div>
              <Button
                className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-6"
                onClick={handleCheckout}
              >
                Proceed to Payment
              </Button>
            </div>
          </CardContent>
        </Card>
    );
  }

  // Payment Page
  if (currentPage === 'payment') {
    return (
      <PaymentPage
        orderTotal={orderTotal}
        onBack={() => setCurrentPage('cart')}
        onPaymentSuccess={handlePaymentSuccess}
      />
    );
  }

  // Success Page
  if (currentPage === 'success') {
    return (
      <SuccessPage
        paymentDetails={paymentDetails}
        onContinue={handleContinueShopping}
      />
    );
  }
}