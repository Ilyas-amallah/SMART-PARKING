const users = require("./users.json");
const places = require("./parking_places.json");
const parkings = require("./parkings.json");

module.exports = () => ({
  users,
  places,
  parkings
});