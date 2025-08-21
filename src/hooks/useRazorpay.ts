import { useState } from 'react';
import { loadRazorpayScript, createRazorpayOrder, RazorpayOptions, RazorpayResponse } from '../lib/razorpay';
import toast from 'react-hot-toast';

interface UseRazorpayProps {
  onSuccess: (response: RazorpayResponse) => void;
  onError: (error: any) => void;
}

export const useRazorpay = ({ onSuccess, onError }: UseRazorpayProps) => {
  const [loading, setLoading] = useState(false);

  const initiatePayment = async (
    amount: number,
    orderDetails: {
      name: string;
      email: string;
      contact: string;
      description: string;
    }
  ) => {
    setLoading(true);

    try {
      // Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error('Failed to load Razorpay script');
      }

      // Create order on backend
      const order = await createRazorpayOrder(amount);

      // Configure Razorpay options
      const options: RazorpayOptions = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_demo',
        amount: order.amount,
        currency: order.currency,
        name: 'ShopATGinger',
        description: orderDetails.description,
        order_id: order.id,
        handler: (response: RazorpayResponse) => {
          onSuccess(response);
        },
        prefill: {
          name: orderDetails.name,
          email: orderDetails.email,
          contact: orderDetails.contact,
        },
        theme: {
          color: '#D97706', // Updated to match yellow-600 theme
        },
        modal: {
          ondismiss: () => {
            toast.error('Payment cancelled');
            setLoading(false);
          },
        },
      };

      // Open Razorpay checkout
      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Payment initiation error:', error);
      onError(error);
      toast.error('Failed to initiate payment');
    } finally {
      setLoading(false);
    }
  };

  return {
    initiatePayment,
    loading,
  };
};