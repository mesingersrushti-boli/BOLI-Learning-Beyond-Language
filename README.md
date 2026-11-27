# BOLI — Learning Beyond Language

**Your language. Your voice. Your learning.**

BOLI is a voice-first learning companion prototype for students. It demonstrates a simple learning flow: ask a school question, receive a student-friendly explanation, listen to it, and try a quick quiz.

## Prototype features

- Simple, responsive student interface
- Type a question or use browser speech recognition where supported
- English, Hindi and Marathi sample explanations for selected science topics
- Text-to-speech playback using the browser
- Short topic quizzes with feedback
- No API key required

## Included sample topics

- Plants and sunlight / photosynthesis
- Evaporation
- Water cycle
- Gravity
- Heart and blood circulation

This is an early prototype with curated sample content, not a full AI tutor. Questions outside the included topics receive a clear prototype-limit message.

## Run with Docker

Install Docker Desktop, then from this project folder run:

```bash
docker compose up --build
```

Open **http://localhost:3000** in your browser.

To stop the app, press `Ctrl+C`, or run:

```bash
docker compose down
```

## Run without Docker

If Python 3 is installed, open a terminal in this folder and run:

```bash
python -m http.server 3000
```

Then open **http://localhost:3000**.

## Voice support

Speech recognition depends on the browser, operating system, microphone permission and language availability. Chrome or Edge may support it on compatible devices. The app remains usable by typing if speech recognition is unavailable.

## Dependencies

- Python 3 for the simple static web server in Docker
- Browser speech recognition and speech synthesis where available
- Google Fonts is used for optional typography; system fonts are fallback

The app does not require an OpenAI, Google AI or other secret API key to start.

## Files

- `index.html` — app structure
- `styles.css` — responsive visual design
- `app.js` — sample learning content, voice controls and quiz logic
- `Dockerfile` — container setup
- `docker-compose.yml` — one-command startup
- `.env.example` — environment variable placeholder file

## Next development steps

1. Add more curriculum-aligned lessons and quizzes.
2. Improve speech recognition language selection and error handling.
3. Connect a safe AI explanation service if credentials and hosting are available.
4. Test with students and teachers in a small pilot.
