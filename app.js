// BOLI student prototype: browser voice + curated concept explanations.
const questionInput = document.querySelector("#question");
const languageSelect = document.querySelector("#language");
const micButton = document.querySelector("#mic-button");
const micLabel = document.querySelector("#mic-label");
const askButton = document.querySelector("#ask-button");
const answerCard = document.querySelector("#answer-card");
const answerTitle = document.querySelector("#answer-title");
const answerText = document.querySelector("#answer-text");
const keyIdea = document.querySelector("#key-idea");
const readButton = document.querySelector("#read-button");
const quizButton = document.querySelector("#quiz-button");
const clearButton = document.querySelector("#clear-button");
const quizCard = document.querySelector("#quiz-card");
const quizQuestion = document.querySelector("#quiz-question");
const quizOptions = document.querySelector("#quiz-options");
const quizFeedback = document.querySelector("#quiz-feedback");
const voiceSupport = document.querySelector("#voice-support");

const lessons = [
  {
    keys: ["plant", "sunlight", "photosynthesis", "plants need light"],
    title: "Why plants need sunlight",
    explanation: {
      "en-IN": "Plants use sunlight to make their own food in a process called photosynthesis. Their leaves take in sunlight, water and carbon dioxide. The plant makes sugar for energy and releases oxygen. Think of sunlight as the energy that helps a plant prepare its food.",
      "hi-IN": "पौधे सूर्य के प्रकाश की मदद से अपना भोजन बनाते हैं। इस प्रक्रिया को प्रकाश संश्लेषण कहते हैं। पत्तियाँ सूर्य का प्रकाश, पानी और कार्बन डाइऑक्साइड का उपयोग करती हैं। इससे पौधे को ऊर्जा मिलती है और ऑक्सीजन निकलती है।",
      "mr-IN": "वनस्पती सूर्यप्रकाशाच्या मदतीने स्वतःचे अन्न तयार करतात. या प्रक्रियेला प्रकाशसंश्लेषण म्हणतात. पाने सूर्यप्रकाश, पाणी आणि कार्बन डायऑक्साइड वापरतात. त्यामुळे वनस्पतीला ऊर्जा मिळते आणि ऑक्सिजन बाहेर सोडला जातो."
    },
    key: {
      "en-IN": "Key idea: Sunlight provides energy for photosynthesis.",
      "hi-IN": "मुख्य बात: प्रकाश संश्लेषण के लिए सूर्यप्रकाश ऊर्जा देता है।",
      "mr-IN": "मुख्य मुद्दा: प्रकाशसंश्लेषणासाठी सूर्यप्रकाश ऊर्जा देतो."
    },
    quiz: { q: "What does sunlight provide to plants?", options: ["Energy", "Soil", "Seeds", "Only water"], correct: 0 }
  },
  {
    keys: ["evaporation", "evaporate", "water becomes vapour", "water vapor"],
    title: "What is evaporation?",
    explanation: {
      "en-IN": "Evaporation is the change of a liquid into a gas from its surface. For example, a puddle slowly dries when water changes into water vapour and mixes with the air. Heat often makes evaporation happen faster.",
      "hi-IN": "वाष्पीकरण वह प्रक्रिया है जिसमें तरल पदार्थ अपनी सतह से गैस में बदलता है। जैसे धूप में पानी का छोटा गड्ढा धीरे-धीरे सूख जाता है क्योंकि पानी जलवाष्प बनकर हवा में मिल जाता है। गर्मी से यह प्रक्रिया तेज हो सकती है।",
      "mr-IN": "बाष्पीभवन म्हणजे द्रवाचे त्याच्या पृष्ठभागावरून वायूमध्ये रूपांतर होणे. उदाहरणार्थ, उन्हात पाण्याचे डबके हळूहळू सुकते कारण पाणी वाफ बनून हवेत मिसळते. उष्णतेमुळे ही प्रक्रिया जलद होऊ शकते."
    },
    key: {
      "en-IN": "Key idea: Evaporation changes liquid water into water vapour.",
      "hi-IN": "मुख्य बात: वाष्पीकरण में तरल पानी जलवाष्प बनता है।",
      "mr-IN": "मुख्य मुद्दा: बाष्पीभवनात द्रव पाणी वाफ बनते."
    },
    quiz: { q: "During evaporation, a liquid changes into…", options: ["A solid", "A gas", "A new liquid", "A metal"], correct: 1 }
  },
  {
    keys: ["water cycle", "cycle of water", "rain", "condensation"],
    title: "The water cycle",
    explanation: {
      "en-IN": "The water cycle is the continuous movement of water around Earth. Sunlight warms water and causes evaporation. Water vapour cools and forms tiny droplets in clouds; this is condensation. When droplets become heavy, water falls as precipitation, such as rain. It collects and the cycle continues.",
      "hi-IN": "जल चक्र पृथ्वी पर पानी के लगातार घूमने की प्रक्रिया है। सूर्य की गर्मी से पानी वाष्प बनता है। ठंडा होकर जलवाष्प बादलों में छोटी बूंदें बनाता है; इसे संघनन कहते हैं। बूंदें भारी होने पर वर्षा होती है। पानी फिर इकट्ठा होता है और चक्र चलता रहता है।",
      "mr-IN": "जलचक्र म्हणजे पृथ्वीवरील पाण्याची सतत चालणारी हालचाल. सूर्याच्या उष्णतेमुळे पाण्याचे बाष्पीभवन होते. वाफ थंड होऊन ढगांमध्ये लहान थेंब तयार होतात; याला संघनन म्हणतात. थेंब जड झाल्यावर पाऊस पडतो. पाणी पुन्हा साचते आणि चक्र सुरू राहते."
    },
    key: {
      "en-IN": "Key idea: Evaporation, condensation and precipitation keep water moving.",
      "hi-IN": "मुख्य बात: वाष्पीकरण, संघनन और वर्षा जल चक्र को चलाते हैं।",
      "mr-IN": "मुख्य मुद्दा: बाष्पीभवन, संघनन आणि पर्जन्य जलचक्र चालू ठेवतात."
    },
    quiz: { q: "What is the process called when water vapour cools into droplets?", options: ["Melting", "Condensation", "Evaporation", "Freezing"], correct: 1 }
  },
  {
    keys: ["gravity", "gravitation", "fall down", "earth pulls"],
    title: "Understanding gravity",
    explanation: {
      "en-IN": "Gravity is a force of attraction between objects that have mass. Earth's gravity pulls objects toward its centre, which is why a dropped pencil falls to the ground and why we stay on Earth's surface.",
      "hi-IN": "गुरुत्वाकर्षण उन वस्तुओं के बीच आकर्षण बल है जिनमें द्रव्यमान होता है। पृथ्वी का गुरुत्व वस्तुओं को अपने केंद्र की ओर खींचता है। इसलिए गिराई गई पेंसिल जमीन पर गिरती है और हम पृथ्वी की सतह पर रहते हैं।",
      "mr-IN": "गुरुत्वाकर्षण म्हणजे वस्तुमान असलेल्या वस्तूंमधील आकर्षण बल. पृथ्वीचे गुरुत्व वस्तूंना तिच्या केंद्राकडे खेचते. म्हणून सोडलेली पेन्सिल जमिनीवर पडते आणि आपण पृथ्वीच्या पृष्ठभागावर राहतो."
    },
    key: {
      "en-IN": "Key idea: Earth's gravity pulls objects toward its centre.",
      "hi-IN": "मुख्य बात: पृथ्वी का गुरुत्व वस्तुओं को अपने केंद्र की ओर खींचता है।",
      "mr-IN": "मुख्य मुद्दा: पृथ्वीचे गुरुत्व वस्तूंना तिच्या केंद्राकडे खेचते."
    },
    quiz: { q: "What pulls a dropped object toward Earth?", options: ["Sound", "Gravity", "Light", "Wind only"], correct: 1 }
  },
  {
    keys: ["heart", "blood", "circulation", "pump blood"],
    title: "How the heart works",
    explanation: {
      "en-IN": "The heart is a muscular organ that pumps blood around the body. Blood carries oxygen and nutrients to cells and helps carry away waste. The heart works with blood vessels to keep circulation going.",
      "hi-IN": "हृदय एक मांसपेशियों से बना अंग है जो पूरे शरीर में रक्त पंप करता है। रक्त कोशिकाओं तक ऑक्सीजन और पोषक तत्व पहुँचाता है और अपशिष्ट हटाने में मदद करता है।",
      "mr-IN": "हृदय हा स्नायूंनी बनलेला अवयव आहे जो संपूर्ण शरीरात रक्त पंप करतो. रक्त पेशींना ऑक्सिजन आणि पोषक घटक पोहोचवते आणि अपशिष्ट दूर नेण्यास मदत करते."
    },
    key: {
      "en-IN": "Key idea: The heart pumps blood to carry oxygen and nutrients.",
      "hi-IN": "मुख्य बात: हृदय रक्त पंप करता है, जो ऑक्सीजन और पोषक तत्व पहुँचाता है।",
      "mr-IN": "मुख्य मुद्दा: हृदय रक्त पंप करते; रक्त ऑक्सिजन आणि पोषक घटक पोहोचवते."
    },
    quiz: { q: "What is the main job of the heart?", options: ["Digest food", "Pump blood", "Make bones", "Store air"], correct: 1 }
  }
];

let currentLesson = null;
let recognition = null;
let isListening = false;
let voiceAvailable = false;

function normalize(text) {
  return text.toLowerCase().replace(/[?!.,;:]/g, " ").replace(/\s+/g, " ").trim();
}

function findLesson(question) {
  const clean = normalize(question);
  return lessons.find((lesson) => lesson.keys.some((key) => clean.includes(key)));
}

function languageText(item, language) {
  return item[language] || item["en-IN"];
}

function showExplanation(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) {
    questionInput.focus();
    voiceSupport.textContent = "Please type or speak a question first.";
    return;
  }

  currentLesson = findLesson(cleanQuestion);
  const language = languageSelect.value;

  answerTitle.textContent = currentLesson ? currentLesson.title : "Let's explore your question";
  if (currentLesson) {
    answerText.textContent = languageText(currentLesson.explanation, language);
    keyIdea.textContent = languageText(currentLesson.key, language);
  } else {
    answerText.textContent = createGeneralExplanation(cleanQuestion, language);
    keyIdea.textContent = language === "mr-IN"
      ? "मुख्य मुद्दा: हा प्रोटोटाइप काही निवडक विषयांवर उदाहरणार्थ स्पष्टीकरण देतो."
      : language === "hi-IN"
        ? "मुख्य बात: यह प्रोटोटाइप कुछ चुने हुए विषयों के उदाहरण समझाता है।"
        : "Key idea: This prototype has example explanations for a few selected topics. Try one of the suggested questions for a complete lesson.";
  }

  answerCard.classList.remove("hidden");
  quizCard.classList.add("hidden");
  answerCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function createGeneralExplanation(question, language) {
  if (language === "hi-IN") {
    return `आपने पूछा: “${question}”\n\nमैं इस शुरुआती प्रोटोटाइप में कुछ चुने हुए विज्ञान विषयों के उदाहरण समझा सकता हूँ। अभी पौधों और सूर्यप्रकाश, वाष्पीकरण, जल चक्र, गुरुत्वाकर्षण और हृदय के बारे में पूछकर देखें।`;
  }
  if (language === "mr-IN") {
    return `तुम्ही विचारले: “${question}”\n\nया सुरुवातीच्या प्रोटोटाइपमध्ये काही निवडक विज्ञान विषयांची उदाहरणे आहेत. वनस्पती आणि सूर्यप्रकाश, बाष्पीभवन, जलचक्र, गुरुत्वाकर्षण किंवा हृदय याबद्दल विचारून पाहा.`;
  }
  return `You asked: “${question}”\n\nThis early prototype includes sample explanations for a few science topics. Try asking about plants and sunlight, evaporation, the water cycle, gravity, or the heart. More topics can be added as the prototype grows.`;
}

function showQuiz() {
  if (!currentLesson) {
    quizCard.classList.remove("hidden");
    quizQuestion.textContent = "Choose a sample topic to try a quiz.";
    quizOptions.innerHTML = "";
    quizFeedback.textContent = "Try one of the suggested science questions above.";
    return;
  }

  const quiz = currentLesson.quiz;
  quizQuestion.textContent = quiz.q;
  quizOptions.innerHTML = "";
  quizFeedback.textContent = "";

  quiz.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(button, index, quiz.correct));
    quizOptions.appendChild(button);
  });

  quizCard.classList.remove("hidden");
  quizCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function checkAnswer(button, selected, correct) {
  const allOptions = quizOptions.querySelectorAll("button");
  allOptions.forEach((option) => {
    option.disabled = true;
    option.classList.remove("correct", "incorrect");
  });

  if (selected === correct) {
    button.classList.add("correct");
    quizFeedback.textContent = "Correct! You understood the key idea. Well done!";
    speak(quizFeedback.textContent);
  } else {
    button.classList.add("incorrect");
    allOptions[correct].classList.add("correct");
    quizFeedback.textContent = "Not quite. The highlighted answer is correct. Try to remember the key idea.";
  }
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    voiceSupport.textContent = "Speech playback is not supported in this browser. You can read the explanation on screen.";
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languageSelect.value;
  utterance.rate = 0.92;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function setupSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    micButton.disabled = true;
    micButton.title = "Voice recognition is not available in this browser";
    micLabel.textContent = "Voice not supported";
    voiceSupport.textContent = "Your browser does not provide speech recognition here. You can still type questions and listen to explanations.";
    return;
  }

  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.lang = languageSelect.value;

  recognition.onstart = () => {
    isListening = true;
    micButton.classList.add("listening");
    micLabel.textContent = "Listening… tap to stop";
    voiceSupport.textContent = "BOLI is listening. Speak your question clearly.";
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    questionInput.value = transcript;
    voiceSupport.textContent = `Heard: “${transcript}”`;
    showExplanation(transcript);
  };

  recognition.onerror = (event) => {
    voiceSupport.textContent = `Voice input stopped (${event.error}). You can type your question instead.`;
  };

  recognition.onend = () => {
    isListening = false;
    micButton.classList.remove("listening");
    micLabel.textContent = "Speak your question";
  };
}

function toggleListening() {
  if (!recognition) {
    voiceSupport.textContent = "Voice recognition is unavailable. Please type your question.";
    return;
  }

  if (isListening) {
    recognition.stop();
    return;
  }

  recognition.lang = languageSelect.value;
  try {
    recognition.start();
  } catch (error) {
    voiceSupport.textContent = "Microphone is busy or permission was denied. Check browser microphone permission, then try again.";
  }
}

function clearQuestion() {
  questionInput.value = "";
  answerCard.classList.add("hidden");
  quizCard.classList.add("hidden");
  currentLesson = null;
  questionInput.focus();
}

askButton.addEventListener("click", () => showExplanation(questionInput.value));
micButton.addEventListener("click", toggleListening);
readButton.addEventListener("click", () => speak(answerText.textContent));
quizButton.addEventListener("click", showQuiz);
clearButton.addEventListener("click", clearQuestion);

questionInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    showExplanation(questionInput.value);
  }
});

languageSelect.addEventListener("change", () => {
  if (recognition) recognition.lang = languageSelect.value;
  if (!answerCard.classList.contains("hidden") && questionInput.value.trim()) {
    showExplanation(questionInput.value);
  }
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    questionInput.value = button.dataset.question;
    showExplanation(questionInput.value);
  });
});

setupSpeechRecognition();
