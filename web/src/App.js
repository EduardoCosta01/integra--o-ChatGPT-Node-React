import {useState} from 'react';

import './styles/App.css';
import './styles/reset.css';

import {makeRequest} from './api/api';
import {SideMenu} from './components/SideMenu/SideMenu';
import {ChatMessage} from './components/ChatMessage/ChatMessage';

function App() {

  const [input, setInput] = useState("");
  
  const [chatlog, setChatlog] = useState([
    {user: "gpt", message: "Olá, eu sou o ChatGPT. Como posso ajudar você hoje?"}
  ]);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      let response = await makeRequest(input);

      response = response.split("\n").map(line => 
        <p>{line}</p>)

      setChatlog([...chatlog, {
        user: "user", 
        message: input}, 
        
        {
          user: "gpt", 
          message: response
        }
      ]);
      setInput("");
    } catch (error) {
      console.error("Erro:", error);
      alert("Erro ao conectar com a API. Servidor está rodando em http://localhost:3001?");
    }
  }


  return (
    <div className="App">
      <SideMenu />
      
      <section className="chatbox">
        <div className="chat-log">
          {chatlog.map((message, index) => (
          <ChatMessage 
            key={index} 
            message={message} />
        ))}
        </div>

        <div className='chat-input-holder'>
          <form onSubmit={handleSubmit}>
            
            <input 
              className='chat-input-textarea' 
              value={input} 
              onChange={(e) => setInput(e.target.value)}
              />

          </form>
        </div>
      </section>
    </div>
  );
}

export default App;
