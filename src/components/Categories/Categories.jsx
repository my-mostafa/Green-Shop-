import { Link } from "react-router-dom";
import Titles from "../Titles/Titles";
import "./Categories.css"
 
const Categories = () => {
    const categories = [
        { src: '../../../public/images/Categoriesimage1.png', alt: 'image 1', name: 'Fresh Fruit' },
        { src: '../../../public/images/Categoriesimage2.png', alt: 'image 2', name: 'Fresh Vegetables' },
        { src: '../../../public/images/Categoriesimage3.png', alt: 'image 3', name: 'Meat & Fish' },
        { src: '../../../public/images/Categoriesimage4.png', alt: 'image 4', name: 'Snacks' },
        { src: '../../../public/images/Categoriesimage5.png', alt: 'image 5', name: 'Beverages' },
        { src: '../../../public/images/Categoriesimage6.png', alt: 'image 6', name: 'Beauty & Health' },
        { src: '../../../public/images/Categoriesimage7.png', alt: 'image 7', name: 'Bread & Bakery' },
        { src: '../../../public/images/Categoriesimage8.png', alt: 'image 8', name: 'Baking Needs' },
        { src: '../../../public/images/Categoriesimage9.png', alt: 'image 9', name: 'Cooking' },
        { src: '../../../public/images/Categoriesimage10.png', alt: 'image 10', name: 'Diabetic Food' },
        { src: '../../../public/images/Categoriesimage11.png', alt: 'image 11', name: 'Dish Detergents' },
        { src: '../../../public/images/Categoriesimage12.png', alt: 'image 12', name: 'Oil' },
    ];

    return (
        <>
            <Titles prop="Popular Categories" />

            <div className="grid py-4 grid-cols-6 w-full max-w-[1320px] mx-auto gap-5">
                {categories.map((cat, index) => (
                   <Link to={`/shop/${cat.name}`}> <div key={index} className="Categorcard cursor-pointer w-[200px] h-[213px] border bg-white border-gray-100 rounded">
                   <img className="Categorimage py-[16px] px-[5px]" src={cat.src} alt={cat.alt} />
                   <div className="flex items-center justify-center">
                       <span className="Categorname font-poppins font-medium">{cat.name}</span>
                   </div>
               </div></Link>
                ))}
            </div>
        </>
    );
};


  
export default Categories;