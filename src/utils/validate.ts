import { Item } from "../models/item";

export function validateNewItem(payload: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!payload) {
    errors.push("Request body is missing");
  } else {
    if (!payload.name || typeof payload.name !== "string" || payload.name.trim() === "") {
      errors.push("name is required and must be a non-empty string");
    }
    if (!payload.quantity || typeof payload.quantity !== "string" || payload.quantity.trim() === "") {
      errors.push("quantity is required and must be a string (e.g. '2L', '1 pack')");
    }
    if (payload.purchased !== undefined && typeof payload.purchased !== "boolean") {
      errors.push("purchased must be a boolean if provided");
    }
  }
  return { valid: errors.length === 0, errors };
}

export function validateUpdateItem(payload: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!payload || Object.keys(payload).length === 0) {
    errors.push("Request body is missing or empty");
    return { valid: false, errors };
  }
  if (payload.name !== undefined && (typeof payload.name !== "string" || payload.name.trim() === "")) {
    errors.push("name must be a non-empty string");
  }
  if (payload.quantity !== undefined && (typeof payload.quantity !== "string" || payload.quantity.trim() === "")) {
    errors.push("quantity must be a non-empty string");
  }
  if (payload.purchased !== undefined && typeof payload.purchased !== "boolean") {
    errors.push("purchased must be a boolean");
  }
  return { valid: errors.length === 0, errors };
}