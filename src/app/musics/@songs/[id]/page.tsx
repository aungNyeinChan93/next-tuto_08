import React from "react";
import { songs } from "../../songs";
import CardTwo from "@/components/share/CardTwo";

const DetailSong = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const song = songs.find((s) => s.id === Number(id));

  return (
    <React.Fragment>
      <main className="w-full h-screen flex justify-center items-center">
        {song && Object.keys(song).length > 0 ? <CardTwo {...song} /> : null}
      </main>
    </React.Fragment>
  );
};

export default DetailSong;
