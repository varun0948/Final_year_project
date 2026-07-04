import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import "./Layout.css";

function Layout(props) {
  return (
    <>
      <Navbar />

      <main className="layout">{props.children}</main>

      <Footer />
    </>
  );
}

export default Layout;
