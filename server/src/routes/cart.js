import { Router } from "express";
import { getOrCreateCart } from "../models/Cart.js";
import { requireAuth } from "../middleware/auth.js";
import { formatCartResponse } from "../utils/cartTotals.js";

const router = Router();

router.use(requireAuth);

function normalizeItems(rawItems) {
  if (!Array.isArray(rawItems)) {
    return null;
  }

  const items = [];
  for (const row of rawItems) {
    if (!row || typeof row.id !== "string" || !row.id.trim()) {
      return null;
    }
    const quantity = Number(row.quantity);
    const price = Number(row.price);
    if (!Number.isFinite(quantity) || quantity < 1 || !Number.isFinite(price) || price < 0) {
      return null;
    }
    if (typeof row.name !== "string" || typeof row.sku !== "string" || typeof row.image !== "string") {
      return null;
    }

    items.push({
      id: row.id.trim(),
      name: row.name.trim(),
      subtitle: typeof row.subtitle === "string" ? row.subtitle.trim() : "",
      sku: row.sku.trim(),
      price,
      quantity: Math.floor(quantity),
      image: row.image,
    });
  }

  return items;
}

router.get("/", async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    return res.json(formatCartResponse(cart));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Could not load cart." });
  }
});

router.put("/", async (req, res) => {
  try {
    const items = normalizeItems(req.body?.items);
    if (items === null) {
      return res.status(400).json({ message: "Invalid cart items." });
    }

    const cart = await getOrCreateCart(req.user._id);
    cart.items = items;
    await cart.save();

    return res.json(formatCartResponse(cart));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Could not save cart." });
  }
});

router.post("/items", async (req, res) => {
  try {
    const incoming = normalizeItems([req.body]);
    if (!incoming || incoming.length === 0) {
      return res.status(400).json({ message: "Invalid cart item." });
    }
    const [item] = incoming;

    const cart = await getOrCreateCart(req.user._id);
    const existing = cart.items.find((i) => i.id === item.id);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      cart.items.push(item);
    }
    await cart.save();

    return res.json(formatCartResponse(cart));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Could not update cart." });
  }
});

router.patch("/items/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const quantity = Number(req.body?.quantity);
    if (!Number.isFinite(quantity) || quantity < 0) {
      return res.status(400).json({ message: "Quantity must be zero or greater." });
    }

    const cart = await getOrCreateCart(req.user._id);
    const index = cart.items.findIndex((i) => i.id === id);
    if (index === -1) {
      return res.status(404).json({ message: "Item not found in cart." });
    }

    if (quantity === 0) {
      cart.items.splice(index, 1);
    } else {
      cart.items[index].quantity = Math.floor(quantity);
    }
    await cart.save();

    return res.json(formatCartResponse(cart));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Could not update cart." });
  }
});

router.delete("/items/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const cart = await getOrCreateCart(req.user._id);
    const before = cart.items.length;
    cart.items = cart.items.filter((i) => i.id !== id);
    if (cart.items.length === before) {
      return res.status(404).json({ message: "Item not found in cart." });
    }
    await cart.save();

    return res.json(formatCartResponse(cart));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Could not update cart." });
  }
});

router.post("/coupon", async (req, res) => {
  try {
    const code = typeof req.body?.code === "string" ? req.body.code.trim().toUpperCase() : "";
    if (!code) {
      return res.status(400).json({ message: "Coupon code is required." });
    }

    const cart = await getOrCreateCart(req.user._id);
    if (code !== "GREEN10") {
      return res.status(400).json({ message: "Invalid coupon code." });
    }

    cart.couponCode = code;
    await cart.save();

    return res.json(formatCartResponse(cart));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Could not apply coupon." });
  }
});

export default router;