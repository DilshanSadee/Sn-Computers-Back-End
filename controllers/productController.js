import Product from "../Models/product.js";
import { isAdmin } from "./userController.js";

export function createProduct(req,res){

    if(!isAdmin(req)){
        res.status(403).json({
            message : "forbidden"
        })
        return;
    }

    const product = new Product(req.body)

    product.save().then(
        ()=>{
            res.json({
                message : "Product Created Succefully "
            })
        }
    ).catch(
        (error)=>{
            res.status(500).json({
                message : " error Create Product ",
                error : error.message
            })
        }
    )
}

export function getAllProduct(req,res){

    const product = req.body

    if(isAdmin(req)){
        
        Product.find().then(
            (products)=>{
                res.json(products)
            }
                
        ).catch(
            ()=>{
                res.status(500).json({
                    message : "error finding products"
                })
            }
        )
        
    }else{
        Product.find({isAvaliable : true}).then(
            (products)=>{
                res.json(products)
            }
        ).catch(
            ()=>{
                res.status(500).json({
                    message : "error fetching products"
                })
            }
        )
        
    }
}

export function deleteProducts(req, res) {
    if (!isAdmin(req)) {
        return res.status(403).json({
            message: "only admin can delete products"
        });
    }

    const productID = req.params.productID;

    Product.findOneAndDelete({ productID: productID })
        .then((deletedProduct) => {

            if (!deletedProduct) {
                return res.status(404).json({
                    message: "product not found"
                });
            }

             res.status(200).json({
                message: "product deleted successfully"
            });
        })
        .catch((error) =>
            res.status(500).json({
                message: "product delete failed",
                error: error.message
            })
        );
}


export function updateProduct(req, res){
  if( ! isAdmin(req)){
    res.status(401).json({
        message : "only admin can update the product"
    })
    return
  }
    else{
    const productID = req.params.productID

    if (! productID) {
        res.status(404).json({
            message : "no product found"
        })
        return
    }

    Product.updateOne({productID : productID},req.body).then(
        (product)=>{
            if (product.matchedCount === 0) {
                res.status(404).json({
                    message : "cant product find"
                })
                return
            }
            
            
            res.json({
                message : "product update succesfully"
            })
        }
    )
  }
};
export function getProductByID(req, res){

    const productID = req.params.productID

    Product.findOne({productID : productID}).then(
        (product)=>{
            if(product == null){
                res.status(404).json({
                    message : "product Not found"
                })
                return
            }else{
                res.status(200).json(product)
            }
        }
    ).catch( (error)=>
        res.status(400).json({
            message : "product Fetching error",
            error : error.message
        })
    )
    
}