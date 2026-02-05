import { useEffect, useState } from "react";import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from "react-toastify";
const Product = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);
  const handleDelete= async(id)=>{
    try {
      const response= await fetch(`http://localhost:8080/api/products/${id}`,{
        method: "DELETE",
        }
      );
      if(response.ok){
       toast.success("Product Deleted");
       setProducts((prev)=>
      prev.filter((products)=>products.id !==id)
      )
      }else{
        toast.success("Product Fail to Delete");

      }
      
    } catch (error) {
      toast.error("Something Worng",error);
    }

  }
  return (
    <div className="flex flex-wrap gap-6 p-6">
      {products.map((p) => (
        <div
          key={p.id}
          className="w-80 bg-white rounded-xl shadow-md overflow-hidden"
        >
          <div className="w-full h-48">
            <img
              src={`http://localhost:8080/uploads/${p.imageName}`}
              alt={p.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-4 text-black">
            <h1 className="text-xl font-semibold mb-2">{p.name}</h1>

            <p className="text-gray-700 mb-1">
              <span className="font-medium">Price:</span> ₹{p.price}
            </p>

            <p className="text-gray-700 mb-1">
              <span className="font-medium">Date:</span> {p.date}
            </p>

            <p className="text-gray-700">
              <span className="font-medium">Damage:</span>{" "}
              <span
                className={
                  p.damage ? "text-red-600" : "text-green-600"
                }
              >
              </span>
            </p>
          </div>
          <div className="ml-69">
      <IconButton aria-label="delete"
      onClick={()=>handleDelete(p.id)}
      >
        <DeleteIcon />
      </IconButton>

          </div>
        </div>
      ))}
    </div>
  );
};

export default Product;
