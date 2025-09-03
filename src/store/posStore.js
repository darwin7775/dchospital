import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const usePosStore = defineStore('pos', () => {
    const products = ref([
        { id: 1, name: 'Biogesic', price: 1, stock: 10 },
        { id: 2, name: 'Neozep', price: 1.5, stock: 5 },
        { id: 3, name: 'Anti Allergy', price: 0.8, stock: 8 },
        { id: 4, name: 'Mefenamic', price: 0.8, stock: 8 },
        { id: 5, name: 'Vics', price: 0.8, stock: 8 },
    ]);

    const cart = ref([]);

    const addToCart = (product, qty = 1) => {
        const prod = products.value.find(p => p.id === product.id);
        if (!prod || prod.stock < qty) return alert('Out of stock');

        const existing = cart.value.find((item) => item.id === product.id);

        if (existing) {
            existing.qty += qty;
        } else {
            cart.value.push({ ...product, qty });
        }

        prod.stock -= qty;
    }

    const updateCartQuantity = (productId, newQty) => {
        const item = cart.value.find(p => p.id === productId);
        if (item) {
            if (newQty <= 0) {
                cart.value = cart.value.filter(p => p.id !== productId);
            } else {
                item.qty = newQty;
            }
        }
    }

    const removeFromCart = (productId) => {
        const item = cart.value.find((p) => p.id === productId);
        const prod = products.value.find((p) => p.id === productId);

        if (item && prod) {
            prod.stock += item.qty;
            cart.value = cart.value.filter(p => p.id !== productId);
        }
    }

    const clearCart = () => {
        cart.value = [];
    }

    const total = computed(() => {
        return cart.value.reduce((sum, item) => sum + item.price * item.qty, 0);
    })

    return {
        products,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        total
    }
});