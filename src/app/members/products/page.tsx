import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const ProductPage = async () => {
  return (
    <React.Fragment>
      <main>
        ProductPage
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti quia
          animi minus iste eaque explicabo totam obcaecati fugiat accusamus
          magni aut ex natus, itaque qui quae facilis ut? Consequatur, beatae.
        </p>
        <Button asChild>
          <Link href={"/members"}>Go to Members</Link>
        </Button>
      </main>
    </React.Fragment>
  );
};

export default ProductPage;
