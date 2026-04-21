const express = require("express");
const{ createProduct, getAllProduct, getIdProducts,deleteProduct,addProduct} = require("../Controllers/productController")


const upload = require("../Middleware/multer")
const productRouter = express.Router();

productRouter.post(
    "/add",
    upload.fields([
        { name: "image1", maxCount: 1},
        { name: "image2", maxCount: 1},
        { name: "image3", maxCount: 1},
        { name: "image4", maxCount: 1}
    ]),
    addProduct
);

productRouter.delete("/remove/:id",deleteProduct)
productRouter.get("/single/:id",getIdProducts)
productRouter.get("/list",getAllProduct)

module.exports = productRouter;