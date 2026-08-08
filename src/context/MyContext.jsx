import { createContext, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";


export const MyContext = createContext()

export const MyProvider = ({ children }) => {  

  const navigate = useNavigate();
  const [shop, setShop] = useState([])
  
  const [cartData, setCartData] = useState([])
  const [currentLogin, setCurrentLogin] = useState(
    JSON.parse(localStorage.getItem("currentLogin")) || {}
  );
  const [singleProduct, setSingleProduct] = useState({})
  const [wishlist, setWishlist] = useState([]);
  
  const increaseQuantity = (productId) => {
    return setCartData((prev) => {
      return prev.map((elem) => {
        return elem.id === productId
          ? { ...elem, quantity: elem.quantity + 1 }
          : elem;
      });
    });
  };

  
  const removeItem = (productId) => {
    setCartData((prev) => {
      return prev.filter((elem) => {
        if (confirm("Are you sure you want to remove All item from the cart?")) {
          return elem.id !== productId;
        }
        return true;
      });
    });
  };

  const decreaseQuantity = (productId) => {
    setCartData((prev) => {
      return prev.map((elem) => {
        return elem.id === productId
          ? { ...elem, quantity: elem.quantity - 1 }
          : elem;
      });
    });
  };

  const [registeredUsers, setRegisteredUsers] = useState(
      JSON.parse(localStorage.getItem("users")) || []
  );

  const isUserRegistered = (data) => {
      if(registeredUsers.find(user => user.email === data.email && user.password === data.password)){
          setCurrentLogin({data});
          navigate("/base");
          toast.success("Login successful");
      }
      else{
          toast.error("Invalid email or password");
      }
  }

  const addToWishlist = (product) => {
    const exists = wishlist.find(
      (item) => item.id === product.id
    );
  
    if (exists) {
      setWishlist((prev) =>
        prev.filter((item) => item.id !== product.id)
      );
  
      toast.info("Removed from Wishlist");
    } else {
      setWishlist((prev) => [...prev, product]);
  
      toast.success("Added to Wishlist");
    }
  };
  
  const isInWishlist = (id) => {
    return wishlist.some((item) => item.id === id);
  };

  const addToCart = (product) => {
    setCartData((prevCart) => {
      
      const existingProduct = prevCart.find(
        (item) => item.id === product.id
      );
  
      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }
  
      return [
        ...prevCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  return <MyContext.Provider
  value={{
    singleProduct,
    setSingleProduct,

    registeredUsers,
    setRegisteredUsers,

    currentLogin,
    setCurrentLogin,

    shop,
    setShop,

    cartData,
    setCartData,

    wishlist,

    addToCart,
    addToWishlist,
    isInWishlist,

    increaseQuantity,
    decreaseQuantity,
    removeItem,

    isUserRegistered,
  }}
>
  {children}
</MyContext.Provider>
}