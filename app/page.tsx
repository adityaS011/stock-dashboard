import { redirect } from "next/navigation";

const defaultPage = () => {
  redirect("/home");
};

export default defaultPage;

