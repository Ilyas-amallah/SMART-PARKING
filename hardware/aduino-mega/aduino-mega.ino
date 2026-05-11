#include <Keypad.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <Servo.h>

// ================= KEYPAD =================
const byte ROWS = 4;
const byte COLS = 4;

char keys[ROWS][COLS] = {
  {'1','2','3','A'},
  {'4','5','6','B'},
  {'7','8','9','C'},
  {'*','0','#','D'}
};

byte rowPins[ROWS] = {30, 31, 32, 33};
byte colPins[COLS] = {34, 35, 36, 37};

Keypad keypad = Keypad(makeKeymap(keys), rowPins, colPins, ROWS, COLS);

// ================= LCD =================
LiquidCrystal_I2C lcd(0x27, 16, 2);

// ================= SERVO =================
Servo gate;
#define SERVO_PIN        3
#define GATE_OPEN_ANGLE  90
#define GATE_CLOSE_ANGLE 0

// ================= LEDS =================
#define LED_RED   40
#define LED_GREEN 41

// ================= SENSORS =================
#define TRIG1 22
#define ECHO1 23
#define TRIG2 25
#define ECHO2 24

// ================= PASSWORD =================
String inputCode = "";

// FIX #4 — idle timeout to auto-clear partial input
unsigned long lastKeyTime = 0;
const unsigned long KEY_TIMEOUT = 15000;

// ================= GATE =================
bool gateOpen = false;
unsigned long gateTimer = 0;
const unsigned long OPEN_TIME = 5000;

// ================= COOLDOWN =================
unsigned long lastEnterTime = 0;
unsigned long lastLeaveTime = 0;
const unsigned long COOLDOWN = 5000;

// ======================================================
// DISTANCE FUNCTION
// ======================================================
int readDistance(int trig, int echo) {
  digitalWrite(trig, LOW);
  delayMicroseconds(2);
  digitalWrite(trig, HIGH);
  delayMicroseconds(10);
  digitalWrite(trig, LOW);

  long t = pulseIn(echo, HIGH, 25000);
  if (t == 0) return -1;

  return t * 0.034 / 2;
}

bool validRange(int d) {
  return (d >= 2 && d <= 6);
}

// ======================================================
// HELPER — print masked PIN on LCD line 2
// ======================================================
void printMasked() {
  lcd.setCursor(0, 1);
  lcd.print("                "); // clear line
  lcd.setCursor(0, 1);
  for (byte i = 0; i < inputCode.length(); i++) {
    lcd.print('*');
  }
}

// ======================================================
void setup() {
  Serial.begin(9600);     // debug
  Serial1.begin(9600);    // ESP communication

  lcd.init();
  lcd.backlight();
  lcd.print("Enter Code");

  gate.attach(SERVO_PIN);
  gate.write(GATE_CLOSE_ANGLE);

  pinMode(LED_RED, OUTPUT);
  pinMode(LED_GREEN, OUTPUT);

  pinMode(TRIG1, OUTPUT);
  pinMode(ECHO1, INPUT);
  pinMode(TRIG2, OUTPUT);
  pinMode(ECHO2, INPUT);

  digitalWrite(LED_RED, HIGH);
  digitalWrite(LED_GREEN, LOW);
}

// ======================================================
void loop() {

  // ================= KEYPAD =================
  char key = keypad.getKey();

  if (key) {
    lastKeyTime = millis();

    if (key == '*') {
      inputCode = "";
      lcd.clear();
      lcd.print("Cleared");
      delay(1000);
      lcd.clear();
      lcd.print("Enter Code");
      return;
    }

    if (key == '#') {

      lcd.clear();
      lcd.print("Checking...");

      Serial1.print("PIN:" + inputCode + "\n");

      bool responseReceived = false;
      unsigned long start = millis();

      while (millis() - start < 5000) {
        if (Serial1.available()) {
          String response = Serial1.readStringUntil('\n');
          response.trim();

          // ignore any debug lines from ESP, only accept valid responses
          if (response != "GRANTED" && response != "DENIED") {
            continue;
          }

          responseReceived = true;

          if (response == "GRANTED") {
            lcd.clear();
            lcd.print("Access Granted");
            gate.write(GATE_OPEN_ANGLE);
            gateOpen = true;
            gateTimer = millis();
            digitalWrite(LED_RED, LOW);
            digitalWrite(LED_GREEN, HIGH);
          } else {
            lcd.clear();
            lcd.print("Access Denied");
            delay(2000);
            lcd.clear();
            lcd.print("Enter Code");
          }

          break;
        }
      }

      // no response from ESP within 5 seconds
      if (!responseReceived) {
        lcd.clear();
        lcd.print("No Response");
        delay(2000);
        lcd.clear();
        lcd.print("Enter Code");
      }

      inputCode = "";
      return;
    }

    inputCode += key;
    printMasked();
  }

  // ================= IDLE TIMEOUT =================
  if (inputCode.length() > 0 && millis() - lastKeyTime > KEY_TIMEOUT) {
    inputCode = "";
    lcd.clear();
    lcd.print("Enter Code");
  }

  // ================= SENSORS =================
  int d1 = readDistance(TRIG1, ECHO1);
  int d2 = readDistance(TRIG2, ECHO2);

  // ================= GATE TIMER =================
  // only close if no object is detected under either sensor
  if (gateOpen && millis() - gateTimer >= OPEN_TIME) {
    if (!validRange(d1) && !validRange(d2)) {
      gate.write(GATE_CLOSE_ANGLE);
      gateOpen = false;
      digitalWrite(LED_RED, HIGH);
      digitalWrite(LED_GREEN, LOW);
      lcd.clear();
      lcd.print("Gate Closed");
      delay(1500);
      lcd.clear();
      lcd.print("Enter Code");
    }
  }

  if (validRange(d1)) {
    if (millis() - lastEnterTime > COOLDOWN) {
      Serial1.print("ENTER\n");
      Serial.println("ENTER");
      lastEnterTime = millis();
    }
  }

  if (validRange(d2)) {
    if (millis() - lastLeaveTime > COOLDOWN) {
      Serial1.print("LEAVE\n");
      Serial.println("LEAVE");
      lastLeaveTime = millis();
    }
  }

  delay(150);
}
