const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Québécois sacres organized by intensity/euphemism level
const sacres = {
    mild: [
        'câline', 'câline de bine', 'câlique', 'tabarnouche', 'tabarouette',
        'taboire', 'christie', 'crime', 'astie', 'estique', 'batince',
        'batèche', 'calvince', 'calvinouche', 'maudine', 'mautadine',
        'torrieux', 'torvisse', 'sapristi', 'sacristi', 'mosus'
    ],
    medium: [
        'câlisse', 'tabarnane', 'tabarslaque', 'crisse', 'ostie', 
        'ciboire', 'baptême', 'calvaire', 'maudit', 'mautadit',
        'sacrament', 'viarge', 'ciarge', 'cibole', 'cibolac',
        'bâtard', 'verrat', 'boswell'
    ],
    spicy: [
        'tabarnak', 'câlisse', 'crisse', 'ostie', 'ciboire',
        'saint-ciboire', 'saint-sacrament', 'sainte-viarge',
        'enfant d\'chienne', 'maudite marde', 'mangeux d\'marde'
    ],
    connectors: ['de', 'd\'', 'de', 'de'],
    extras: [
        'bout d\'crisse', 'bout d\'viarge', 'bout d\'ciarge',
        'patente à gosse', 'viande à chien', 'Jésus Marie Joseph',
        'cul', 'marde', 'étron', 'gériboire', 'cibouleau'
    ]
};

const httpMessages = {
    400: { en: 'Bad Request', fr: 'requête de marde' },
    401: { en: 'Unauthorized', fr: 't\'as pas l\'droit icitte' },
    402: { en: 'Payment Required', fr: 'paye d\'abord' },
    403: { en: 'Forbidden', fr: 'accès interdit' },
    404: { en: 'Not Found', fr: 'page introuvable' },
    405: { en: 'Method Not Allowed', fr: 'méthode pas permise' },
    406: { en: 'Not Acceptable', fr: 'pas acceptable pantoute' },
    407: { en: 'Proxy Auth Required', fr: 'proxy veut ton mot d\'passe' },
    408: { en: 'Request Timeout', fr: 'trop long à répondre' },
    409: { en: 'Conflict', fr: 'conflit de données' },
    410: { en: 'Gone', fr: 'c\'est disparu pour de bon' },
    411: { en: 'Length Required', fr: 'dis-moé la longueur' },
    412: { en: 'Precondition Failed', fr: 'conditions pas respectées' },
    413: { en: 'Payload Too Large', fr: 'trop gros pour moi' },
    414: { en: 'URI Too Long', fr: 'URL trop longue' },
    415: { en: 'Unsupported Media', fr: 'format pas supporté' },
    416: { en: 'Range Not Satisfiable', fr: 'range pas valide' },
    417: { en: 'Expectation Failed', fr: 'attentes pas rencontrées' },
    418: { en: "I'm a Teapot", fr: 'j\'suis une théière' },
    421: { en: 'Misdirected Request', fr: 'mal dirigé' },
    422: { en: 'Unprocessable Entity', fr: 'impossible à traiter' },
    423: { en: 'Locked', fr: 'c\'est barré' },
    424: { en: 'Failed Dependency', fr: 'dépendance échouée' },
    425: { en: 'Too Early', fr: 'trop de bonne heure' },
    426: { en: 'Upgrade Required', fr: 'faut upgrader' },
    428: { en: 'Precondition Required', fr: 'précondition requise' },
    429: { en: 'Too Many Requests', fr: 'trop de demandes' },
    431: { en: 'Header Too Large', fr: 'header trop gros' },
    451: { en: 'Unavailable for Legal Reasons', fr: 'bloqué par la loi' },
    500: { en: 'Internal Server Error', fr: 'le serveur a planté' },
    501: { en: 'Not Implemented', fr: 'pas encore codé' },
    502: { en: 'Bad Gateway', fr: 'gateway de marde' },
    503: { en: 'Service Unavailable', fr: 'service pas disponible' },
    504: { en: 'Gateway Timeout', fr: 'gateway trop lent' },
    505: { en: 'HTTP Version Not Supported', fr: 'version HTTP pas supportée' },
    506: { en: 'Variant Also Negotiates', fr: 'erreur de négociation' },
    507: { en: 'Insufficient Storage', fr: 'plus d\'espace' },
    508: { en: 'Loop Detected', fr: 'boucle infinie détectée' },
    510: { en: 'Not Extended', fr: 'pas étendu' },
    511: { en: 'Network Auth Required', fr: 'authentification réseau requise' }
};

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateChain(length = 3, intensity = 2) {
    const words = [];
    const pool = intensity >= 3 ? [...sacres.spicy, ...sacres.medium] :
                 intensity === 2 ? [...sacres.medium, ...sacres.mild] :
                 sacres.mild;

    for (let i = 0; i < length; i++) {
        if (i > 0) words.push(getRandomItem(sacres.connectors));
        if (intensity >= 4 && Math.random() > 0.7) {
            words.push(getRandomItem(sacres.extras));
        } else {
            words.push(getRandomItem(pool));
        }
    }
    let result = words.join(' ');
    return result.charAt(0).toUpperCase() + result.slice(1);
}

function getSacreForCode(code, intensity = 2) {
    const httpInfo = httpMessages[code] || { en: 'Unknown Error', fr: 'erreur inconnue' };
    const sacre = generateChain(intensity + 1, intensity);
    const message = `${sacre} de ${httpInfo.fr}!`;
    return {
        code: code,
        sacre: message,
        english: httpInfo.en,
        intensity: intensity,
        chain: sacre
    };
}

// API Routes
app.get('/api/sacre', (req, res) => {
    const code = Math.floor(Math.random() * (599 - 400 + 1)) + 400;
    const intensity = parseInt(req.query.intensity) || 2;
    res.json(getSacreForCode(code, Math.min(4, Math.max(1, intensity))));
});

app.get('/api/sacre/:code', (req, res) => {
    const code = parseInt(req.params.code);
    const intensity = parseInt(req.query.intensity) || 2;
    
    if (isNaN(code) || code < 100 || code > 599) {
        return res.status(400).json({ error: 'Valid HTTP code (100-599) required' });
    }
    
    res.json(getSacreForCode(code, Math.min(4, Math.max(1, intensity))));
});

app.get('/api/chain', (req, res) => {
    const length = parseInt(req.query.length) || 3;
    const intensity = parseInt(req.query.intensity) || 2;
    res.json({
        chain: generateChain(Math.min(10, Math.max(1, length)), Math.min(4, Math.max(1, intensity))),
        length: length,
        intensity: intensity
    });
});

app.get('/api/codes', (req, res) => {
    const codes = Object.keys(httpMessages).map(code => ({
        code: parseInt(code),
        english: httpMessages[code].en,
        french: httpMessages[code].fr
    }));
    res.json({ codes });
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sacre-as-a-Service running on http://localhost:${PORT}`);
    console.log(`API Endpoints:`);
    console.log(`  GET /api/sacre              - Random sacre`);
    console.log(`  GET /api/sacre/:code        - Sacre for HTTP code`);
    console.log(`  GET /api/sacre/:code?intensity=1-4`);
    console.log(`  GET /api/chain?length=n     - Lorembarnak chain`);
});
