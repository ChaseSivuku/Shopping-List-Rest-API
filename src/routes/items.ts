import express, { Request, Response, NextFunction } from "express";
import { Item } from "../models/item";
import { validateNewItem, validateUpdateItem } from "../utils/validate";

const router = express.Router();
const items: Item[] = [];
let nextId = 1;

function findIndexById(id: string) {
  return items.findIndex((it) => it.id === id);
}

function sendSuccess(res: Response, data: any, status = 200) {
  return res.status(status).json({ success: true, data });
}

router.get("/", (req: Request, res: Response) => sendSuccess(res, items));

router.post("/", (req: Request, res: Response, next: NextFunction) => {
  const { valid, errors } = validateNewItem(req.body);
  if (!valid) {
    const err: any = new Error("Validation failed");
    err.status = 400;
    err.details = errors;
    return next(err);
  }
  const payload = req.body;
  const now = new Date().toISOString();
  const newItem: Item = {
    id: String(nextId++),
    name: payload.name.trim(),
    quantity: payload.quantity.trim(),
    // purchased: payload.purchased === true,
    // createdAt: now,
    // updatedAt: now
  };
  items.push(newItem);
  sendSuccess(res, newItem, 201);
});

router.get("/:id", (req: Request, res: Response, next: NextFunction) => {
  const idx = findIndexById(req.params.id);
  if (idx === -1) {
    const err: any = new Error("Item not found");
    err.status = 404;
    return next(err);
  }
  sendSuccess(res, items[idx]);
});

router.put("/:id", (req: Request, res: Response, next: NextFunction) => {
  const idx = findIndexById(req.params.id);
  if (idx === -1) {
    const err: any = new Error("Item not found");
    err.status = 404;
    return next(err);
  }
  const { valid, errors } = validateUpdateItem(req.body);
  if (!valid) {
    const err: any = new Error("Validation failed");
    err.status = 400;
    err.details = errors;
    return next(err);
  }
  const item = items[idx];
  const payload = req.body;
  if (payload.name !== undefined) item.name = String(payload.name).trim();
  if (payload.quantity !== undefined) item.quantity = String(payload.quantity).trim();
  // if (payload.purchased !== undefined) item.purchased = Boolean(payload.purchased);
  // item.updatedAt = new Date().toISOString();
  sendSuccess(res, item);
});

router.delete("/:id", (req: Request, res: Response, next: NextFunction) => {
  const idx = findIndexById(req.params.id);
  if (idx === -1) {
    const err: any = new Error("Item not found");
    err.status = 404;
    return next(err);
  }
  items.splice(idx, 1);
  res.status(204).send();
});

export default router;