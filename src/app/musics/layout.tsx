import React, { ReactNode } from "react";

interface MusicLayoutProps {
  children: ReactNode;
  sideBar: ReactNode;
  songs: ReactNode;
  player: ReactNode;
}

const MusicLayout = async ({
  children,
  sideBar,
  songs,
  player,
}: MusicLayoutProps) => {
  return (
    <React.Fragment>
      <main className=" flex ">
        <section>{sideBar}</section>
        <section className="w-full flex-1">
          <div>{songs}</div>
          <div>{player}</div>
        </section>

        <section>{children}</section>
      </main>
    </React.Fragment>
  );
};

export default MusicLayout;
