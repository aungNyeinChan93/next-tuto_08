import React, { ReactNode } from "react";

interface MemberLayoutProps {
  children: ReactNode;
  comments: ReactNode;
  todos: ReactNode;
}

const MemberLayout = async ({
  children,
  comments,
  todos,
}: MemberLayoutProps) => {
  return (
    <React.Fragment>
      <main className="flex flex-col p-10 ">
        <h3 className="text-2xl font-bold underline underline-offset-4 decoration-amber-600">
          Team
        </h3>
        <div className="flex flex-col sm:flex-row gap-2 ">
          <section className="w-full min-h-screen">{children}</section>
          <section className="w-full ">{comments}</section>
          <section className="w-full ">{todos}</section>
        </div>
      </main>
    </React.Fragment>
  );
};

export default MemberLayout;
