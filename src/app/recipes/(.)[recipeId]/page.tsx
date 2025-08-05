import React from "react";
import { type Recipe } from "@/types/types";
import { getRecipes } from "../page";
import RecipeCard from "@/components/share/RecipeCard";
import Link from "next/link";

const InterceptDetailRecipe = async ({
  params,
}: {
  params: Promise<{ recipeId: string }>;
}) => {
  const { recipeId } = await params;

  const recipes = await getRecipes();
  const recipe: Recipe =
    recipes && recipes.find((recipe: Recipe) => recipe.id === Number(recipeId));

  return (
    <React.Fragment>
      <main className="w-full h-screen flex justify-center items-center bg-opacity-50 ">
        <div className="px-20  py-15 border-2 border-cyan-500 rounded-2xl relative ">
          <Link className=" absolute top-2 right-3" href={"/recipes"}>
            ❌
          </Link>
          <RecipeCard {...recipe} />
        </div>
      </main>
    </React.Fragment>
  );
};

export default InterceptDetailRecipe;
