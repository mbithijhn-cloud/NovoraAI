const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

   function sendMessage() {

    const message = userInput.value;
    const time = getTime();
   
    if (message.trim() === "") {
        return;
    }
    chatBox.innerHTML += `
         <div class="user-message">
    <span>${message}</span>
    <div class="time">${time}</div>
 </div>
     `;
    saveChat();
    
     chatBox.innerHTML += `
     <div id="typing"class="typping">
     🤖 Novora AI is typing...
     </div>
     `;
    let reply = "I'm still learning. Can you ask me something else?";

    if (message.toLowerCase() === "hello") {
        reply = "Hello! Welcome to Novora AI 👋";
    }
    else if (message.toLowerCase() === "how are you") {
        reply = "I'm doing great! Thanks for asking 😊";
    }
    else if (message.toLowerCase() === "bye") {
        reply = "Goodbye! Have an amazing day 👋";
    }
     else if (message.toLowerCase()=== "who are you") {reply= "I am Novora AI, your intelligent assistant built by sir john";}

     else if(message.toLowerCase()=== "thank you") {reply= "You are welcome!😊"}

chatBox.scrollTop = chatBox.scrollHeight;

setTimeout(function () {

    document.getElementById("typing").remove();

    chatBox.innerHTML += `
     <div class="bot-message">
    <span>${reply}</span>
    <div class="time">${time}</div>
</div> 
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

}, 1000);
     userInput.value = "";

     userInput.focus();



    chatBox.scrollTop = chatBox.scrollHeight;
}
function getTime() {

    const now = new Date();

    return now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}
function saveChat() {
    localStorage.setItem("novoraChat", chatBox.innerHTML);
}
const savedChat = localStorage.getItem("novoraChat");

if (savedChat) {
    chatBox.innerHTML = savedChat;
}