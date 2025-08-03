import React from "react";
import { Acme } from "next/font/google";
import styles from "./page.module.css";
import Card from "@/components/share/Card";
import Form from "@/components/share/Form";
interface GameDetailProps {
  params: Promise<{ id: string }>;
}

export const generateMetadata = async ({ params }: GameDetailProps) => {
  const { id } = await params;

  return {
    title: `Game - ${id}`,
  };
};

// fonts
const acmeFont = Acme({
  weight: "400",
  subsets: ["latin"],
});

const GameDetail = async ({ params }: GameDetailProps) => {
  const { id } = await params;

  return (
    <React.Fragment>
      <main
        className={`${acmeFont.className} text-6xl text-center p-5 text-green-600 font-bold w-3/4 mx-auto`}
      >
        Game -{id}
        <button className={`${styles.button}`}>Click ME</button>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 my-10 ">
          <Card />
          <Card />
          <Card />
        </div>
        <Form />
      </main>
    </React.Fragment>
  );
};

export default GameDetail;
