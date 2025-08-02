import styles, {layout} from "../style"
import { card } from "../assets"
import Button from "./Button"
const CardDeal = () =>  (
<section className={layout.section}>
  <div className={layout.sectionInfo}>
  <h2 className="font-Manrope font-normal xs:text-[48px] text-[40px] text-black xs:leading-[76.8px] leading-[66.8px] w-full">
    Explore Our Trending Prompts and Easily Elevate Your Conversations
  </h2>
  <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
  arcu enim sed massa etiam. Mauris eu adipiscing ultrices ametodio aenean neque. Fusce ipsum orci rhoncus aliporttitor integer platea placerat.
  Donec eu est non lacus lacinia semper. Donec eu est non lacus lacinia.
  </p>
  <Button styles="mt-10" />
  </div>
  <div className={layout.sectionImg}>
    <img src={card} alt="card" className="w-[100%] h-[100%] relative" />

  </div>
</section> 
 )


export default CardDeal