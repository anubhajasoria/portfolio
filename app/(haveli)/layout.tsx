import HaveliView from "@/components/haveli/HaveliView";
import "./haveli/haveli.css";

// /haveli and /jaipur (the terrace) are one house. It lives here, in the layout the two pages share, so going up to the
// terrace or back down changes the address without building the house again. The pages bring only their own head tags.
export default function HaveliLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HaveliView />
      {children}
    </>
  );
}
