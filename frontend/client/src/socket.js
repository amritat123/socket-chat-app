import {io} from "socket.io-client"

// Backend connection-
const socket = io("http://localhost:5173");

export default socket