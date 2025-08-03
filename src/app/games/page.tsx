import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: {
    absolute: "Games Page",
  },
  description: "This is Games Page",
};

const GamesPage = async () => {
  return (
    <React.Fragment>
      <main>Game Page</main>
    </React.Fragment>
  );
};

export default GamesPage;
