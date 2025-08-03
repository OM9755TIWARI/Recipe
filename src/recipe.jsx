import React from "react";

export default function Recipey({ title, image, ingredients}){
    return (
        <div>
            <h1>{title}</h1>
            <ol>
                {ingredients.map((ingredient, index) => (ingredient && <li key = {index}>{ingredient}</li>))}
            </ol>
            {/* <p>calories : {calory}</p> */}
            <img src={image} alt={title} />
        </div>
    );

}