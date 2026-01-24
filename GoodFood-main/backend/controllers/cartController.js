import userModel from "../models/userModel.js";

// ADD TO CART
const addToCart = async (req, res) => {
  try {
    const { userId, itemId } = req.body;
    const userData = await userModel.findById(userId);
    if (!userData) return res.status(404).json({ success: false, message: "User not found" });

    if (!userData.cartData) userData.cartData = {};
    userData.cartData[itemId] = (userData.cartData[itemId] || 0) + 1;

    await userData.save();
    res.status(200).json({ success: true, message: "Added To Cart" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// REMOVE FROM CART
const removeFromCart = async (req, res) => {
  try {
    const { userId, itemId } = req.body;
    const userData = await userModel.findById(userId);
    if (!userData) return res.status(404).json({ success: false, message: "User not found" });

    if (!userData.cartData || !userData.cartData[itemId]) {
      return res.json({ success: false, message: "Item not in cart" });
    }

    userData.cartData[itemId] -= 1;
    if (userData.cartData[itemId] <= 0) delete userData.cartData[itemId];

    await userData.save();
    res.status(200).json({ success: true, message: "Removed From Cart" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// GET CART
const getCart = async (req, res) => {
  try {
    const { userId } = req.body;
    const userData = await userModel.findById(userId);
    if (!userData) return res.status(404).json({ success: false, message: "User not found" });

    res.status(200).json({ success: true, cartData: userData.cartData || {} });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// UPDATE CART QUANTITY
const updateCartQuantity = async (req, res) => {
  try {
    const { userId, itemId, quantity } = req.body;
    const userData = await userModel.findById(userId);
    if (!userData) return res.status(404).json({ success: false, message: "User not found" });

    if (!userData.cartData) userData.cartData = {};
    userData.cartData[itemId] = quantity;

    await userData.save();
    res.status(200).json({ success: true, message: "Cart quantity updated", cartData: userData.cartData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export { addToCart, removeFromCart, getCart, updateCartQuantity };
