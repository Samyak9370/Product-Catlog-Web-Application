import { useState,useEffect} from "react";
import { ToastContainer,toast,Bounce } from "react-toastify";
const Home = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    date: "",
    isDamage:"",
    image: null,
  });
const [product,setProucts]=useState([])
const handleImageChange = (e) => {
  const file = e.target.files[0];
  console.log("Selected file:", file); // 🔍 must log File object

  setFormData((prev) => ({
    ...prev,
    image: file,
  }));
};

    const handleChange = (e) => {
    const { name, value} = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.image) {
    toast.error("Please select an image");
    return;
  }

  const form = new FormData();
  form.append("name", formData.name);
  form.append("price", Number(formData.price));
  form.append("date", formData.date);
  form.append(
    "isDamage",
    formData.isDamage.toLowerCase() === "yes"
  );
  form.append("image", formData.image);

  try {
    const res = await fetch("http://localhost:8080/api/products", {
      method: "POST",
      body: form,
    });

    const text = await res.text();
    console.log(text);
    toast.success("Product submitted successfully");
    setFormData({
  name: "",
  price: "",
  date: "",
  isDamage: "",
  image: null,
});


  } catch (error) {
    console.error(error);
    toast.error("Error submitting product");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-800">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h1 className="text-2xl font-bold text-center mb-6 text-black">
          Product Registration
        </h1>


        <input
          type="text"
          name="name"
          placeholder="Enter Product Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full mb-4 px-4 py-2 border rounded text-black"
        />

    
     <label className="block mb-1 text-black font-semibold">
  Product Price
</label>

<div className="relative mb-4">
  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-black font-semibold">
    ₹
  </span>

  <input
    type="text"
    name="price"
    placeholder="Enter Product Price"
    value={formData.price}
    onChange={handleChange}
    required
    className="w-full pl-8 px-4 py-2 border rounded text-black"
  />
</div>



        <label className="block mb-1 text-black font-semibold">
          Purchase Date
        </label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
          className="w-full mb-4 px-4 py-2 border rounded text-black cursor-pointer"
        />

         <label className="block mb-1 text-black font-semibold">
          Is Product Damage ? 
        </label>
        <input
          type="text"
          name="isDamage"
          placeholder="Yes or No"
          value={formData.isDamage}
          onChange={handleChange}
          required
          className="w-full mb-4 px-4 py-2 border rounded text-black cursor-pointer"
        />


        <label className="block mb-2 font-semibold text-black">
  Product Image
</label>

<label
  htmlFor="productImage"
  className="w-full flex flex-col items-center justify-center px-4 py-6 border-2 border-dashed border-gray-400 rounded-lg cursor-pointer bg-white text-black hover:bg-gray-50 transition"
>
  <span className="font-medium">
    Click to upload image
  </span>
  <span className="text-sm text-gray-800">
    PNG, JPG, JPEG up to 5MB
  </span>

<input
  id="productImage"
  type="file"
  accept="image/*"
  onChange={handleImageChange}
  className="hidden"
/>

</label>


        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded mt-3"
        >
          Submit Product
        </button>
      </form>
    </div>
  );
}
;

export default Home;
