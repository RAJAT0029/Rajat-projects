import style from "./WelcomeMessage.module.css";
const WelcomeMessage = ({todoItems}) => {
  return !todoItems.length && <p className={style.welcome}>Enjoy your day</p>
}
export default WelcomeMessage;