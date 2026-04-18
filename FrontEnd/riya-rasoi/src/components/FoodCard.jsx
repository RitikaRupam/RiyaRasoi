function FoodCard({ food, addToCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img
        src={food.image}
        alt={food.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="text-xl font-semibold">{food.name}</h3>
        <p className="text-orange-600 font-bold mt-2">₹{food.price}</p>

        <button
          onClick={() => addToCart(food)}
          className="mt-4 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default FoodCard;
