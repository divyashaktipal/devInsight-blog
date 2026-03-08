import React from "react";
import { NavbarDemo } from "@workspace/ui/components/navbar/Navbar";
import BlogPage from "@workspace/ui/components/blog/BlogPage";

function page() {
  return (
    <div>
      <NavbarDemo />
      <BlogPage />
    </div>
  );
}

export default page;
