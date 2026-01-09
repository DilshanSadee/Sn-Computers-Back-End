import { createProduct, deleteProducts, getAllProduct, getProductByID, updateProduct } from "../controllers/productController.js";
import express from "express";

const productRouter = express.Router()


productRouter.post("/", createProduct)
productRouter.get("/", getAllProduct)
productRouter.get("/:productID", getProductByID)
productRouter.delete("/:productID",deleteProducts)
productRouter.put("/:productID",updateProduct)


export default productRouter;