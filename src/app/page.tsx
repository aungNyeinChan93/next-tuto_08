import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Globe } from "@/components/magicui/globe";
const Home = async () => {
  return (
    <React.Fragment>
      <main className="flex justify-center items-center h-screen">
        <Button variant={"destructive"}>
          <Link href={"/games"}>Welcome to Home</Link>
        </Button>

        <Button className="ms-2" variant={"link"}>
          Hi
        </Button>
        <Globe />
      </main>
    </React.Fragment>
  );
};

export default Home;
