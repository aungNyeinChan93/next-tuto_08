import { div } from "framer-motion/client";
import React from "react";

const Member = async () => {
  //   throw new Error("testing error");

  await new Promise((resolve) =>
    setTimeout(() => {
      resolve("this is loading...");
    }, 5000)
  );

  const { users } = await fetch("https://dummyjson.com/users").then((res) =>
    res.json()
  );

  return (
    <React.Fragment>
      <main className="w-full min-h-screen bg-green-300 p-10">
        <h3 className="text-lg text-red-600 underline underline-offset-2 decoration-cyan-400 font-semibold">
          Members
        </h3>
        {users &&
          Array.isArray(users) &&
          users?.map((user) => (
            <div
              key={user.id}
              className="p-2 my-2 bg-slate-800 text-white text-base rounded-2xl"
            >
              {user.username}
            </div>
          ))}
      </main>
    </React.Fragment>
  );
};

export default Member;
