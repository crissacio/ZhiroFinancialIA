import styles from "./ChatMessage.module.css";


function ChatMessage({
  message,
  type,
}) {

  return (
    <div
      className={
        type === "user"
          ? styles.user
          : styles.ai
      }
    >

      <p>
        {message}
      </p>

    </div>
  );
}


export default ChatMessage;