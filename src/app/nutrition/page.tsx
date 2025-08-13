"use client"

import { foods } from "@/data";
import { useState,useEffect } from "react";



export default function Page() {

    const[food,setFood]=useState([])

    const fetchFood = async() => {
        try {
            const response = await fetch('/api/foods/all')
            const data = await response.json();
            setFood(data);
            console.log(response)
        }
        catch(error) {
            console.log(error);
        }

    }

    useEffect(() => {
        fetchFood();
    },[])

     return ( 
    <div className="max-w-6xl mx-auto px-4 py-8">
  <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
    🍎 Analyse Nutritionnelle
  </h1>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {foods.map((food) => (
      <div 
        key={food.name} 
        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
      >
        {/* En-tête avec nom et image */}
        <div className="bg-blue-500 p-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-white">{food.name}</h2>
        </div>

        {/* Corps de la carte */}
        <div className="p-5">
          <h3 className="text-lg font-medium text-gray-700 border-b pb-2 mb-3">
            Valeurs nutritionnelles (pour 100g)
          </h3>

          <ul className="space-y-2">
            <li className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">Calories</span>
              <span className="text-gray-800 font-bold">{food.calories || 'N/A'} kcal</span>
            </li>
            <li className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">Protéines</span>
              <span className="text-gray-800 font-bold">{food.protein || 'N/A'} g</span>
            </li>
            <li className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">Lipides</span>
              <span className="text-gray-800 font-bold">{food.fat || 'N/A'} g</span>
            </li>
            <li className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600 font-medium">Fibres</span>
              <span className="text-gray-800 font-bold">{food.fiber || 'N/A'} g</span>
            </li>
            {food.sugar && (
              <li className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-600 font-medium">Sucres</span>
                <span className="text-gray-800 font-bold">{food.sugar} g</span>
              </li>
            )}
          </ul>
        </div>
      </div>
    ))}
  </div>
</div>
  );
}
 

