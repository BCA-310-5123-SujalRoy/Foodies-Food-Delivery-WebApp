import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { fetchFoodList } from "../service/Foodservice";
import { addToCart, getCartData, removeQtyFromCart, deleteItemFromCart } from "../service/cartService";
import { globalAccessToken, setGlobalAccessToken } from "../main";

export const StoreContext=createContext(null);

export const StoreContextProvider = (props) =>{

    const [foodList,setFoodList] = useState([]);
    const [quantities,setQuantities] = useState({});
    const [token,setToken] = useState("");

    const increaseQty = async(foodId) => {
        setQuantities((prev) => ({...prev , [foodId]: (prev[foodId] || 0)+1}));
        await addToCart(foodId,token);
    }

    const decreaseQty = async(foodId) => {
        setQuantities((prev) => ({...prev, [foodId]: prev[foodId] > 0 ? prev[foodId] - 1 : 0}));
        await removeQtyFromCart(foodId,token);
    }

    const removeFromCart = async(foodId) => {
        setQuantities((prevQuantities) => {
            const updatedQuantities = {...prevQuantities};
            delete updatedQuantities[foodId]; 
            return updatedQuantities;
        });
        await deleteItemFromCart(foodId, token);
    }

    const loadCartData = async(token) => {
        const items= await getCartData(token);
        setQuantities(items || {});
    }

    const setTokenAndGlobal = (newToken) => {
        setToken(newToken);
        setGlobalAccessToken(newToken);
    };

    const contextValue = {
        foodList,
        quantities,
        increaseQty,
        decreaseQty,
        removeFromCart,
        token,
        setToken: setTokenAndGlobal,
        setQuantities,
        loadCartData,
    };

    useEffect(() => {
        async function loadData(){
            const data = await fetchFoodList();
            setFoodList(data);
            
            // Try to restore session silently using the HttpOnly refresh token cookie
            try {
                const res = await axios.post("http://localhost:8080/api/refresh");
                if (res.status === 200 && res.data.token) {
                    const restoredToken = res.data.token;
                    setTokenAndGlobal(restoredToken);
                    await loadCartData(restoredToken);
                }
            } catch (err) {
                // If it fails (e.g. no cookie or expired), we simply remain logged out
                console.log("No active session found.");
            }
        }
        loadData(); 
    },[]);



    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}