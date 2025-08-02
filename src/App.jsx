import styles from "./style";
import {  Navbar,
  Billing,
  CardDeal,
  Clients,
  CTA,
  Footer,
  Testimonials,
  Hero,Blogs,Services} from "./components"

function App() {
  return (
<div className={`bg-primary  w-full overflow-hidden`}>
    <div className={`${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Navbar/>

      </div>
    </div>
    <div className={`bg-primary w-full ${styles.flexStart}`}>
      <div className={`${styles.boxWidth}`}>
        <Hero/>
      </div>

    </div>

        <div className={`bg-primary ${styles.flexStart} ${styles.paddingX}`}>
      <div className={`${styles.boxWidth}`}>
        <Clients/>
        <Services/>
        <Billing/>
        <CardDeal/>
        <Testimonials/>
        <Blogs/>
        <CTA/>
        <Footer/>
      </div>

    </div>
</div>

  );
}

export default App;
