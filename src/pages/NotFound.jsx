import Cat from "../components/Cat";

export default function NotFound() {
  return (
    <section className="wb-lost">
      <div className="cat-black">
        <Cat pose="sleep" />
      </div>
      <h1>Nothing here but a nap.</h1>
      <p className="wb-sub">This page doesn’t exist.</p>
      <a className="wb-get" href="/">
        Go to the home page
      </a>
    </section>
  );
}
