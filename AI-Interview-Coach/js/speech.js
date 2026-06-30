class SpeechHelper {
  constructor({ lang = "en-IN", onResult, onEnd, onStart, onError } = {}) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.supported = !!SR;
    this.lang = lang;
    this.isListening = false;
    this.finalTranscript = "";
    this.onResult = onResult || (() => {});
    this.onEnd = onEnd || (() => {});
    this.onStart = onStart || (() => {});
    this.onError = onError || (() => {});

    if (this.supported) {
      this.recognition = new SR();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = lang;

      this.recognition.onresult = (event) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            this.finalTranscript += transcript + " ";
          } else {
            interim += transcript;
          }
        }
        this.onResult(this.finalTranscript, interim);
      };
      this.recognition.onstart = () => { this.isListening = true; this.onStart(); };
      this.recognition.onend = () => { this.isListening = false; this.onEnd(); };
      this.recognition.onerror = (e) => { this.onError(e); };
    }
  }

  start() {
    if (!this.supported) return;
    this.finalTranscript = "";
    try { this.recognition.start(); } catch (e) { /* already started */ }
  }

  stop() {
    if (!this.supported) return;
    this.recognition.stop();
  }

  setLang(lang) {
    this.lang = lang;
    if (this.recognition) this.recognition.lang = lang;
  }

  static speak(text, lang = "en-IN") {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = 0.98;
    utter.pitch = 1;
    window.speechSynthesis.speak(utter);
  }
}
