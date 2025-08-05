"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

const RecipeCard = ({ image, id }: { image: string; id: number }) => {
  return (
    <React.Fragment>
      <main>
        <Link href={`/recipes/${id}`}>
          <div className="relative drop-shadow-xl w-48 h-64 overflow-hidden rounded-xl bg-[#3d3c3d]">
            <div className="absolute flex items-center justify-center text-white z-[1] opacity-90 rounded-xl inset-0.5 bg-[#323132]">
              <Image
                className=" object-fill"
                src={image}
                width={400}
                height={400}
                alt="recipe-card"
              />
            </div>
            <div className="absolute w-56 h-48 bg-white blur-[50px] -left-1/2 -top-1/2"></div>
          </div>
        </Link>
      </main>
    </React.Fragment>
  );
};

export default RecipeCard;
