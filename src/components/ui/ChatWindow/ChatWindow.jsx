import {
  useState,
} from "react";


import ChatMessage from "../ChatMessage/ChatMessage";
import QuickQuestions from "../QuickQuestions/QuickQuestions";


import styles from "./ChatWindow.module.css";


function ChatWindow() {

  const [messages, setMessages] = useState([
    {
      text:
        "Hola 👋 Soy ZHIRO. Puedo ayudarte a entender tus finanzas.",
      type: "ai",
    },
  ]);



  function sendMessage(question) {

    setMessages([
      ...messages,

      {
        text: question,
        type: "user",
      },

      {
        text:
          "Analizando tus datos financieros... Actualmente podrías mejorar tu capacidad de ahorro revisando tus gastos variables.",
        type: "ai",
      },

    ]);

  }



  return (
    <div className={styles.container}>


      <div className={styles.messages}>

        {
          messages.map((message, index) => (

            <ChatMessage
              key={index}
              message={message.text}
              type={message.type}
            />

          ))
        }

      </div>



      <QuickQuestions
        onSelect={sendMessage}
      />


    </div>
  );
}


export default ChatWindow;