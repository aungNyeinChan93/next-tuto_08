"use client";

import React from "react";

const MusicError = ({ error }: { error: Error }) => {
  return (
    <React.Fragment>
      <main>{error?.message}</main>
    </React.Fragment>
  );
};

export default MusicError;
