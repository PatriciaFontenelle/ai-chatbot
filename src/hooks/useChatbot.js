import { useState } from "react";
import api from "../helpers/api";

const useChatbot = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = (message) => {
    const newMessages = [...messages, { text: message, sender: "user" }];
    setMessages(newMessages);

    setLoading(true);
    api
      .post(
        "v1beta/models/gemini-2.5-flash:generateContent",
        {
          contents: [
            {
              role: "user",
              parts: [{ text: message }],
            },
          ],
        },
        {
          headers: {
            "x-goog-api-key": import.meta.env.VITE_API_KEY,
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => {
        console.log("res");
        console.log(res.data.candidates[0].content.parts[0].text);
        const botMessage = res.data.candidates[0].content.parts[0].text;
        setMessages([...newMessages, { text: botMessage, sender: "bot" }]);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        console.error(err)
    });
  };
  return { messages, sendMessage, loading };
};

export default useChatbot;
