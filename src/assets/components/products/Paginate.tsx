import ReactPaginate from "react-paginate";
import { productStore } from "../../../store/productStore";

const Paginate = () => {
  const { count, setSkip } = productStore();
  const limit = 9;

  const handlePageClick = (data: { selected: number }) => {
    const newSkip = data.selected * limit;
    setSkip(newSkip);
    window.scrollTo(0, 0);
  };

  return (
    <ReactPaginate
      pageCount={Math.ceil(count / limit) || 1}
      onPageChange={handlePageClick}
    
      containerClassName="paginate"
      pageClassName="paginate_item"
      pageLinkClassName="paginate_link"
      
      previousClassName="paginate_prev"
      previousLinkClassName="paginate_link"
      
      nextClassName="paginate_next"
      nextLinkClassName="paginate_link"
      
      breakClassName="paginate_break"
      breakLinkClassName="paginate_link"
      
      activeClassName="active"
      activeLinkClassName="paginate_active"
    
      nextLabel=">>>"
      previousLabel="<<<"
    />
  );
};

export default Paginate;