import type { Metadata } from "next";
import Register from "@/pages/Register";

// page metadata
export const metadata: Metadata = {
  title: "Register",
  description: "",
};

// page code
const registerPage = () => {
  return <Register />;
};

export default registerPage;
