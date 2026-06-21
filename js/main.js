// const QUESTIONS = [
//     {
//         question: "A 45-year-old with chest pain and ST‑elevation in leads V1‑V4. Which is the most appropriate immediate reperfusion strategy?",
//         options: [
//             "Primary PCI within 90 minutes of first medical contact",
//             "Immediate fibrinolytic therapy if PCI not available within 120 minutes"
//         ],
//         correctIndex: 0,    // primary PCI is preferred
//         explanation: "Primary PCI is the preferred reperfusion strategy for STEMI if it can be performed within 90 minutes of first medical contact. Fibrinolysis is an alternative when PCI is not available within 120 minutes, but the tricky part: many choose fibrinolytic first, but PCI is superior if timely."
//     },
//     {
//         question: "A 68-year-old with sudden severe headache, vomiting, and photophobia. CT head shows subarachnoid hemorrhage. What is the single most important next step?",
//         options: [
//             "Immediate digital subtraction angiography (DSA)",
//             "Start nimodipine and perform CT angiography (CTA)"
//         ],
//         correctIndex: 1,    // CTA + nimodipine is recommended before DSA in many guidelines
//         explanation: "While DSA is the gold standard for aneurysm detection, the immediate step after SAH diagnosis is to start nimodipine (to reduce vasospasm) and perform CTA to plan treatment. DSA is often done later. The wrong option is tempting because DSA is 'gold standard', but timing and medical management come first."
//     },
//     {
//         question: "A patient with COPD and worsening dyspnea, oxygen saturation 88%. Arterial blood gas: pH 7.32, PaCO2 68 mmHg, PaO2 55 mmHg. Which intervention is most appropriate?",
//         options: [
//             "Initiate non-invasive ventilation (NIV) and target SpO₂ 88‑92%",
//             "Intubate and mechanically ventilate to achieve PaCO₂ < 45 mmHg"
//         ],
//         correctIndex: 0,
//         explanation: "NIV is first-line for acute hypercapnic respiratory failure in COPD. Targeting SpO₂ 88‑92% avoids oxygen-induced hypercapnia. Intubation is reserved for NIV failure or severe instability. The tricky wrong answer 'intubate to normalize CO₂' overestimates the need for invasive ventilation."
//     },
//     {
//         question: "A 30-year-old woman with palpitations, tremor, and weight loss. TSH < 0.01 mIU/L, free T4 elevated. What is the most appropriate initial treatment?",
//         options: [
//             "Methimazole (thioamide) plus beta-blocker as needed",
//             "Radioactive iodine ablation"
//         ],
//         correctIndex: 0,
//         explanation: "For Graves' disease, thioamides (methimazole) are the initial treatment in most patients, especially younger women. Radioactive iodine is an option but not first-line in this demographic due to potential fetal risks and long-term hypothyroidism. The wrong answer is appealing because RAI is effective, but guidelines prefer antithyroid drugs first."
//     },
//     {
//         question: "A 55-year-old with chronic kidney disease stage 4, hemoglobin 9.2 g/dL, ferritin 800 ng/mL, and transferrin saturation 20%. Which therapy is most appropriate?",
//         options: [
//             "Erythropoiesis-stimulating agent (ESA) with iron supplementation",
//             "Start iron supplementation alone and recheck in 4 weeks"
//         ],
//         correctIndex: 0,
//         explanation: "In CKD, anemia with high ferritin but low TSAT indicates functional iron deficiency; ESA + iron is indicated. Giving iron alone is insufficient because endogenous erythropoietin is low. The tricky part: high ferritin often makes clinicians think iron overload, but TSAT guides functional iron status."
//     },
//     {
//         question: "A 72-year-old with sudden painless vision loss in the right eye, afferent pupillary defect, and cherry-red spot on fundoscopy. What is the most urgent management?",
//         options: [
//             "Immediate ophthalmology consult for possible central retinal artery occlusion (CRAO)",
//             "Start aspirin and statin, and schedule carotid ultrasound"
//         ],
//         correctIndex: 0,
//         explanation: "CRAO is an ocular emergency; urgent ophthalmology assessment is critical (though evidence for specific treatments is limited). Starting antiplatelets and carotid imaging are important but not the most urgent step. The wrong option is tricky because it sounds like standard secondary prevention, but the acute vision loss needs immediate specialist evaluation."
//     }
// ];

const QUESTIONS = [
    {
        question: "A 68-year-old patient with COPD and oxygen saturation of 88% on room air. Which action should the nurse take FIRST?",
        options: [
            "Apply supplemental oxygen at 2 L/min via nasal cannula",
            "Position the patient in high Fowler's position and reassess"
        ],
        correctIndex: 1,
        explanation: "High Fowler's position optimizes diaphragmatic excursion and ventilation. While oxygen may be needed, positioning is a non-invasive, immediate intervention that should be done first. The wrong answer is tricky because it seems urgent, but you always position first, then oxygenate."
    },
    {
        question: "A patient with a new colostomy reports that the skin around the stoma is red and irritated. What is the most appropriate nursing intervention?",
        options: [
            "Apply a barrier cream and change the wafer more frequently",
            "Measure the stoma and cut the wafer opening 1/8 inch larger than the stoma"
        ],
        correctIndex: 1,
        explanation: "Skin irritation often results from an ill-fitting wafer. Cutting the opening 1/8 inch larger prevents friction and exposure to effluent. Barrier cream is helpful but doesn't address the root cause. The tricky wrong answer sounds logical but is secondary to proper sizing."
    },
    {
        question: "A patient on a ventilator suddenly develops tachycardia, hypotension, and decreased breath sounds on the left side. What should the nurse suspect FIRST?",
        options: [
            "Pulmonary embolism",
            "Tension pneumothorax"
        ],
        correctIndex: 1,
        explanation: "The classic triad of tachycardia, hypotension, and absent breath sounds on one side in a ventilated patient points to tension pneumothorax. Pulmonary embolism can cause tachycardia and hypotension but breath sounds are usually equal. The tricky part: both are emergencies, but tension pneumothorax is the most immediate threat and requires needle decompression."
    },
    {
        question: "A patient with heart failure has 2+ pitting edema, crackles in the lung bases, and weight gain of 3 lbs in 24 hours. Which intervention should the nurse prioritize?",
        options: [
            "Administer the ordered diuretic and assess intake/output",
            "Place the patient in Trendelenburg position to improve venous return"
        ],
        correctIndex: 0,
        explanation: "The patient is showing signs of fluid overload. Administering a diuretic to remove excess fluid is the priority. Trendelenburg position would worsen fluid overload by increasing venous return to the chest. The wrong option is tricky because it sounds like it might help circulation, but it's contraindicated in heart failure."
    },
    {
        question: "A diabetic patient with a foot ulcer has redness, warmth, and purulent drainage. What is the most appropriate nursing action?",
        options: [
            "Obtain a wound culture and notify the provider for antibiotics",
            "Apply a dry sterile dressing and keep the foot elevated"
        ],
        correctIndex: 0,
        explanation: "Signs of infection (redness, warmth, purulent drainage) require a wound culture and systemic antibiotics. A dry dressing and elevation are supportive but do not treat the infection. The wrong option is tricky because it sounds like routine wound care, but infection needs prompt medical treatment."
    },
    {
        question: "A post-operative patient complains of sudden shortness of breath, chest pain, and hemoptysis. Which condition should the nurse suspect FIRST?",
        options: [
            "Pulmonary embolism (PE)",
            "Atelectasis"
        ],
        correctIndex: 0,
        explanation: "The classic triad of sudden dyspnea, chest pain, and hemoptysis in a post-operative patient is highly suggestive of PE. Atelectasis usually presents with gradual dyspnea and fever, not sudden hemoptysis. The wrong option is tricky because both are pulmonary complications, but PE is life-threatening and requires immediate intervention."
    },
    {
        question: "A patient with end-stage renal disease (ESRD) is receiving hemodialysis and reports severe muscle cramps. What should the nurse do FIRST?",
        options: [
            "Decrease the ultrafiltration rate",
            "Administer a muscle relaxant as ordered"
        ],
        correctIndex: 0,
        explanation: "Muscle cramps during dialysis are commonly caused by rapid fluid removal. Decreasing the ultrafiltration rate is the first-line intervention. Muscle relaxants may be used but are not the first step and don't address the underlying cause. The wrong answer is tricky because it seems like a direct solution, but adjusting the dialysis parameters is more appropriate."
    },
    {
        question: "A patient with a history of seizures is found confused and with a blood glucose of 45 mg/dL. What should the nurse administer FIRST?",
        options: [
            "Glucagon 1 mg IM",
            "Orange juice 4 oz orally"
        ],
        correctIndex: 1,
        explanation: "For a conscious patient with hypoglycemia, oral glucose (like orange juice) is the safest and fastest intervention. Glucagon is used when the patient is unconscious or cannot swallow. The wrong option is tricky because glucagon is a standard treatment, but oral glucose is preferred if the patient is awake and can protect their airway."
    },
    {
        question: "A patient with a central line develops fever, chills, and hypotension. What should the nurse do FIRST?",
        options: [
            "Obtain blood cultures from the central line and a peripheral site",
            "Remove the central line immediately"
        ],
        correctIndex: 0,
        explanation: "Suspected central line-associated bloodstream infection (CLABSI) requires blood cultures from both the line and a peripheral site before starting antibiotics. Removing the line without cultures makes it harder to identify the pathogen. The wrong option is tricky because removing the line seems decisive, but culturing first is the standard of care."
    },
    {
        question: "A patient with a tracheostomy has thick, tenacious secretions. What intervention should the nurse prioritize?",
        options: [
            "Instill 3-5 mL of normal saline before suctioning",
            "Increase fluid intake and humidification"
        ],
        correctIndex: 1,
        explanation: "Thick secretions are best managed by systemic hydration and humidified oxygen. Routine saline instillation is no longer recommended as it can dislodge bacteria into the lower airway. The wrong option is tricky because it was traditional practice, but current evidence advises against it."
    },
    {
        question: "A patient with dementia is agitated and trying to pull out their IV. What is the most appropriate nursing intervention?",
        options: [
            "Apply soft wrist restraints and monitor every 2 hours",
            "Use a distraction technique and reorient the patient"
        ],
        correctIndex: 1,
        explanation: "Non-pharmacological interventions like distraction, reorientation, and providing a safe environment are preferred over restraints. Restraints should be a last resort and require a physician's order. The wrong option is tricky because it seems like a quick fix, but restraints increase agitation and risk of injury."
    },
    {
        question: "A patient is receiving a blood transfusion and develops flushing, back pain, and hypotension. What should the nurse do FIRST?",
        options: [
            "Stop the transfusion and keep the IV line open with normal saline",
            "Slow the transfusion rate and reassess in 15 minutes"
        ],
        correctIndex: 0,
        explanation: "Flushing, back pain, and hypotension are signs of a hemolytic transfusion reaction. The transfusion must be stopped immediately and the IV line kept open with saline. Slowing the rate would allow more blood to be infused. The wrong option is tricky because it sounds like a cautious approach, but this is a life-threatening emergency."
    },
    {
        question: "A patient with pneumonia has an order for IV antibiotics but the peripheral IV infiltrated. What should the nurse do?",
        options: [
            "Start a new IV and notify the provider for a new antibiotic order",
            "Administer the antibiotic through the infiltrated IV and monitor"
        ],
        correctIndex: 0,
        explanation: "An infiltrated IV means the catheter is no longer in the vein. You must start a new IV and obtain a new order if the antibiotic dose needs to be adjusted. Never administer through an infiltrated line as it can cause tissue damage. The wrong option is tricky because it seems faster, but it's unsafe and could cause complications."
    },
    {
        question: "A patient with a suspected stroke has a blood pressure of 180/110 mmHg. What is the most appropriate nursing action?",
        options: [
            "Administer antihypertensives to lower BP to 140/90 mmHg",
            "Monitor BP and notify the provider; do not lower BP acutely unless ordered"
        ],
        correctIndex: 1,
        explanation: "In acute ischemic stroke, guidelines recommend not lowering blood pressure unless it's > 220/120 mmHg or if thrombolytics are given. Rapid lowering can reduce cerebral perfusion. The wrong option is tricky because hypertension seems like a clear target, but permissive hypertension is often indicated."
    },
    {
        question: "A patient who just had a total knee replacement reports severe pain, swelling, and pallor in the operative leg. What should the nurse suspect?",
        options: [
            "Deep vein thrombosis (DVT)",
            "Compartment syndrome"
        ],
        correctIndex: 1,
        explanation: "Severe pain out of proportion to the injury, swelling, and pallor are classic signs of compartment syndrome. DVT typically presents with warmth, redness, and edema without severe pallor. The wrong option is tricky because DVT is common post-op, but the pain-pallor combination points to compartment syndrome, which is a surgical emergency."
    },
    {
        question: "A patient with chronic kidney disease has a serum potassium of 6.5 mEq/L. Which intervention should the nurse anticipate?",
        options: [
            "Administer oral kayexalate and monitor telemetry",
            "Prepare for emergent hemodialysis"
        ],
        correctIndex: 0,
        explanation: "For hyperkalemia (K+ > 6.0) without EKG changes, kayexalate and other potassium-lowering agents are first-line. Hemodialysis is used for refractory hyperkalemia or if EKG changes are present. The wrong option is tricky because dialysis seems like the definitive treatment, but it's reserved for more severe cases."
    },
    {
        question: "A patient with a new PEG tube has diarrhea and the tube is clogged. What is the best intervention?",
        options: [
            "Flush with warm water and use a gentle push-pull technique",
            "Use a stylet or guidewire to clear the obstruction"
        ],
        correctIndex: 0,
        explanation: "Warm water flushes with a gentle push-pull technique are the safest first step. Using a stylet or guidewire can perforate the tube or bowel. The wrong option is tricky because it seems like a more direct approach, but it carries significant risk of damage."
    },
    {
        question: "A patient with a pressure ulcer on the sacrum has black eschar. What is the most appropriate nursing intervention?",
        options: [
            "Apply a moist dressing and document the wound",
            "Debride the eschar after consulting with the wound care team"
        ],
        correctIndex: 1,
        explanation: "Black eschar is non-viable tissue that needs debridement for wound healing. Moist dressings alone won't remove the eschar. Debridement should be done by an experienced practitioner. The wrong option is tricky because it sounds like conservative care, but eschar must be removed for the wound to heal."
    },
    {
        question: "A patient is experiencing an anaphylactic reaction after receiving IV penicillin. What should the nurse administer FIRST?",
        options: [
            "Epinephrine 0.3 mg IM",
            "Diphenhydramine 50 mg IV"
        ],
        correctIndex: 0,
        explanation: "Epinephrine is the first-line treatment for anaphylaxis; it reverses vasodilation and bronchoconstriction. Antihistamines are adjunctive and work slower. The wrong option is tricky because antihistamines are commonly associated with allergic reactions, but epinephrine is the life-saving intervention."
    },
    {
        question: "A patient with a chest tube has continuous bubbling in the water seal chamber. What does this indicate?",
        options: [
            "Normal finding in the first 24 hours",
            "An air leak in the system"
        ],
        correctIndex: 1,
        explanation: "Continuous bubbling in the water seal chamber indicates an air leak, which could be from the patient or the system. Intermittent bubbling with breathing is normal. The wrong option is tricky because some bubbling is expected, but continuous bubbling is always a concern."
    },
    {
        question: "A patient who had abdominal surgery has a urinary output of 20 mL over the last 2 hours. What should the nurse do FIRST?",
        options: [
            "Assess the patient's blood pressure and check the Foley catheter for kinks",
            "Notify the provider and prepare for a fluid bolus"
        ],
        correctIndex: 0,
        explanation: "Low urine output (oliguria) can be caused by hypovolemia or a mechanical issue like a kinked catheter. Assessing the patient and checking the catheter is the first step. Notifying the provider without assessment delays care. The wrong option is tricky because it seems proactive, but assessment always comes first."
    },
    {
        question: "A patient with COPD is using pursed-lip breathing. What is the primary benefit of this technique?",
        options: [
            "Increases oxygen saturation",
            "Prevents airway collapse and reduces dyspnea"
        ],
        correctIndex: 1,
        explanation: "Pursed-lip breathing creates back pressure that keeps small airways open during exhalation, preventing collapse. It doesn't directly increase oxygen saturation. The wrong option is tricky because it seems like the goal, but the mechanism is about airway stenting."
    },
    {
        question: "A patient with a hip fracture is in Buck's traction. Which nursing assessment is most important?",
        options: [
            "Assess neurovascular status of the affected foot",
            "Check the traction weights and ensure they are hanging freely"
        ],
        correctIndex: 0,
        explanation: "Neurovascular assessment (pulses, sensation, movement, color, temperature) is the priority to detect compartment syndrome or nerve damage. While traction setup is important, neurovascular compromise is the most urgent concern. The wrong option is tricky because traction mechanics seem relevant, but patient safety is the priority."
    }
];

// ----- state -----
let currentIndex = 0;               // 0-based index of current question
let passCount = 0;                 // number of correct answers (passes)
let answerSelected = false;        // has user selected an option for current Q?
let selectedOptionIndex = -1;      // which option was selected (0 or 1)
let isCorrect = false;             // was the selected answer correct?
let gameFinished = false;          // all questions answered (correctly or not)
let allowNext = false;             // internal flag

// DOM refs
const questionEl = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const optionBtns = optionsContainer.querySelectorAll('.option-btn');
const optionTexts = document.querySelectorAll('.option-text');
const explanationText = document.getElementById('explanationText');
const explanationBox = document.getElementById('explanationBox');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const questionIndexDisplay = document.getElementById('questionIndexDisplay');
const scoreDisplay = document.getElementById('scoreDisplay');
const passCounter = document.getElementById('passCounter');
const progressMsg = document.getElementById('progressMessage');

// ----- helper functions -----
function updateCounterUI() {
    passCounter.textContent = `✅ ${passCount}`;
    scoreDisplay.textContent = `${passCount} correct`;
}

// load question at given index
function loadQuestion(index) {
    if (index >= QUESTIONS.length) {
        // all questions answered (game finished)
        gameFinished = true;
        questionEl.textContent = "🏁 You've completed all questions!";
        optionBtns.forEach(btn => { btn.disabled = true; });
        nextBtn.disabled = true;
        explanationText.textContent = "Excellent work! Press 'Restart' to play again.";
        questionIndexDisplay.textContent = `🎯 Done!`;
        progressMsg.textContent = "✅ All questions answered. Restart to retry.";
        return;
    }

    const q = QUESTIONS[index];
    questionEl.textContent = q.question;
    optionTexts[0].textContent = q.options[0];
    optionTexts[1].textContent = q.options[1];

    // reset button states
    optionBtns.forEach((btn, idx) => {
        btn.disabled = false;
        btn.classList.remove('correct', 'wrong', 'reveal-correct');
        // reset letter background if needed
    });

    // reset explanation
    explanationText.textContent = "Select an answer to see the explanation.";
    // reset selection flags
    answerSelected = false;
    selectedOptionIndex = -1;
    isCorrect = false;
    allowNext = false;
    nextBtn.disabled = true;

    // update question counter
    questionIndexDisplay.textContent = `Q${index+1} / ${QUESTIONS.length}`;
    progressMsg.textContent = "Right answer → next question • tricky wrong";
    gameFinished = false;
}

// called when user clicks an option
function handleOptionClick(e) {
    const btn = e.currentTarget;
    const idx = parseInt(btn.dataset.index, 10);
    if (answerSelected || gameFinished) return; // already answered or game over

    const q = QUESTIONS[currentIndex];
    const isCorrectAnswer = (idx === q.correctIndex);
    // store state
    answerSelected = true;
    selectedOptionIndex = idx;
    isCorrect = isCorrectAnswer;

    // disable all option buttons
    optionBtns.forEach(b => b.disabled = true);

    // highlight correct and wrong
    optionBtns.forEach((b, i) => {
        if (i === q.correctIndex) {
            b.classList.add('correct');
        } else {
            b.classList.add('wrong');
        }
        // also reveal correct if user picked wrong
        if (i === q.correctIndex && !isCorrectAnswer) {
            b.classList.add('reveal-correct');
        }
    });

    // show explanation
    explanationText.textContent = q.explanation;

    // update pass count if correct
    if (isCorrectAnswer) {
        passCount++;
        updateCounterUI();
    }

    // enable next button
    nextBtn.disabled = false;
    allowNext = true;

    // update progress message
    if (isCorrectAnswer) {
        progressMsg.textContent = "✅ Correct! Press 'Next' to continue.";
    } else {
        progressMsg.textContent = "❌ Wrong. But you can proceed to next question.";
    }
}

// move to next question (or finish)
function goToNext() {
    if (!allowNext && !gameFinished) return;
    if (gameFinished) {
        // restart already
        return;
    }

    // if we have answered correctly or incorrectly, we move forward
    // but we need to check if there are more questions
    const nextIndex = currentIndex + 1;
    if (nextIndex < QUESTIONS.length) {
        currentIndex = nextIndex;
        loadQuestion(currentIndex);
        // reset next button
        nextBtn.disabled = true;
        allowNext = false;
    } else {
        // no more questions: finish game
        gameFinished = true;
        questionEl.textContent = "🏁 You've completed all questions!";
        optionBtns.forEach(btn => { btn.disabled = true; });
        nextBtn.disabled = true;
        explanationText.textContent = "🎉 Great job! You finished the quiz. Press 'Restart' to try again.";
        questionIndexDisplay.textContent = `🎯 Done!`;
        progressMsg.textContent = "✅ All questions answered. Restart to retry.";
    }
}

// restart the entire game
function restartGame() {
    // reset counters
    currentIndex = 0;
    passCount = 0;
    answerSelected = false;
    selectedOptionIndex = -1;
    isCorrect = false;
    gameFinished = false;
    allowNext = false;

    updateCounterUI();
    // reset all buttons
    optionBtns.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('correct', 'wrong', 'reveal-correct');
    });
    nextBtn.disabled = true;

    // load first question
    loadQuestion(0);
    explanationText.textContent = "Select an answer to see the explanation.";
    progressMsg.textContent = "Right answer → next question • tricky wrong";
}

// attach event listeners to option buttons
optionBtns.forEach(btn => {
    btn.addEventListener('click', handleOptionClick);
});

// next button
nextBtn.addEventListener('click', goToNext);

// restart button
restartBtn.addEventListener('click', restartGame);

// ----- initialization -----
function initGame() {
    // set initial pass count
    passCount = 0;
    updateCounterUI();
    loadQuestion(0);
    // ensure next is disabled
    nextBtn.disabled = true;
    // set explanation default
    explanationText.textContent = "Select an answer to see the explanation.";
}

initGame();