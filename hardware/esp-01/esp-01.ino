#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>
#include <ESP8266WebServer.h>
#include <EEPROM.h>

const char* ssid = "ilyas";
const char* password = "00000000";

// ================= SINGLE WEB SERVER =================
ESP8266WebServer webServer(80);

// ================= BASE URL =================
String baseURL = "http://192.168.91.176:8000";
String serverURL;
String pinURL;

// ================= STATE =================
String lastMessage = "No data yet";
String pendingMessage = "";

// ================= ANTI SPAM =================
String lastSent = "";
unsigned long lastSendTime = 0;
const unsigned long SEND_COOLDOWN = 1200;

// ======================================================
// BUILD URLS
// ======================================================
void updateURLs() {
  serverURL = baseURL + "/api/sensor";
  pinURL    = baseURL + "/api/check-pin";
}

// ======================================================
// EEPROM SAVE / LOAD
// ======================================================
void saveBaseURL() {
  EEPROM.begin(512);

  for (int i = 0; i < baseURL.length(); i++) {
    EEPROM.write(i, baseURL[i]);
  }
  EEPROM.write(baseURL.length(), '\0');

  EEPROM.commit();
}

void loadBaseURL() {
  EEPROM.begin(512);

  baseURL = "";
  char c;

  for (int i = 0; i < 200; i++) {
    c = EEPROM.read(i);
    if (c == '\0') break;
    baseURL += c;
  }

  if (baseURL.length() < 5) {
    baseURL = "http://192.168.91.176:8000";
  }

  updateURLs();
}

// ======================================================
// WEB PAGE (BASE URL INPUT)
// ======================================================
void handleRoot() {

  String html = "<html><body style='font-family:Arial;text-align:center;'>";

  html += "<h2>ESP BASE URL CONFIG</h2>";

  html += "<p><b>Current Base URL:</b></p>";
  html += "<h3>" + baseURL + "</h3>";

  html += "<form action='/set' method='GET'>";
  html += "<input name='url' value='" + baseURL + "' style='width:300px'><br><br>";
  html += "<input type='submit' value='Save'>";
  html += "</form>";

  html += "</body></html>";

  webServer.send(200, "text/html", html);
}

// ======================================================
void handleSave() {

  if (webServer.hasArg("url")) {
    baseURL = webServer.arg("url");
    saveBaseURL();
    updateURLs();
  }

  webServer.send(200, "text/html", "Saved! Restart ESP");
}

// ======================================================
// BACKEND PIN CHECK
// ======================================================
String checkPINBackend(String pin) {

  if (WiFi.status() != WL_CONNECTED) return "FAIL";

  WiFiClient client;
  HTTPClient http;

  http.begin(client, pinURL);
  http.addHeader("Content-Type", "application/json");

  String json = "{\"pin\":\"" + pin + "\"}";

  int code = http.POST(json);
  String response = http.getString();

  http.end();

  if (code > 0 && response.indexOf("OK") >= 0) {
    return "OK";
  }

  return "FAIL";
}

// ======================================================
void handlePIN(String msg) {

  String pin = msg.substring(4);
  pin.trim();

  String result = checkPINBackend(pin);

  Serial.println(result == "OK" ? "GRANTED" : "DENIED");
}

// ======================================================
void setup() {

  Serial.begin(9600);

  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
  }

  Serial.println("\nWiFi connected!");
  Serial.println(WiFi.localIP());

  loadBaseURL();

  // web routes
  webServer.on("/", handleRoot);
  webServer.on("/set", handleSave);

  webServer.begin();
}

// ======================================================
void loop() {

  webServer.handleClient();

  // ================= SERIAL FROM ARDUINO =================
  if (Serial.available()) {

    String msg = Serial.readStringUntil('\n');
    msg.trim();

    if (msg.length() > 0) {

      lastMessage = msg;
      pendingMessage = msg;

      Serial.println("RX: " + msg);

      if (msg.startsWith("PIN:")) {
        handlePIN(msg);
        pendingMessage = "";
      }
    }
  }

  // ================= SEND TO BACKEND =================
  if (pendingMessage != "") {

    unsigned long now = millis();

    if (pendingMessage != lastSent || (now - lastSendTime > SEND_COOLDOWN)) {

      WiFiClient client;
      HTTPClient http;

      http.begin(client, serverURL);
      http.addHeader("Content-Type", "application/json");

      String json = "{";
      json += "\"parking_id\":1,";
      json += "\"status\":\"" + pendingMessage + "\"";
      json += "}";

      int code = http.POST(json);
      http.end();

      if (code > 0) {
        lastSent = pendingMessage;
        lastSendTime = now;
      }
    }

    pendingMessage = "";
  }
}