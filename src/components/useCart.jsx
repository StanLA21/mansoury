import { useState, useEffect } from "react";



function useCart() {
    const CART_STORAGE_KEY = 'cart_key';

    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem(CART_STORAGE_KEY)
        try {
            if (!saved) {
                return []
            } else {
                const parsed = JSON.parse(saved)
                return Array.isArray(parsed) ? parsed : []
            }
        }
        catch { return [] }
    })

    function addToCart(product) {
        setCart(prev => {
            const isInCart = prev.some(item => item.id === product.id)
            if (isInCart) {
                return prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
            } else {
                return [...prev, { ...product, quantity: 1 }]
            }
        })
    }

    function increaseQuantity(id) {
        setCart(prev => {
            const isInCart = prev.some(item => item.id === id)
            if (isInCart) {
                return prev.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
            } else {
                return [...prev]
            }
        })
    }
    function decreaseQuantity(id) {
        setCart(prev => {
            const isInCart = prev.some(item => item.id === id)
            if (isInCart) {
                return prev.map((item) => item.id === id ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 } : item)
            } else {
                return [...prev]
            }
        })
    }

    function deleteItem(remove) {
        setCart(prev => {
            const isInCart = prev.some(item => item.id === remove.id)
            if (isInCart) {
                return prev.filter(item => remove.id !== item.id)
            } else {
                return [...prev]
            }
        })
    }

    function clearCart() {
        setCart([])
    }

    


    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    }, [cart])
    return { cart, setCart, addToCart, increaseQuantity, decreaseQuantity, deleteItem, clearCart }
}
export default useCart