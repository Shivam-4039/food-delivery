import React from 'react';

function Cart() {
  return (
    <main className="pt-24 max-w-7xl mx-auto px-6">
      <section className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Your Cart</h1>
        <p className="text-on-surface-variant font-medium text-lg">Review your order before checkout</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {/* Empty cart state */}
          <div className="bg-surface-container-low rounded-2xl p-12 text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-surface-container-high rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-on-surface-variant" data-icon="shopping_cart">shopping_cart</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">Your cart is empty</h3>
            <p className="text-on-surface-variant mb-6">Add some delicious food to get started!</p>
            <button className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary-dim transition-colors">
              Browse Restaurants
            </button>
          </div>

          {/* Cart items would go here when added */}
          {/*
          <div className="bg-surface-container-low rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <img className="w-20 h-20 rounded-xl object-cover" src="..." alt="Food item" />
              <div className="flex-1">
                <h4 className="font-bold text-lg">Margherita Pizza</h4>
                <p className="text-on-surface-variant">Pizza Palace</p>
                <p className="text-primary font-semibold">₹299</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center">-</button>
                <span className="font-bold">1</span>
                <button className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center">+</button>
              </div>
            </div>
          </div>
          */}
        </div>

        {/* Order Summary */}
        <div className="bg-surface-container-low rounded-2xl p-6 h-fit">
          <h3 className="text-xl font-bold mb-6">Order Summary</h3>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Subtotal</span>
              <span className="font-semibold">₹0.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Delivery Fee</span>
              <span className="font-semibold">₹0.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Taxes</span>
              <span className="font-semibold">₹0.00</span>
            </div>
            <hr className="border-outline-variant/20" />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>₹0.00</span>
            </div>
          </div>

          <button
            className="w-full bg-primary text-white font-bold py-4 px-6 rounded-full hover:bg-primary-dim transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled
          >
            Proceed to Checkout
          </button>

          <p className="text-xs text-on-surface-variant text-center mt-4">
            Secure checkout powered by Stripe
          </p>
        </div>
      </div>
    </main>
  );
}

export default Cart;