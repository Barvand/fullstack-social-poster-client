import Posts from "./components/posts/posts";
import Share from "./components/posts/Share";

export default function Home() {
  return (
    <div className="items-center justify-items-center p-8 pb-20 gap-16 sm:p-20">
      <Share />
      <Posts />
    </div>
  );
}
