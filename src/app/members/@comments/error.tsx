"use client";

import { error } from "console";
import React from "react";

const CommentPageError = ({ error }: { error: Error }) => {
  return (
    <React.Fragment>
      <main>{error?.message} from comment error handler!</main>
    </React.Fragment>
  );
};

export default CommentPageError;
