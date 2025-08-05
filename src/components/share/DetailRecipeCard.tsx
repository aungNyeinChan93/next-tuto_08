/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { li, p } from "framer-motion/client";

interface DetailRecipeCardProps {
  image: string;
  instructions: string[];
  id: number | string;
  name: string;
}

const DetailRecipeCard = ({
  image,
  instructions,
  id,
  name,
}: DetailRecipeCardProps) => {
  return (
    <React.Fragment>
      <main className=" mt-[30px] min-h-screen">
        <div className="relative flex w-80 flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md">
          <div className="relative mx-4 -mt-6 h-50 overflow-hidden rounded-xl bg-blue-gray-500 bg-clip-border text-white shadow-lg shadow-blue-gray-500/40 bg-gradient-to-r from-blue-500 to-blue-600">
            <img src={image} alt="image" className=" object-cover" />
          </div>
          <div className="p-6">
            <h5 className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased">
              {name}
            </h5>
            <ul className="block font-sans text-base font-light leading-relaxed text-inherit antialiased">
              {instructions &&
                instructions?.map((i, index) => (
                  <li className="text-xs p-1" key={index}>
                    {i}
                  </li>
                ))}
            </ul>
          </div>
          <div className="p-6 pt-0">
            <Button asChild variant={"secondary"} size={"sm"}>
              <Link href={"/recipes"}>Back</Link>
            </Button>
          </div>
        </div>
      </main>
    </React.Fragment>
  );
};

export default DetailRecipeCard;
