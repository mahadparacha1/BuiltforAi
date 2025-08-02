import { features } from "../constants";
import styles, { layout } from "../style";

const FeatureCard = ({ icon, title, content, index }) => (
  <div
    className={`flex flex-col p-6 w-[324px] h-[304px] rounded-[20px] ${
      index !== features.length - 1 ? "mb-6" : "mb-0"
    } feature-card border-solid border-[1px] border-gray-200 hover:shadow-lg transition-shadow duration-300`}
  >
    <div className="flex-1 flex flex-col ml-3">
      <div>
        <img
          src={icon}
          alt="star"
          className="w-[56px] h-[56px] object-contain mb-5 mt-3"
        />
      </div>
      <h4 className="font-Manrope font-semibold text-black text-[20px] leading-normal mb-5">
        {title}
      </h4>
      <p
        className={`font-Manrope font-light ${styles.paragraph} text-[16px] leading-[24px]`}
      >
        {content}
      </p>
    </div>
  </div>
);
const Services = () => (
  <section
    id="features"
    className={`w-screen bg-white ${styles.paddingY} flex flex-col items-center relative`}
    style={{ marginLeft: "50%", transform: "translateX(-50%)" }}
  >
    <div className="absolute z-[0] w-[80%] h-[60%] rounded-full bottom-40" />

    <div className="w-full flex flex-col items-center sm:mb-16 mb-6 relative z-[1]">
      <h2 className={`${styles.heading2} text-center`}>
        Unlock the Power
        <br />
        of Intelligent Conversations
      </h2>
      <div className="w-full md:mt-0 mt-6 flex justify-center">
        <p className={`${styles.paragraph} text-center max-w-[450px]`}>
          Explore how our AI chatbot's advanced features seamlessly adapt to
          user queries
        </p>
      </div>
    </div>

    <div className="flex flex-row justify-center w-full feedback-container relative z-[1] gap-6 flex-wrap md:flex-nowrap">
      {features.map((card, index) => (
        <FeatureCard key={card.id} {...card} index={index} />
      ))}
    </div>
  </section>
);

export default Services;
