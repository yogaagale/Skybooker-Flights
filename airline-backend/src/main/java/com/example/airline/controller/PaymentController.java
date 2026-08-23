package com.example.airline.controller;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import org.json.JSONObject;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin(origins = "http://localhost:5173")
public class PaymentController {

    // 🛑 PASTE YOUR RAZORPAY KEYS HERE 🛑
    private static final String KEY_ID = "rzp_test_D7ANXcGhfhhYf1";
    private static final String KEY_SECRET =  "2jUjQvr2yNJnjOmhBnHEdRYI";

    @PostMapping("/create-order")
    public String createOrder(@RequestBody Map<String, Object> data) throws Exception {
        // Get the amount from React (e.g., 5000)
        int amount = (int) data.get("amount");

        // Initialize Razorpay Client
        RazorpayClient client = new RazorpayClient(KEY_ID, KEY_SECRET);

        // Create the Order object
        JSONObject orderRequest = new JSONObject();
        // Razorpay expects the amount in PAISE (so we multiply rupees by 100)
        orderRequest.put("amount", amount * 100);
        orderRequest.put("currency", "INR");
        orderRequest.put("receipt", "txn_" + System.currentTimeMillis());

        // Tell Razorpay to create the secure order
        Order order = client.orders.create(orderRequest);

        // Send the order details back to React
        return order.toString();
    }
}