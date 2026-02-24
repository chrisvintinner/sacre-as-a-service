# Sacre as a Service (SaaS) 🇨🇦

> HTTP error codes deserve proper Québécois profanity

A simple API that generates authentic Quebec sacres for HTTP error codes.

![Preview](https://congareecanyon.com/SaaS/)

**Live Demo:** [https://congareecanyon.com/SaaS/](https://congareecanyon.com/SaaS/)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/sacre` | Random sacre |
| `GET` | `/api/sacre/:code` | Sacre for specific HTTP code |
| `GET` | `/api/sacre/:code?intensity=1-4` | Control spiciness (1=mild, 4=nuclear) |
| `GET` | `/api/chain?length=n` | Generate a lorembarnak-style chain |
| `GET` | `/api/codes` | List all supported HTTP codes |

### Examples

```bash
# Get a sacre for 404
curl https://congareecanyon.com/api/sacre/404
# {"code":404,"sacre":"Câlisse de ostie de page introuvable!","english":"Not Found","intensity":2}

# Nuclear intensity
curl "https://congareecanyon.com/api/sacre/500?intensity=4"
# {"code":500,"sacre":"Tabarnak de criss..."}

# Random chain
curl "https://congareecanyon.com/api/chain?length=5"
```

## Run Locally

```bash
# Install dependencies
npm install

# Run the server
npm start
```

The API will be available at `http://localhost:3000`

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Server port |

## Intensity Levels

- **1 - Mild:** câline, tabarnouche, maudine
- **2 - Medium:** câlisse, crisse, ostie
- **3 - Spicy:** tabarnak, saint-ciboire
- **4 - Nuclear:** Full chains with extras

## Tech Stack

- Node.js
- Express.js
- CORS

## Credits

Inspired by [Lorembarnak](https://lorembarnak.com/en) and [No as a Service](https://naas.isalman.dev/no).

---

*Vive le Québec libre! ⚜️*
