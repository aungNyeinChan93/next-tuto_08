import React from "react";
import { type Recipe } from "@/types/types";
import RecipeCard from "@/components/share/RecipeCard";

export const getRecipes = async () => {
  const { recipes } = await fetch("https://dummyjson.com/recipes").then((res) =>
    res.json()
  );
  return await recipes;
};

const RecipesPage = async () => {
  const recipes: Recipe[] = await getRecipes();

  return (
    <React.Fragment>
      <main className="w-[100%] mx-auto h-screen p-10  flex flex-col gap-2 items-center">
        <h3 className="text-3xl text-red-400 underline underline-offset-8 decoration-amber-500 p-4 ">
          All Recipes
        </h3>
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-6 gap-6 my-4">
            {recipes &&
              Array.isArray(recipes) &&
              recipes?.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  image={recipe.image}
                  id={recipe.id}
                />
              ))}
          </div>
        </section>
      </main>
    </React.Fragment>
  );
};

export default RecipesPage;
