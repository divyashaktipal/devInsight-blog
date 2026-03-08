import React from "react";
import BlogPage from "@workspace/ui/components/blog/BlogPage";
import { NavbarDemo } from "@workspace/ui/components/navbar/Navbar";

function page() {
  return (
    <>
      <NavbarDemo />
      <BlogPage />
    </>
  );
}

export default page;
