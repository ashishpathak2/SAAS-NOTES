import express from "express";
import auth from "../middleware/auth.js";
import roleCheck from "../middleware/role.js";
import {
  createNote,
  getNotes,
  getNote,
  updateNote,
  deleteNote,
} from "../controllers/noteController.js";

const router = express.Router();

router.use(auth);

router.post("/", roleCheck(["admin", "member"]), createNote);
router.get("/", roleCheck(["admin", "member"]), getNotes);
router.get("/:id", roleCheck(["admin", "member"]), getNote);
router.put("/:id", roleCheck(["admin", "member"]), updateNote);
router.delete("/:id", roleCheck(["admin", "member"]), deleteNote);

export default router;
