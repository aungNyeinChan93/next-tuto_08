import DetailRecipeCard from "@/components/share/DetailRecipeCard";
import React from "react";
import { getRecipes } from "../page";
import { type Recipe } from "@/types/types";
interface DetailRecipeProps {
  params: Promise<{ recipeId: string }>;
}

const DetailRecipe = async ({ params }: DetailRecipeProps) => {
  const { recipeId } = await params;
  console.log(recipeId);

  const recipes = await getRecipes();
  const recipe: Recipe =
    recipes && recipes.find((recipe: Recipe) => recipe.id === Number(recipeId));

  return (
    <React.Fragment>
      <main className="flex justify-center items-center min-h-screen my-10">
        <DetailRecipeCard {...recipe} />
      </main>
    </React.Fragment>
  );
};

export default DetailRecipe;
