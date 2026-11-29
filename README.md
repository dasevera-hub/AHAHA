# Birthday for Robert 🎂

Static site (HTML/CSS/JS) + ESP32-S3 TFT sketch. Both read the same `birthday.json` and use the same palette.

## Files
- `index.html`, `style.css`, `script.js` – 240×320 greeting card, scaled to any screen. Tap to switch screens (auto-switches every 6 s).
- `birthday.json` – text and colors. Edit this once; the website and the TFT both update.
- `../birthday_tft.ino` – Arduino sketch (not part of the website; keep it out of the repo or in a subfolder).

## Publish on GitHub Pages
1. Create a public repository named `birthday-robert` on github.com.
2. Upload `index.html`, `style.css`, `script.js`, `birthday.json`, `README.md` to the repository root.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After about a minute the site is live at `https://YOUR-USERNAME.github.io/birthday-robert/`.
5. The JSON is at `https://YOUR-USERNAME.github.io/birthday-robert/birthday.json`.

## ESP32-S3 setup
1. Arduino IDE → Boards Manager → install **esp32 by Espressif**. Board: **ESP32S3 Dev Module**, Flash 16MB, PSRAM **OPI PSRAM**.
2. Library Manager → install **TFT_eSPI** and **ArduinoJson 7.x**.
3. Edit `TFT_eSPI/User_Setup.h` for your wiring. Typical 2.8" 240×320 modules use the ILI9341 driver (use ST7789 if yours is that):
   ```
   #define ILI9341_DRIVER
   #define TFT_WIDTH 240
   #define TFT_HEIGHT 320
   #define TFT_MOSI 11
   #define TFT_SCLK 12
   #define TFT_MISO 13
   #define TFT_CS   10
   #define TFT_DC   14
   #define TFT_RST  21
   #define LOAD_FONT4
   #define SPI_FREQUENCY 40000000
   ```
   Change the pin numbers to match how you wired the display. Also connect BL/LED to 3.3V.
4. Open `birthday_tft.ino`, set `WIFI_SSID`, `WIFI_PASS` and `JSON_URL`, then upload.

Emoji can't be drawn by the TFT font, so the sketch removes the 🎂 from the text and draws a small cake icon next to the name instead.
GitHub Pages is HTTPS-only; the sketch uses `setInsecure()` (no certificate check), which is fine for a public greeting file.
