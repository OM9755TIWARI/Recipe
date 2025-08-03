// import logo from './logo.svg';
import './App.css';
import React, {useState, useEffect} from 'react';
import Recipey from './recipe';



function App() {

// const APP_ID = "12345678";
// const APP_KEY = "abcdef1234567890abcdef1234567890";


  const [search, setSearch] = useState("");
  const [recipies, setRecipies] = useState([]);
  const [query, setQuery] = useState("");

  const getRecipe = async () => {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await response.json();
    setRecipies(data.meals || []);
  }
  useEffect(() => {getRecipe()}, [query]);

  function updateSearch(e){
    setSearch(e.target.value);
  }

  function getSearch(e){
    e.preventDefault();
    setQuery(search);
    setSearch("");
  }

  return (
    <div className="App">
      <form onSubmit = {getSearch}>
        <input type='text' value = {search} onChange={updateSearch} />
        <button type='submit' >submit</button>
      </form>
      <div>
        {recipies.map(meal => (<Recipey 
              key={meal.idMeal}
    title={meal.strMeal}
    image={meal.strMealThumb}
    ingredients={[
      meal.strIngredient1,
      meal.strIngredient2,
      meal.strIngredient3,
    ]}
       />))}
      </div>
    </div>
  );
}

export default App;
