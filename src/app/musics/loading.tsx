import Loader from "@/components/share/Loader";
import React from "react";

const MusicLoading = async () => {
  return (
    <React.Fragment>
      <main className="w-full flex justify-center items-center h-screen">
        <Loader />
      </main>
    </React.Fragment>
  );
};

export default MusicLoading;
