import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="tool wrap">
        <div className="tool-heading">
          <div className="kicker">404</div>
          <h1 className="display">Page not found.</h1>
          <Link className="pill dark" to="/home">
            Return home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
