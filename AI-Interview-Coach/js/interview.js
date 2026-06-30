(function () {
  const setup = Utils.loadSession("interviewSetup", { role: "developer", language: "en-IN" });
  const questions = Utils.loadSession("interviewQuestions", []);
  let results = Utils.loadSession("interviewResults", []);
  let qIndex = 0;
  let recording = false;
  let startTime = null;
  let timerInterval = null;
  let totalElapsed = 0;

  const els = {
    roleBadge: document.getElementById("roleBadge"),
    qCounter: document.getElementById("qCounter"),
    progressFill: document.getElementById("progressFill"),
    elapsedTime: document.getElementById("elapsedTime"),
    qTimerValue: document.getElementById("qTimerValue"),
    qCategory: document.getElementById("qCategory"),
    questionText: document.getElementById("questionText"),
    speakBtn: document.getElementById("speakBtn"),
    waveform: document.getElementById("waveform"),
    recIndicator: document.getElementById("recIndicator"),
    transcriptBox: document.getElementById("transcriptBox"),
    recordBtn: document.getElementById("recordBtn"),
    nextBtn: document.getElementById("nextBtn"),
    micWarning: document.getElementById("micWarning"),
    manualInput: document.getElementById("manualInput")
  };

  const TIME_LIMIT = { easy: 75, medium: 90, hard: 120 }[setup.difficulty] || 90;
  let qTimerInterval = null;
  let qTimeLeft = TIME_LIMIT;

  els.roleBadge.textContent = (ROLE_META[setup.role] || {}).label || "Interview";

  if (questions.length === 0) {
    window.location.href = "index.html";
    return;
  }

  // ---- Global timer ----
  function startGlobalTimer() {
    timerInterval = setInterval(() => {
      totalElapsed++;
      els.elapsedTime.textContent = Utils.formatTime(totalElapsed);
    }, 1000);
  }

  // ---- Per-question countdown timer ----
  function resetQuestionTimer() {
    clearInterval(qTimerInterval);
    qTimeLeft = TIME_LIMIT;
    renderQTimer();
    qTimerInterval = setInterval(() => {
      qTimeLeft--;
      renderQTimer();
      if (qTimeLeft <= 0) {
        clearInterval(qTimerInterval);
        if (speech.isListening) speech.stop();
        els.nextBtn.disabled = false;
        els.nextBtn.textContent = qIndex === questions.length - 1 ? "Finish Interview →" : "Time's up — Next →";
      }
    }, 1000);
  }

  function renderQTimer() {
    els.qTimerValue.textContent = Utils.formatTime(Math.max(qTimeLeft, 0));
    els.qTimerValue.classList.toggle("warning", qTimeLeft <= 20 && qTimeLeft > 10);
    els.qTimerValue.classList.toggle("danger", qTimeLeft <= 10);
  }

  // ---- Speech setup ----
  let answerStartTime = null;
  const speech = new SpeechHelper({
    lang: setup.language || "en-IN",
    onResult: (final, interim) => {
      els.transcriptBox.innerHTML = (final + interim).trim()
        ? `<span>${final}</span><span style="color:var(--text-dim)">${interim}</span>`
        : `<span style="color:var(--text-dim)">Listening…</span>`;
    },
    onStart: () => {
      recording = true;
      answerStartTime = Date.now();
      els.waveform.classList.remove("idle");
      els.recIndicator.style.display = "flex";
      els.recordBtn.textContent = "⏹ Stop Recording";
    },
    onEnd: () => {
      recording = false;
      els.waveform.classList.add("idle");
      els.recIndicator.style.display = "none";
      els.recordBtn.textContent = "🎤 Start Recording";
      els.nextBtn.disabled = false;
    },
    onError: () => {
      recording = false;
      els.waveform.classList.add("idle");
      els.recIndicator.style.display = "none";
      els.recordBtn.textContent = "🎤 Start Recording";
    }
  });

  if (!speech.supported) {
    els.micWarning.style.display = "block";
    els.recordBtn.disabled = true;
    els.manualInput.style.display = "block";
  }

  function currentQuestion() {
    return questions[qIndex];
  }

  function loadQuestion() {
    const q = currentQuestion();
    els.qCounter.textContent = `Question ${qIndex + 1} of ${questions.length}`;
    els.progressFill.style.width = `${(qIndex / questions.length) * 100}%`;
    els.qCategory.textContent = q.cat;
    els.questionText.textContent = q.q;
    els.transcriptBox.innerHTML = `<span style="color:var(--text-dim)">Your spoken answer will appear here…</span>`;
    els.manualInput.value = "";
    els.nextBtn.disabled = true;
    els.nextBtn.textContent = qIndex === questions.length - 1 ? "Finish Interview →" : "Next Question →";
    speech.finalTranscript = "";
    resetQuestionTimer();
  }

  els.speakBtn.addEventListener("click", () => {
    SpeechHelper.speak(currentQuestion().q, setup.language || "en-IN");
  });

  els.recordBtn.addEventListener("click", () => {
    if (recording) {
      speech.stop();
    } else {
      speech.start();
    }
  });

  els.manualInput.addEventListener("input", () => {
    if (els.manualInput.value.trim()) els.nextBtn.disabled = false;
  });

  els.nextBtn.addEventListener("click", async () => {
    const q = currentQuestion();
    const transcript = speech.supported ? speech.finalTranscript : els.manualInput.value;
    const duration = answerStartTime ? (Date.now() - answerStartTime) / 1000 : Utils.wordCount(transcript) / 2;

    if (speech.isListening) speech.stop();
    clearInterval(qTimerInterval);

    const originalLabel = els.nextBtn.textContent;
    els.nextBtn.disabled = true;
    els.nextBtn.innerHTML = `<span class="loader"></span> Scoring…`;

    const result = await aiEvaluateAnswer(q, transcript, duration || 8);
    results.push(result);
    Utils.saveSession("interviewResults", results);

    if (qIndex < questions.length - 1) {
      qIndex++;
      loadQuestion();
    } else {
      clearInterval(timerInterval);
      Utils.saveSession("interviewTotalTime", totalElapsed);
      window.location.href = "result.html";
    }
  });

  loadQuestion();
  startGlobalTimer();
})();
