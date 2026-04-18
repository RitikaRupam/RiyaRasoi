import FoodCard from "./FoodCard";
import rajma from "../assets/food/rajma.jpg";
import paneer from "../assets/food/paneer.jpg";
import dal from "../assets/food/dal.jpg";
import biryani from "../assets/food/biryani.jpg";

const foods = [
  {
    id: 1,
    name: "Rajma Chawal",
    price: 120,
    image: rajma,
  },
  {
    id: 2,
    name: "Paneer Butter Masala",
    price: 180,
    image: paneer,
  },
  {
    id: 3,
    name: "Veg Biryani",
    price: 150,
    image: biryani,
  },
  {
    id: 4,
    name: "Dal Tadka",
    price: 100,
    image: dal,
  },
];

function FoodList({ addToCart }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} addToCart={addToCart} />
      ))}
    </div>
  );
}

export default FoodList;
