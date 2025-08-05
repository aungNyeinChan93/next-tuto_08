import Link from "next/link";
import React from "react";

const InterceptionPage = async () => {
  return (
    <React.Fragment>
      <main>InterceptionPage</main>
      <button>
        <Link href={"/interceptionTest/child"}>Child</Link>
      </button>
    </React.Fragment>
  );
};

export default InterceptionPage;
