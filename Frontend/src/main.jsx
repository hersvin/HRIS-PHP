import Header from "./layouts/header";
import Sidebar from "./layouts/sidebar";
import "./App.css";

export default function LandingDashboard(props) {
  // console.log(props.comps)
  return (
    <>
      {/* dashnoaard layouts here */}
      <div className={`app`}>
        <Header />
        <div className="_container">
          <Sidebar />

          {props.comps}
        </div>
      </div>
    </>
  );
}
