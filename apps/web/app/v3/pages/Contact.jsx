import SplitText from "../rb/SplitText.jsx";
import { Visit, Cta, Faq } from "./Home.jsx";

export default function Contact() {
  return (
    <div className="page">
      <div className="wrap" style={{ paddingBottom: 8 }}>
        <SplitText text="Contact" tag="h1" splitType="words" effect="rise" delay={60} textAlign="left" />
        <p className="sub">Call, message or visit. Tell us the part and the vehicle and we will confirm fit, price and availability.</p>
      </div>
      <Visit /><Cta /><Faq />
    </div>
  );
}
