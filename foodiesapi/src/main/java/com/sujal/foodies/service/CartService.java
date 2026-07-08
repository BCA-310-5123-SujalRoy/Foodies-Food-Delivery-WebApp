package com.sujal.foodies.service;

import com.sujal.foodies.io.CartRequest;
import com.sujal.foodies.io.CartResponse;

public interface CartService {

    CartResponse addToCart(CartRequest request);

    CartResponse getCart();

    void clearCart();

    CartResponse removeFromCart(CartRequest cartRequest);

    CartResponse removeItemFromCart(String foodId);
}
