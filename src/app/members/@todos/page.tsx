import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const TodoPage = async () => {
  return (
    <React.Fragment>
      <main className="w-full min-h-screen bg-red-200 p-10 text-black">
        <Button asChild variant={"destructive"} className="my-2 ">
          <Link href={"/members/quotes"}>Go to Quotes</Link>
        </Button>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum
          doloribus, exercitationem enim culpa error provident consequuntur
          expedita sunt, tempore deserunt molestiae distinctio in at luptatibus
          at voluptas quasi natus, et numquam consequatur quis, minus corrupti
          mollitia ullam animi earum soluta sed molestias. Necessitatibus vero
          aperiam architecto velit ducimus nam possimus iusto id itaque
          excepturi? Dolorem provident reiciendis quia, aperiam soluta sed quod
          ipsa ipsum eligendi tempore illum quaerat placeat aliquid, quam,
          labore porro necessitatibus molestias magnam voluptate! Quibusdam
          repellendus dolore harum, deserunt omnis quo magni. Asperiores porro
          accusamus nihil.
        </p>
      </main>
    </React.Fragment>
  );
};

export default TodoPage;
