import Link from "next/link";
export default function NotFound(){return <section className="not-found"><p className="eyebrow">PAGE NOT FOUND</p><h1>This page took <em>a different route.</em></h1><p>The page you're looking for may have moved or no longer exists.</p><Link className="button button-orange" href="/">Back to home</Link></section>}
