import { feedback } from "../constants";
import styles from "../style";
import FeedbackCard from "./Feedback";

const Testimonials = () => (
  <section
    id="clients"
    className={`${styles.paddingY} ${styles.flexCenter} flex-col relative `}
  >
    <div className="absolute z-[0] w-[80%] h-[60%] rounded-full  bottom-40" />

    <div className="w-full flex flex-col items-center sm:mb-16 mb-6 relative z-[1]">
      <h2 className={`${styles.heading2} text-center`}>
        Discover What Users <br/> Love About Our Platform
      </h2>
      <div className="w-full md:mt-0 mt-6 flex justify-center">
        <p className={`${styles.paragraph} text-center max-w-[450px]`}>
          Everything you need to accept card payments and grow your business
          anywhere on the planet.
        </p>
      </div>
    </div>

    <div className="flex flex-wrap  justify-center w-full feedback-container relative z-[1]">
      {feedback.map((card) => (
        <FeedbackCard key={card.id} {...card} />
      ))}
    </div>
  </section>
);

export default Testimonials;
