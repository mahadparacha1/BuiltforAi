import { blogs } from "../constants";
import styles from "../style";
import Blog from "./Blog";

const Blogs = () => (
  <section
    id="blogs"
    className={`${styles.paddingY} ${styles.flexCenter} flex-col relative `}
  >
    <div className="absolute z-[0] w-[100%] h-[60%] rounded-full  bottom-40" />

    <div className="w-full flex flex-col items-center sm:mb-16 mb-6 relative z-[1]">
      <h2 className={`${styles.heading2} text-center`}>
        Everything You Need
        <br />
        to Know to Get Started
      </h2>
      <div className="w-full md:mt-0 mt-6 flex justify-center">
        <p className={`${styles.paragraph} text-center max-w-[450px]`}>
          Discover the essential knowledge and practical insights necessary
        </p>
      </div>
    </div>

    <div className="flex flex-wrap gap-x-[20px]  justify-center w-full feedback-container relative z-[1]">
      {blogs.map((blog) => (
        <Blog key={blog.id} {...blog} />
      ))}
    </div>
  </section>
);

export default Blogs;
