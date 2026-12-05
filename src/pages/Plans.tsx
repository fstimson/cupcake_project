import React, { useState, useEffect } from 'react';
import { CreditCard, ArrowLeft, CheckCircle } from 'lucide-react';

interface ModularOption {
  id: string;
  name: string;
  price: number;
}

interface SubscriptionOption {
  id: string;
  name: string;
  price: number;
  period: string;
  freeHours: string;
}

declare global {
  interface Window {
    Square: any;
  }
}

const Plans: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [selectedSubscription, setSelectedSubscription] = useState<string | null>(null);
  const [selectedModulars, setSelectedModulars] = useState<string[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [squarePaymentForm, setSquarePaymentForm] = useState<any>(null);
  const [orderDetails, setOrderDetails] = useState<any>(null);
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: ''
  });

  const subscriptionOptions: SubscriptionOption[] = [
    { id: 'annual', name: 'Annual', price: 10800, period: 'year', freeHours: '200 maintenance hours' },
    { id: 'quarter', name: 'Quarter', price: 3600, period: 'quarter', freeHours: '10 maintenance hours' },
    { id: 'monthly', name: 'Monthly', price: 1500, period: 'month', freeHours: '2 maintenance hours' },
    { id: 'weekly', name: 'Week', price: 450, period: 'week', freeHours: '1/2 maintenance hour' }
  ];

  const modularOptions: ModularOption[] = [
    { id: 'collection', name: 'Collection Data', price: 120 },
    { id: 'invoice', name: 'Invoice', price: 80 },
    { id: 'shipping', name: 'Shipping', price: 80 },
    { id: 'scorecard', name: 'Scorecard', price: 50 },
    { id: 'customer', name: 'Customer', price: 45 },
    { id: 'opportunities', name: 'Opportunities', price: 45 },
    { id: 'analysis', name: 'Analysis', price: 60 },
    { id: 'state', name: 'State', price: 20 }
  ];

  // Initialize Square Payment Form
  useEffect(() => {
    if (showCheckout && paymentMethod === 'card' && window.Square && !squarePaymentForm) {
      const applicationId = 'sq0idp-mL-qsE7kcMeOhHAo9K83Qw'; // Production App ID
      
      // Clear any existing payment form
      if (squarePaymentForm) {
        squarePaymentForm.destroy();
      }

      setTimeout(() => {
        const paymentForm = new window.Square.PaymentForm({
          applicationId: applicationId,
          inputClass: 'sq-input',
          autoBuild: false,
          inputStyles: [{
            fontSize: '14px',
            lineHeight: '20px',
            padding: '12px 16px',
            placeholderColor: '#9ca3af',
            backgroundColor: 'white',
            borderColor: '#d1d5db',
            borderRadius: '0px',
            borderWidth: '1px'
          }],
          cardNumber: {
            elementId: 'sq-card-number',
            placeholder: '•••• •••• •••• ••••'
          },
          cvv: {
            elementId: 'sq-cvv',
            placeholder: 'CVV'
          },
          expirationDate: {
            elementId: 'sq-expiration-date',
            placeholder: 'MM/YY'
          },
          postalCode: {
            elementId: 'sq-postal-code',
            placeholder: 'ZIP Code'
          },
          callbacks: {
            cardNonceResponseReceived: function(errors: any, nonce: string) {
              if (errors) {
                console.error('Square payment errors:', errors);
                setIsProcessing(false);
                alert('Payment failed. Please check your card details and try again.');
                return;
              }
              
              // Process payment with nonce
              processSquarePayment(nonce);
            },
            unsupportedBrowserDetected: function() {
              console.warn('Unsupported browser detected');
            },
            inputEventReceived: function(inputEvent: any) {
              // Handle input events if needed
              console.log('Input event:', inputEvent);
            }
          }
        });

        try {
          paymentForm.build();
          setSquarePaymentForm(paymentForm);
        } catch (error) {
          console.error('Error building Square payment form:', error);
        }
      }, 100);
    }

    return () => {
      if (squarePaymentForm) {
        try {
          squarePaymentForm.destroy();
        } catch (error) {
          console.error('Error destroying payment form:', error);
        }
        setSquarePaymentForm(null);
      }
    };
  }, [showCheckout, paymentMethod]);

  const processSquarePayment = async (nonce: string) => {
    try {
      const amount = getSelectedPlanPrice() * 100; // Convert to cents
      const orderInfo = {
        nonce,
        amount,
        amountDisplay: getSelectedPlanPrice(),
        planName: getSelectedPlanName(),
        period: getSelectedPlanPeriod(),
        customer: checkoutData,
        orderId: `ORDER-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString()
      };
      
      console.log('Processing payment:', orderInfo);
      
      // Simulate API call delay
      setTimeout(() => {
        setIsProcessing(false);
        setOrderDetails(orderInfo);
        
        // Send confirmation email (simulated)
        sendConfirmationEmail(orderInfo);
        
        // Show confirmation page
        setShowCheckout(false);
        setShowConfirmation(true);
      }, 2000);
      
    } catch (error) {
      console.error('Payment processing error:', error);
      setIsProcessing(false);
      alert('Payment failed. Please try again.');
    }
  };

  const sendConfirmationEmail = async (orderInfo: any) => {
    // Simulate sending confirmation email
    console.log('Sending confirmation email to:', orderInfo.customer.email);
    console.log('Order details:', orderInfo);
    
    // In a real application, you would send this to your backend
    // which would then send an actual email via a service like SendGrid, Mailgun, etc.
  };

  const resetForm = () => {
    setSelectedPlan(null);
    setSelectedSubscription(null);
    setSelectedModulars([]);
    setShowConfirmation(false);
    setOrderDetails(null);
    setCheckoutData({
      name: '',
      email: '',
      company: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: ''
    });
  };

  const calculateModularTotal = () => {
    return selectedModulars.reduce((total, modularId) => {
      const modular = modularOptions.find(m => m.id === modularId);
      return total + (modular?.price || 0);
    }, 0);
  };

  const handleModularChange = (modularId: string) => {
    setSelectedModulars(prev => 
      prev.includes(modularId) 
        ? prev.filter(id => id !== modularId)
        : [...prev, modularId]
    );
  };

  const handleSubscriptionChange = (subscriptionId: string) => {
    // For subscription, only allow one selection (like radio button behavior)
    setSelectedSubscription(prev => prev === subscriptionId ? null : subscriptionId);
  };

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
    if (planId !== 'modular') {
      setSelectedModulars([]);
    }
    if (planId !== 'subscription') {
      setSelectedSubscription(null);
    }
  };

  const validatePlanSelection = () => {
    if (!selectedPlan) {
      alert('Please select a plan first');
      return false;
    }
    
    if (selectedPlan === 'modular' && selectedModulars.length === 0) {
      alert('Please select at least one module for the Modular Plan');
      return false;
    }
    
    if (selectedPlan === 'subscription' && !selectedSubscription) {
      alert('Please select a subscription option for the Subscription Plan');
      return false;
    }
    
    return true;
  };

  const handleProceedToCheckout = () => {
    if (validatePlanSelection()) {
      setShowCheckout(true);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCheckoutData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitPayment = async () => {
    
    // Validate required fields
    if (!checkoutData.name || !checkoutData.email || !checkoutData.company || 
        !checkoutData.address || !checkoutData.city || !checkoutData.state || !checkoutData.zipCode) {
      alert('Please fill in all required fields');
      return;
    }
    
    setIsProcessing(true);
    
    if (paymentMethod === 'card' && squarePaymentForm) {
      // Request card nonce from Square
      try {
        squarePaymentForm.requestCardNonce();
      } catch (error) {
        console.error('Error requesting card nonce:', error);
        setIsProcessing(false);
        alert('Payment form error. Please refresh the page and try again.');
      }
    } else {
      // Handle ACH payment
      const orderInfo = {
        amount: getSelectedPlanPrice(),
        planName: getSelectedPlanName(),
        period: getSelectedPlanPeriod(),
        customer: checkoutData,
        orderId: `ACH-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString(),
        paymentMethod: 'ACH'
      };

      setTimeout(() => {
        setIsProcessing(false);
        setOrderDetails(orderInfo);
        sendConfirmationEmail(orderInfo);
        setShowCheckout(false);
        setShowConfirmation(true);
      }, 2000);
    }
  };

  const getSelectedPlanPrice = () => {
    if (!selectedPlan) return 0;
    
    if (selectedPlan === 'modular') {
      return calculateModularTotal();
    }
    
    if (selectedPlan === 'subscription' && selectedSubscription) {
      const subscription = subscriptionOptions.find(s => s.id === selectedSubscription);
      return subscription?.price || 0;
    }
    
    if (selectedPlan === 'flexible') return 8000;
    if (selectedPlan === 'complete') return 16000;
    
    return 0;
  };

  const getSelectedPlanName = () => {
    if (selectedPlan === 'subscription' && selectedSubscription) {
      const subscription = subscriptionOptions.find(s => s.id === selectedSubscription);
      return `Subscription - ${subscription?.name}`;
    }
    if (selectedPlan === 'flexible') return 'Flexible Plan';
    if (selectedPlan === 'modular') return 'Modular Plan';
    if (selectedPlan === 'complete') return 'Complete Solution';
    return '';
  };

  const getSelectedPlanPeriod = () => {
    if (selectedPlan === 'modular') return '/week';
    if (selectedPlan === 'subscription' && selectedSubscription) {
      const subscription = subscriptionOptions.find(s => s.id === selectedSubscription);
      return `/${subscription?.period}`;
    }
    return '';
  };

  // Confirmation/Thank You Page
  if (showConfirmation && orderDetails) {
    return (
      <div className="bg-white min-h-screen">
        <div className="py-20 px-8 lg:px-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle size={40} className="text-green-600" />
            </div>
            
            <h2 className="text-gray-800 text-3xl tracking-[4px] mb-6">THANK YOU!</h2>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
              Your order has been successfully processed. We're excited to help transform your business with intelligent analytics.
            </p>

            {/* Order Summary */}
            <div className="bg-gray-50 p-8 border border-gray-200 mb-8 text-left max-w-2xl mx-auto">
              <h3 className="text-gray-800 text-lg tracking-[2px] mb-6 text-center">ORDER SUMMARY</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order ID:</span>
                  <span className="text-gray-800 font-medium">{orderDetails.orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Plan:</span>
                  <span className="text-gray-800">{orderDetails.planName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="text-gray-800 font-medium">
                    ${orderDetails.amountDisplay?.toLocaleString() || orderDetails.amount?.toLocaleString()}{orderDetails.period}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="text-gray-800">{orderDetails.paymentMethod || 'Credit Card'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Customer:</span>
                  <span className="text-gray-800">{orderDetails.customer.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="text-gray-800">{orderDetails.customer.email}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.print()}
                className="px-8 py-3 border border-gray-300 text-gray-700 text-sm tracking-[2px] uppercase hover:bg-gray-50 transition-colors duration-300"
              >
                Print Receipt
              </button>
              <button
                onClick={resetForm}
                className="px-8 py-3 bg-gray-600 text-white text-sm tracking-[2px] uppercase hover:bg-gray-700 transition-colors duration-300"
              >
                Back to Plans
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showCheckout) {
    return (
      <div className="bg-white min-h-screen">
        <div className="py-12 px-8 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-gray-50 p-6 border border-gray-200">
                  <h3 className="text-gray-800 text-lg tracking-[2px] mb-6">ORDER SUMMARY</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center py-3 border-b border-gray-200">
                      <span className="text-gray-600 text-sm">{getSelectedPlanName()}</span>
                      <span className="text-gray-800">
                        ${getSelectedPlanPrice().toLocaleString()}{getSelectedPlanPeriod()}
                      </span>
                    </div>
                    
                    {selectedPlan === 'modular' && selectedModulars.length > 0 && (
                      <div className="space-y-2">
                        {selectedModulars.map(modularId => {
                          const modular = modularOptions.find(m => m.id === modularId);
                          return (
                            <div key={modularId} className="flex justify-between text-xs text-gray-500">
                              <span>• {modular?.name}</span>
                              <span>${modular?.price}/week</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  
                  <div className="border-t border-gray-300 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-800 tracking-[2px] uppercase">Total</span>
                      <span className="text-gray-800 text-xl">
                        ${getSelectedPlanPrice().toLocaleString()}{getSelectedPlanPeriod()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Checkout Form */}
              <div className="lg:col-span-2">
                <div className="space-y-8">
                  
                  {/* Contact Information */}
                  <div>
                    <h3 className="text-gray-800 text-lg tracking-[2px] mb-6">CONTACT INFORMATION</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={checkoutData.name}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 focus:border-gray-600 focus:outline-none text-sm"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={checkoutData.email}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 focus:border-gray-600 focus:outline-none text-sm"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={checkoutData.company}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 focus:border-gray-600 focus:outline-none text-sm"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={checkoutData.phone}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 focus:border-gray-600 focus:outline-none text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Billing Address */}
                  <div>
                    <h3 className="text-gray-800 text-lg tracking-[2px] mb-6">BILLING ADDRESS</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-sm text-gray-700 mb-2">
                          Street Address *
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={checkoutData.address}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 focus:border-gray-600 focus:outline-none text-sm"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={checkoutData.city}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 focus:border-gray-600 focus:outline-none text-sm"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          State *
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={checkoutData.state}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 focus:border-gray-600 focus:outline-none text-sm"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-gray-700 mb-2">
                          ZIP Code *
                        </label>
                        <input
                          type="text"
                          name="zipCode"
                          value={checkoutData.zipCode}
                          onChange={handleInputChange}
                          className="w-full p-3 border border-gray-300 focus:border-gray-600 focus:outline-none text-sm"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h3 className="text-gray-800 text-lg tracking-[2px] mb-6">PAYMENT METHOD</h3>
                    
                    <div className="flex space-x-6 mb-6">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          value="card"
                          checked={paymentMethod === 'card'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="mr-3"
                        />
                        <span className="text-sm text-gray-700">Credit Card</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          value="ach"
                          checked={paymentMethod === 'ach'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="mr-3"
                        />
                        <span className="text-sm text-gray-700">ACH Transfer</span>
                      </label>
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm text-gray-700 mb-2">
                            Card Number *
                          </label>
                          <div id="sq-card-number" className="w-full border border-gray-300 focus-within:border-gray-600 min-h-[48px] bg-white"></div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm text-gray-700 mb-2">
                              Expiry Date *
                            </label>
                            <div id="sq-expiration-date" className="w-full border border-gray-300 focus-within:border-gray-600 min-h-[48px] bg-white"></div>
                          </div>
                          <div>
                            <label className="block text-sm text-gray-700 mb-2">
                              CVV *
                            </label>
                            <div id="sq-cvv" className="w-full border border-gray-300 focus-within:border-gray-600 min-h-[48px] bg-white"></div>
                          </div>
                          <div>
                            <label className="block text-sm text-gray-700 mb-2">
                              ZIP Code *
                            </label>
                            <div id="sq-postal-code" className="w-full border border-gray-300 focus-within:border-gray-600 min-h-[48px] bg-white"></div>
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'ach' && (
                      <div className="bg-gray-50 p-4 border border-gray-200">
                        <p className="text-sm text-gray-600">
                          ACH transfer details will be provided after order confirmation. Processing typically takes 3-5 business days.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-6">
                    <button
                      type="button"
                      onClick={() => setShowCheckout(false)}
                      className="flex items-center px-6 py-3 border border-gray-300 text-gray-700 text-sm tracking-[2px] uppercase hover:bg-gray-50 transition-colors duration-300"
                    >
                      <ArrowLeft size={16} className="mr-2" />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmitPayment}
                      disabled={isProcessing}
                      className={`flex-1 flex items-center justify-center px-6 py-3 text-sm tracking-[2px] uppercase transition-colors duration-300 ${
                        isProcessing
                          ? 'bg-gray-400 text-white cursor-not-allowed'
                          : 'bg-gray-600 text-white hover:bg-gray-700'
                      }`}
                    >
                      <CreditCard size={16} className="mr-2" />
                      {isProcessing ? 'Processing...' : `Pay ${getSelectedPlanPrice().toLocaleString()}`}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white relative">
      {/* Fixed Planning PDF Icon - Bottom Right */}
      <a
        href="/Planning.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 bg-transparent hover:scale-110 transition-transform duration-300 z-50"
        title="Planning PDF"
      >
        <img
          src="/pdf.png"
          alt="Planning PDF"
          className="w-12 h-12"
        />
      </a>

      {/* Content starts with proper spacing for fixed header */}
      <div>
        {/* Side by Side Layout */}
        <div className="py-8 px-8 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
              
              {/* Subscription */}
              <div className={`bg-white border-2 shadow-lg transition-all duration-300 flex flex-col ${
                selectedPlan === 'subscription' ? 'border-gray-600 shadow-xl' : 'border-gray-200'
              }`}>
                <div className="w-full h-16 bg-gray-600 flex items-center justify-center">
                  <h3 className="text-white text-lg tracking-[3px] uppercase">Subscription</h3>
                </div>
                
                <div className="p-6 flex flex-col h-full">
                  <div className="text-center mb-4">
                    <div className="text-lg text-gray-700">Multiple Options</div>
                  </div>

                  <div className="space-y-4 mb-4 flex-grow">
                    {subscriptionOptions.map((subscription) => (
                      <label key={subscription.id} className="flex items-start space-x-3 cursor-pointer text-sm border-b border-gray-100 pb-3">
                        <input
                          type="checkbox"
                          checked={selectedSubscription === subscription.id}
                          onChange={() => {
                            handleSubscriptionChange(subscription.id);
                            setSelectedPlan('subscription');
                          }}
                          className="w-4 h-4 mt-1"
                        />
                        <div className="flex-1">
                          <div className="text-gray-800">{subscription.name}: ${subscription.price.toLocaleString()}</div>
                          <div className="text-gray-500 text-xs">({subscription.freeHours} free)</div>
                        </div>
                      </label>
                    ))}
                  </div>

                  <button
                    onClick={() => handlePlanSelect('subscription')}
                    className={`w-full py-3 px-6 text-sm tracking-[2px] uppercase transition-colors duration-300 ${
                      selectedPlan === 'subscription'
                        ? 'bg-gray-600 text-white'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {selectedPlan === 'subscription' ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>

              {/* Flexible */}
              <div className={`bg-white border-2 shadow-lg transition-all duration-300 flex flex-col ${
                selectedPlan === 'flexible' ? 'border-gray-600 shadow-xl' : 'border-gray-200'
              }`}>
                <div className="w-full h-16 bg-gray-600 flex items-center justify-center">
                  <h3 className="text-white text-lg tracking-[3px] uppercase">Flexible</h3>
                </div>
                
                <div className="p-6 flex flex-col h-full">
                  <div className="text-center mb-4">
                    <div className="text-lg text-gray-700">Initial Setup: $8,000</div>
                  </div>

                  <div className="space-y-3 text-sm text-gray-700 mb-4 flex-grow">
                    <div>Hourly Rate: $100</div>
                    <div>No monthly commitment</div>
                    <div>Most flexible option</div>
                  </div>

                  <button
                    onClick={() => handlePlanSelect('flexible')}
                    className={`w-full py-3 px-6 text-sm tracking-[2px] uppercase transition-colors duration-300 ${
                      selectedPlan === 'flexible'
                        ? 'bg-gray-600 text-white'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {selectedPlan === 'flexible' ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>

              {/* Modular */}
              <div className={`bg-white border-2 shadow-lg transition-all duration-300 flex flex-col ${
                selectedPlan === 'modular' ? 'border-gray-600 shadow-xl' : 'border-gray-200'
              }`}>
                <div className="w-full h-16 bg-gray-600 flex items-center justify-center">
                  <h3 className="text-white text-lg tracking-[3px] uppercase">Modular</h3>
                </div>
                
                <div className="p-6 flex flex-col h-full">
                  <div className="text-center mb-4">
                    <div className="text-lg text-gray-700">
                      Total: ${calculateModularTotal()}/week
                    </div>
                  </div>

                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto flex-grow">
                    {modularOptions.map((modular) => (
                      <label key={modular.id} className="flex items-center space-x-3 cursor-pointer text-sm">
                        <input
                          type="checkbox"
                          checked={selectedModulars.includes(modular.id)}
                          onChange={() => {
                            handleModularChange(modular.id);
                            if (!selectedModulars.includes(modular.id)) {
                              setSelectedPlan('modular');
                            }
                          }}
                          className="w-4 h-4"
                        />
                        <span className="flex-1 text-gray-800">{modular.name}: ${modular.price}/week</span>
                      </label>
                    ))}
                  </div>

                  <button
                    onClick={() => handlePlanSelect('modular')}
                    className={`w-full py-3 px-6 text-sm tracking-[2px] uppercase transition-colors duration-300 ${
                      selectedPlan === 'modular'
                        ? 'bg-gray-600 text-white'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {selectedPlan === 'modular' ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>

              {/* Complete */}
              <div className={`bg-white border-2 shadow-lg transition-all duration-300 flex flex-col ${
                selectedPlan === 'complete' ? 'border-gray-600 shadow-xl' : 'border-gray-200'
              }`}>
                <div className="w-full h-16 bg-gray-600 flex items-center justify-center">
                  <h3 className="text-white text-lg tracking-[3px] uppercase">Complete</h3>
                </div>
                
                <div className="p-6 flex flex-col h-full">
                  <div className="text-center mb-4">
                    <div className="text-lg text-gray-700">$16,000</div>
                  </div>

                  <div className="space-y-3 text-sm text-gray-700 mb-4 flex-grow">
                    <div>Power BI Report: 30 interactive visuals</div>
                    <div>25 Python scripts for data collection</div>
                    <div>Two data sets with over half gigabyte</div>
                    <div>8 AI Agent with 16 work flows</div>
                    <div>4 weeks customize training</div>
                    <div>40 hours maintenance</div>
                  </div>

                  <button
                    onClick={() => handlePlanSelect('complete')}
                    className={`w-full py-3 px-6 text-sm tracking-[2px] uppercase transition-colors duration-300 ${
                      selectedPlan === 'complete'
                        ? 'bg-gray-600 text-white'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {selectedPlan === 'complete' ? 'Selected' : 'Select'}
                  </button>
                </div>
              </div>
            </div>

            {/* Proceed to Checkout Button */}
            {selectedPlan && (
              <div className="text-center mt-12">
                <button
                  onClick={handleProceedToCheckout}
                  className="inline-flex items-center px-10 py-4 bg-gray-600 text-white text-sm tracking-[2px] uppercase hover:bg-gray-700 transition-colors duration-300 shadow-lg"
                >
                  <CreditCard size={18} className="mr-3" />
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Payment Terms Notice - Small and Simple */}
        <div className="py-4 px-8 lg:px-20">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-500 text-xs">
              All payments are due only after services have been performed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plans;