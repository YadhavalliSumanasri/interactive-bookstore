import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCartItems,
  selectCartSummary,
  clearCart,
} from '../store/slices/cartSlice';
import { placeOrder } from '../store/slices/orderSlice';
import { selectAuthUser } from '../store/slices/authSlice';
import { addToast } from '../store/slices/uiSlice';
import ShippingStep from '../components/checkout/ShippingStep';
import PaymentStep from '../components/checkout/PaymentStep';
import ReviewStep from '../components/checkout/ReviewStep';
import OrderSummaryCard from '../components/checkout/OrderSummaryCard';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { generateOrderId } from '../utils/formatters';
import './Checkout.css';

export default function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItems);
  const summary = useSelector(selectCartSummary);
  const authUser = useSelector(selectAuthUser);

  const [currentStep, setCurrentStep] = useState(1); // 1 = Shipping, 2 = Payment, 3 = Review
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Form state initialized clean without hardcoded fake names/addresses
  const [shippingData, setShippingData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
  });

  const [paymentData, setPaymentData] = useState({
    paymentMethod: 'cod',
  });

  // Check if user has entered unsaved input
  const hasUnsavedInput =
    Boolean(
      shippingData.fullName.trim() ||
      shippingData.email.trim() ||
      shippingData.phone.trim() ||
      shippingData.address.trim() ||
      shippingData.city.trim() ||
      shippingData.state.trim() ||
      shippingData.zipCode.trim()
    ) || currentStep > 1;

  // Cancel checkout flow
  const handleCancelAndReturnToCart = () => {
    if (hasUnsavedInput) {
      const confirmLeave = window.confirm(
        'You have unsaved information in your checkout details. Are you sure you want to cancel and return to your bag? (Your cart items will be preserved).'
      );
      if (!confirmLeave) return;
    }
    navigate('/cart');
  };

  // Redirect to /cart if cart is empty
  useEffect(() => {
    if (!isPlacingOrder && cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, isPlacingOrder, navigate]);

  const handleShippingSubmit = (data) => {
    setShippingData(data);
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentSubmit = (data) => {
    setPaymentData(data);
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);

    // Simulate API delay for placing order
    setTimeout(() => {
      const orderId = generateOrderId();
      const orderPayload = {
        id: orderId,
        items: [...cartItems],
        totals: { ...summary },
        summary: { ...summary },
        shippingAddress: { ...shippingData },
        shipping: { ...shippingData },
        payment: {
          method: 'cod',
        },
        userId: authUser ? authUser.id : 'usr-1',
      };

      dispatch(placeOrder(orderPayload));
      dispatch(clearCart());
      dispatch(
        addToast({
          message: `Order #${orderId} confirmed successfully!`,
          type: 'success',
        })
      );

      navigate('/order-success');
    }, 1000);
  };

  const steps = [
    { number: 1, title: 'Shipping' },
    { number: 2, title: 'Payment' },
    { number: 3, title: 'Review' },
  ];

  if (cartItems.length === 0 && !isPlacingOrder) {
    return null;
  }

  return (
    <div className="checkout-page container animate-fade-in">
      <Breadcrumbs
        items={[
          { label: 'Bag', to: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <div className="checkout-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: 'var(--space-6)' }}>
        <h1 className="checkout-page-title" style={{ margin: 0 }}>Secure Checkout</h1>

        {/* Cancel and return to cart button */}
        <button
          type="button"
          onClick={handleCancelAndReturnToCart}
          className="cancel-checkout-btn"
          style={{
            background: 'none',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-secondary)',
            padding: '8px 16px',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-xs)',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}
          aria-label="Cancel checkout and return to cart"
        >
          ← Cancel and return to cart
        </button>
      </div>

      {/* Multi-Step Flow Indicator */}
      <div className="checkout-progress-stepper" role="progressbar" aria-valuenow={currentStep} aria-valuemin="1" aria-valuemax="3">
        {steps.map((s, idx) => {
          const isCompleted = currentStep > s.number;
          const isCurrent = currentStep === s.number;
          return (
            <React.Fragment key={s.number}>
              <div
                className={`step-bubble-item ${isCompleted ? 'completed' : ''} ${
                  isCurrent ? 'active' : ''
                }`}
                onClick={() => isCompleted && setCurrentStep(s.number)}
              >
                <div className="step-circle">
                  {isCompleted ? '✓' : s.number}
                </div>
                <span className="step-label">{s.title}</span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`step-connector ${currentStep > s.number ? 'completed' : ''}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Main Checkout Grid */}
      <div className="checkout-layout-grid">
        <main className="checkout-main-content">
          {currentStep === 1 && (
            <ShippingStep data={shippingData} onNext={handleShippingSubmit} />
          )}

          {currentStep === 2 && (
            <PaymentStep
              data={paymentData}
              onNext={handlePaymentSubmit}
              onBack={() => setCurrentStep(1)}
            />
          )}

          {currentStep === 3 && (
            <ReviewStep
              shippingData={shippingData}
              paymentData={paymentData}
              isPlacingOrder={isPlacingOrder}
              onPlaceOrder={handlePlaceOrder}
              onBack={() => setCurrentStep(2)}
            />
          )}
        </main>

        <aside className="checkout-sidebar-summary">
          <OrderSummaryCard showPromoInput={currentStep !== 3} />
        </aside>
      </div>
    </div>
  );
}
