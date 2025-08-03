"use client";

import React from "react";

const MemberError = ({ error }: { error: Error }) => {
  return (
    <React.Fragment>
      <main className="p-4 rounded-2xl bg-gray-600">{error?.message}</main>
    </React.Fragment>
  );
};

export default MemberError;
