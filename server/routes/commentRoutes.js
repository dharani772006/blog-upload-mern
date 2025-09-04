import express from "express";
import { getComments, addComment } from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:id", getComments);
router.post("/:id", protect, addComment);

export default router;