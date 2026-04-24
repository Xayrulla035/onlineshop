import "./Products.scss"
import starIcon from "../../images/sratIcon.png";
import { useGetProductQuery, useGetSingleProductQuery } from "../../services/products";
import type { IProduct } from "../../../types/products";
import Sort from "./Sort";
import { productStore } from "../../../store/productStore";
import Search from "./Search";
import Paginate from "./Paginate";
import { useEffect } from "react";

const Products = () => {
    const { select, search, setCount, skip, selectedId, setSelectedId} = productStore();
    
   const { data } = useGetProductQuery(select, search, skip);
   const { data: singleProduct, isLoading: isModalLoading } = useGetSingleProductQuery(selectedId);

   useEffect(() => {
        if (data?.data?.total) {
            setCount(data.data.total);
        }
    }, [data, setCount]);
  return (
    <div className="container">
    <div className="product">
        <div className="product_top">
            <div className="product_top_info">
                <h2 className="product_top_title">Maxsulotlar</h2>
            <Sort/>
            </div>
            <Search/>
            </div>
        <div className="product_box">
            {data?.data?.products.map((product:IProduct)=>(
                    <div className="product_card" key={product.id} onClick={() => setSelectedId(product.id)}>
                            <img className="product_card_img" src={product.images[0]} width={250} alt="" />
                        <div className="product_card_info">
                            
                            <p className="product_card_info_rating">
                                {product.rating}
                                <img src={starIcon} width={25} alt="" />
                            </p>
                            <p className="product_card_info_stock">In Stocke {product.stock}</p>
                            <h2 className="product_card_info_title">{product.title}</h2>
                            <p className="product_card_info_text">{product.description}</p>
                            <div className="product_card_price">
                                <p className="product_card_price_discountPercentage">Discount {product.discountPercentage} %</p>
                                Discount Price  {product.price}$
                            </div> 
                        </div>
                    </div>
                ))
            }
        </div>
        <Paginate/>
    </div>
        {selectedId && (
                <div className="modal_overlay" onClick={() => setSelectedId(null)}>
                    <div className="modal_content" onClick={(e) => e.stopPropagation()}>
                        {isModalLoading ? (
                            <p>Yuklanmoqda...</p>
                        ) : (
                            <>
                                <button className="modal_back" onClick={() => setSelectedId(null)}>← Back</button>
                                <div className="modal_body">
                                    <img src={singleProduct?.images[0]} alt="" />
                                    <div className="modal_info">
                                        <h2>{singleProduct?.title}</h2>
                                        <p className="modal_category">Category: {singleProduct?.category}</p>
                                        <p className="modal_desc">{singleProduct?.description}</p>
                                        <div className="product_card_price">
                                            Price: {singleProduct?.price}$
                                        </div>
                                        <p>Stock: {singleProduct?.stock}</p>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Products