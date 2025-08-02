import io from "socket.io-client";

// const socket = io("https://myap_name.onrender.com"); // to connect hosted server on render
const socket = io("http://localhost:5000"); // to connect with locally running Socker.io server

//----------- connection events ----------- //
// This event is triggered when the client successfully connects to the server
socket.on("connect", function () {
  console.log("connected");
});

// This event is triggered when the client disconnects from the server
socket.on("disconnect", function (message) {
  console.log("Socket disconnected from server: ", message);
});


// Handle custom errors sent from the server
socket.on("error", function (error) {
  if (error.type === "validation") {
    console.error("There was a validation error: " + error.message);
  } else if (error.type === "server") {
    console.error("Server error: " + error.message);
  } else {
    console.error("An error occurred: " + error.message);
  }
});

//----------- connection events -------------//

// to subcribe to a topic
socket.on("Test topic", function (data) {
  console.log(data);
});

// setTimeout(() => {
//     console.log("attemptimg to disconnect from server");
//     socket.close(); //force disconnect from server
// }, 3000)
