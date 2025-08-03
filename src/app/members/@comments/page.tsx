import React from "react";

const CommentsPage = async () => {
  //   throw new Error("erro from comments page");
  const { comments } = await fetch("https://dummyjson.com/comments").then(
    (res) => res.json()
  );

  return (
    <React.Fragment>
      <main className="w-full p-[20px] bg-slate-500">
        <h3 className="text-base text-red-600 underline underline-offset-2 decoration-amber-600">
          Comments
        </h3>
        {comments &&
          Array.isArray(comments) &&
          comments?.map((c) => (
            <div
              key={c.id}
              className="p-2 my-2 bg-slate-50 text-black text-base"
            >
              {c.body}
            </div>
          ))}
      </main>
    </React.Fragment>
  );
};

export default CommentsPage;
