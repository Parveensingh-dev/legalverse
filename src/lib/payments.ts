// Razorpay Payment Integration
// Make sure to add Razorpay script in index.html

declare global {
  interface Window {
    Razorpay: any;
  }
}

export interface PaymentOptions {
  amount: number; // Amount in paise (e.g., 10000 = ₹100)
  currency?: string;
  orderId?: string;
  description?: string;
  name?: string;
  email?: string;
  phone?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  onSuccess: (paymentId: string, orderId: string) => void;
  onFailure: (error: any) => void;
}

export async function initializeRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function createRazorpayOrder(
  amount: number,
  currency: string = 'INR'
): Promise<{ orderId: string; error: any }> {
  // In production, this should call your backend API to create an order
  // For now, we'll use a mock order ID
  // You need to implement a backend endpoint that calls Razorpay API
  
  try {
    // TODO: Replace with actual API call to your backend
    // const response = await fetch('/api/create-order', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ amount, currency }),
    // });
    // const data = await response.json();
    // return { orderId: data.orderId, error: null };

    // Mock implementation - replace with actual backend call
    const mockOrderId = `order_${Date.now()}`;
    return { orderId: mockOrderId, error: null };
  } catch (error: any) {
    return { orderId: '', error };
  }
}

export async function processPayment(options: PaymentOptions): Promise<void> {
  const razorpayLoaded = await initializeRazorpay();

  if (!razorpayLoaded) {
    options.onFailure(new Error('Failed to load Razorpay SDK'));
    return;
  }

  // Get Razorpay key from environment
  const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;

  if (!razorpayKey) {
    options.onFailure(new Error('Razorpay key not configured'));
    return;
  }

  // Create order (in production, this should be done on backend)
  const { orderId, error: orderError } = await createRazorpayOrder(
    options.amount,
    options.currency || 'INR'
  );

  if (orderError || !orderId) {
    options.onFailure(orderError || new Error('Failed to create order'));
    return;
  }

  const razorpayOptions = {
    key: razorpayKey,
    amount: options.amount,
    currency: options.currency || 'INR',
    name: options.name || 'Legal Services',
    description: options.description || 'Service Payment',
    order_id: orderId,
    prefill: {
      name: options.prefill?.name || options.name,
      email: options.prefill?.email || options.email,
      contact: options.prefill?.contact || options.phone,
    },
    theme: {
      color: '#2563eb',
    },
    handler: function (response: any) {
      // Verify payment signature on backend
      options.onSuccess(response.razorpay_payment_id, response.razorpay_order_id);
    },
    modal: {
      ondismiss: function () {
        options.onFailure(new Error('Payment cancelled by user'));
      },
    },
  };

  const razorpay = new window.Razorpay(razorpayOptions);
  razorpay.open();
}

// Verify payment signature (should be done on backend)
export async function verifyPayment(
  paymentId: string,
  orderId: string,
  signature: string
): Promise<{ verified: boolean; error: any }> {
  // This should call your backend API to verify the payment
  // Backend should use Razorpay secret key to verify signature
  
  try {
    // TODO: Replace with actual API call
    // const response = await fetch('/api/verify-payment', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ paymentId, orderId, signature }),
    // });
    // const data = await response.json();
    // return { verified: data.verified, error: null };

    // Mock implementation
    return { verified: true, error: null };
  } catch (error: any) {
    return { verified: false, error };
  }
}









