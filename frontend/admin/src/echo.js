import Echo from "laravel-echo";
import Pusher from "pusher-js";

window.Pusher = Pusher;

const echo = new Echo({
  broadcaster: "reverb",
  key: "aklfx11ofwrdmzxyu0iv",

  wsHost: "192.168.213.176",
  wsPort: 8080,

  forceTLS: false,
  disableStats: true,

  enabledTransports: ["ws"],

});

export default echo;