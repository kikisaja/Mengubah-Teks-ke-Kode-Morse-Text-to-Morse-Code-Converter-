// --- AMBIL ELEMEN DOM ---
const inputText = document.getElementById("input-text");
const morseOutput = document.getElementById("morse-output");
const btnPlay = document.getElementById("btn-play");
const btnCopy = document.getElementById("btn-copy");
const toast = document.getElementById("toast");

// Kamus Pemetaan Kode Morse Internasional
const morseMap = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.',
    'F': '..-.', 'G': '--.', 'H': '....', 'I': '..', 'J': '.---',
    'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---',
    'P': '.--.', 'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-',
    'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--',
    'Z': '--..', '0': '-----', '1': '.----', '2': '..---', '3': '...--',
    '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..',
    '9': '----.', ' ': '/'
};

// --- 1. KONVERSI TEKS KE MORSE ---
function convertToMorse() {
    const text = inputText.value.toUpperCase();
    let morseResult = "";

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (morseMap[char]) {
            morseResult += morseMap[char] + " ";
        } else {
            morseResult += "? "; // Karakter tidak dikenal
        }
    }

    morseOutput.value = morseResult.trim();
}

// --- 2. SIMULASI AUDIO WEB AUDIO API ---
let isPlaying = false;

async function playMorseAudio() {
    if (isPlaying) return;
    const morseText = morseOutput.value;
    if (!morseText) return;

    isPlaying = true;
    btnPlay.disabled = true;
    btnPlay.textContent = "Memutar...";

    // Inisialisasi AudioContext
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();

    const dotDuration = 90; // Durasi titik (ms)
    const dashDuration = dotDuration * 3; // Durasi garis (ms)
    const symbolPause = dotDuration; // Jeda antar simbol
    const letterPause = dotDuration * 3; // Jeda antar huruf

    for (let i = 0; i < morseText.length; i++) {
        const symbol = morseText[i];

        if (symbol === '.' || symbol === '-') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(600, ctx.currentTime); // Frekuensi nada 600 Hz

            osc.connect(gain);
            gain.connect(ctx.destination);

            const duration = symbol === '.' ? dotDuration / 1000 : dashDuration / 1000;

            osc.start();
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            osc.stop(ctx.currentTime + duration);

            await new Promise(r => setTimeout(r, (symbol === '.' ? dotDuration : dashDuration) + symbolPause));
        } else {
            // Jeda spasi antar kata/huruf
            await new Promise(r => setTimeout(r, letterPause));
        }
    }

    isPlaying = false;
    btnPlay.disabled = false;
    btnPlay.textContent = "🔊 Putar Audio";
}

// --- 3. SALIN KODE MORSE ---
btnCopy.addEventListener("click", () => {
    if (!morseOutput.value) return;

    navigator.clipboard.writeText(morseOutput.value).then(() => {
        toast.classList.remove("hidden");
        setTimeout(() => {
            toast.classList.add("hidden");
        }, 1800);
    });
});

// --- EVENT LISTENERS ---
inputText.addEventListener("input", convertToMorse);
btnPlay.addEventListener("click", playMorseAudio);

// Inisialisasi awal saat halaman dimuat
convertToMorse();
