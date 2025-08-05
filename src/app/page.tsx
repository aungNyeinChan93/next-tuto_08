import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
// import { Globe } from "@/components/magicui/globe";
const Home = async () => {
  return (
    <React.Fragment>
      <main className="flex justify-center items-center h-screen gap-3 ">
        <Button variant={"outline"} className="bg-cyan-300">
          <Link href={"/musics"}>Musics</Link>
        </Button>

        <Button variant={"destructive"}>
          <Link href={"/interceptionTest"}>Test</Link>
        </Button>

        <Button variant={"destructive"}>
          <Link href={"/interceptionTest/child"}>Child</Link>
        </Button>

        {/* <Globe /> */}
      </main>
    </React.Fragment>
  );
};

export default Home;
