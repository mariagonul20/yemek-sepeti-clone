import RestaurantDetail from "./restauran-detail";
import RestaurantProducts from "./restauran-products";


const Restaurant = () => {
  return (
    <div>
      <div className="shadow">
        <div className="container">
     <RestaurantDetail/>
        </div>
   
      </div>

      <div className="shadow">
        <div className="container">
          <RestaurantProducts/>
        </div>
      </div>
    </div>
  );
};

export default Restaurant;