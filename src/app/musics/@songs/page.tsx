import React from "react";
import { songs } from "../songs";
import MusicCard from "@/components/share/MusicCard";

const Songs = async () => {
  await new Promise((resolve) =>
    setTimeout(() => {
      resolve("loading . . .");
    }, 500)
  );
  return (
    <React.Fragment>
      <main className="w-full  bg-slate-200 p-4 h-1/1">
        <h3 className="text-2xl underline underline-offset-8 font-bold decoration-4 p-2 font-mono decoration-red-600">
          Song Collections
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 my-3">
          {songs &&
            Array.isArray(songs) &&
            songs?.map((song) => {
              return <MusicCard key={song.id} {...song} />;
            })}
        </div>
      </main>
    </React.Fragment>
  );
};

export default Songs;
