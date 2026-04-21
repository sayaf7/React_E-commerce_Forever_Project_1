const Product = require("../Models/productModel");
const cloudinary = require("cloudinary").v2;

// ✅ ADD PRODUCT
exports.addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestSeller,
    } = req.body;

    const image1 = req.files.image1?.[0];
    const image2 = req.files.image2?.[0];
    const image3 = req.files.image3?.[0];
    const image4 = req.files.image4?.[0];

    const images = [image1, image2, image3, image4].filter(Boolean);

    const imageUrl = await Promise.all(
      images.map(async (item) => {
        const result = await cloudinary.uploader.upload(item.path);
        return result.secure_url;
      })
    );

    const product = new Product({
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      sizes: JSON.parse(sizes),
      bestSeller: bestSeller === "true",
      image: imageUrl,
      date: new Date(),
    });

    await product.save();

    res.json({
      success: true,
      message: "Product Added",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// ✅ DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Product deleted successfully",
      deletedProduct,
    });
  } catch (err) {
    res.json({
      success: false,
      message: err.message,
    });
  }
};

// ✅ GET SINGLE PRODUCT
exports.getIdProducts = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    res.json({
      success: true,
      product,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// ✅ GET ALL PRODUCTS
exports.getAllProduct = async (req, res) => {
  try {
    const products = await Product.find();

    res.json({
      success: true,
      products, // ✅ IMPORTANT
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};














// const Product = require("../Models/productModel");

// const upload = require("../Middleware/multer");

// const cloudinary = require("cloudinary").v2;

// //function for addProduct

// exports.addProduct = async(req,res) =>{
//     try{
//         const{
//             name,
//             description,
//             price,
//             category,
//             subCategory,
//             sizes,
//             bestSeller,
//         } = req.body;
//         const image1 = req.files.image1 && req.files.image1[0];
//         const image2 = req.files.image2 && req.files.image2[0];
//         const image3 = req.files.image3 && req.files.image3[0];
//         const image4 = req.files.image4 && req.files.image4[0];
//         const images = [image1, image2, image3, image4].filter(
//             (item) => item !== undefined
//         );
//         let imageUrl = await Promise.all(
//             images.map(async (item) =>{
//                 let result = await cloudinary.uploader.upload(item.path, {
//                     resource_type:"image",
//                 });
//                 return result.secure_url;
//             })
//         );
//         const productData ={
//             name,
//             description,
//             price:Number(price),
//             category,
//             subCategory,
//             sizes:JSON.parse(sizes),
//             bestSeller:bestSeller === 'true',
//             image: imageUrl,
//             date: new Date(),

//         };
//         console.log(productData);
//         const product = new Product(productData);
//         await product.save();
//         res.json({success:true, messsge:"product Added"});
//     }catch (error){
//         console.log(error);
//         res.json({ success:false, messsge: error.messsge });
//     }
// };

// exports.deleteProduct= async (req,res) =>{
//     try{
//         const deleteProducts=await Product.findByIdAndDelete(req.params.id)
//         res.json({success:true, message:"product deleted successfuly", deleteProducts})
//     }catch(err){
//         res.json({success:false, message:err.message})
//     }
// }

// //getSingleProduct

// exports.getIdProducts = async (req,res) =>{
//     try{
//         const id = req.params.id;
//         const getIdProducts = await Product.findById(id);
//         res.json({success:true, messsge:"product get by id"});
//     }catch (err) {
//         res.status(400).json({ messsge: "error in server", err });
//     }
// };

// //List All Products

// exports.getAllProduct  = async (req, res)=>{
//     try {
//         const getAllProducts = await Product.find();
//         res.json({ success:true,messsge: "all product" , getAllProducts});
//     }catch (err) {
//         res.status(400).json({ messsge : "bad request", err})
//     }
// };