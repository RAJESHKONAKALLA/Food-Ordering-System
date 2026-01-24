import React, { useContext } from 'react';
import './FoodDisplay.css';
import FoodItem from '../FoodItem/FoodItem';
import { StoreContext } from '../../Context/StoreContext';

const FoodDisplay = ({ category }) => {
  const { food_list, searchText } = useContext(StoreContext);

  // Helper to normalize strings for comparison
  const normalize = (str) => (str || '').toLowerCase().trim();
  const search = normalize(searchText);

  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className='food-display-list'>
        {food_list
          .filter((item) => {
            const matchesCategory =
              normalize(category) === 'all' || normalize(category) === normalize(item.category);
            const matchesSearch = search === '' || normalize(item.name).includes(search);
            return matchesCategory && matchesSearch;
          })
          .map((item) => (
            <FoodItem
              key={item._id}
              image={item.image}
              name={item.name}
              desc={item.description}
              price={item.price}
              id={item._id}
            />
          ))}
      </div>
    </div>
  );
};

export default FoodDisplay;
