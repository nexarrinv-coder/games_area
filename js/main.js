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

let QUESTIONS = [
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
    },
    {
        question: "A patient receiving digoxin reports nausea, blurred yellow vision, and has an apical pulse of 52/min. What should the nurse do FIRST?",
        options: [
            "Hold the digoxin and notify the provider",
            "Administer the digoxin with food to reduce nausea"
        ],
        correctIndex: 0,
        explanation: "Nausea, visual changes, and bradycardia are classic signs of digoxin toxicity. The nurse should hold the medication and notify the provider. Giving it with food may reduce stomach upset, but it does not address possible toxicity. The wrong option is tricky because nausea alone can seem like a minor side effect."
    },
    {
        question: "A patient with diabetic ketoacidosis has a potassium level of 3.0 mEq/L and an insulin infusion is prescribed. What should the nurse anticipate FIRST?",
        options: [
            "Start the insulin infusion immediately",
            "Replace potassium before starting insulin"
        ],
        correctIndex: 1,
        explanation: "Insulin drives potassium into the cells and can worsen hypokalemia. When potassium is low, potassium replacement is needed before insulin is started. The wrong answer is tricky because insulin is the main DKA treatment, but low potassium must be corrected first to prevent dangerous dysrhythmias."
    },
    {
        question: "A patient has a potassium level of 6.8 mEq/L with peaked T waves on the ECG. Which medication should the nurse anticipate FIRST?",
        options: [
            "IV calcium gluconate",
            "Sodium polystyrene sulfonate"
        ],
        correctIndex: 0,
        explanation: "ECG changes with severe hyperkalemia are an emergency. IV calcium gluconate stabilizes the cardiac membrane quickly. Sodium polystyrene sulfonate lowers potassium more slowly and does not provide immediate cardiac protection. The wrong option is tricky because it treats potassium, but not fast enough for ECG changes."
    },
    {
        question: "A patient newly admitted with suspected bacterial meningitis has fever, neck stiffness, and photophobia. What should the nurse do FIRST?",
        options: [
            "Place the patient on droplet precautions",
            "Dim the lights and reduce environmental stimuli"
        ],
        correctIndex: 0,
        explanation: "Suspected bacterial meningitis requires droplet precautions right away to reduce transmission risk. Reducing stimuli can help comfort the patient, but infection control comes first. The wrong option is tricky because photophobia makes dimming lights seem like the priority."
    },
    {
        question: "A patient taking magnesium sulfate for preeclampsia has absent deep tendon reflexes and a respiratory rate of 10/min. What should the nurse do FIRST?",
        options: [
            "Stop the magnesium infusion and notify the provider",
            "Increase the infusion rate to prevent seizures"
        ],
        correctIndex: 0,
        explanation: "Absent reflexes and respiratory depression suggest magnesium toxicity. The nurse should stop the infusion, notify the provider, and anticipate calcium gluconate. Increasing the infusion could worsen toxicity. The wrong option is tricky because magnesium prevents seizures, but toxicity signs override that goal."
    },
    {
        question: "A patient receiving morphine is difficult to arouse and has a respiratory rate of 6/min. Which action should the nurse take FIRST?",
        options: [
            "Administer naloxone as prescribed",
            "Encourage the patient to cough and deep breathe"
        ],
        correctIndex: 0,
        explanation: "Severe respiratory depression after opioid administration requires naloxone and immediate support of airway and breathing. Coughing and deep breathing are useful for mild sedation or atelectasis prevention, but not when respirations are dangerously low. The wrong answer is tricky because it is a common nursing intervention, but this is an opioid emergency."
    },
    {
        question: "A patient with profuse watery diarrhea is positive for Clostridioides difficile. Which infection-control measure is most appropriate?",
        options: [
            "Use contact precautions and wash hands with soap and water",
            "Use standard precautions and alcohol-based hand sanitizer only"
        ],
        correctIndex: 0,
        explanation: "C. difficile spores require contact precautions, and soap-and-water hand hygiene is preferred because alcohol does not reliably kill spores. The wrong option is tricky because hand sanitizer is common for many organisms, but C. difficile needs stricter measures."
    },
    {
        question: "A patient with facial burns has singed nasal hairs, hoarseness, and wheezing. What should the nurse prioritize?",
        options: [
            "Prepare for airway management and administer high-flow oxygen",
            "Apply cool sterile dressings to the burned areas"
        ],
        correctIndex: 0,
        explanation: "Facial burns with hoarseness and wheezing suggest inhalation injury and possible airway edema. Airway and oxygenation are the priority. Burn dressings are important after the airway is protected. The wrong option is tricky because treating the burn looks immediate, but airway comes first."
    },
    {
        question: "A patient after thyroidectomy reports tingling around the mouth and has muscle twitching. What should the nurse suspect?",
        options: [
            "Hypocalcemia from parathyroid injury",
            "Hyperthyroidism from excess thyroid hormone"
        ],
        correctIndex: 0,
        explanation: "Perioral tingling and muscle twitching after thyroidectomy suggest hypocalcemia, often related to parathyroid disruption. The nurse should assess calcium and anticipate replacement. The wrong option is tricky because the surgery involves the thyroid, but the symptoms point to low calcium."
    },
    {
        question: "A patient with chest pain has nitroglycerin prescribed. Before giving the first dose, what should the nurse assess?",
        options: [
            "Blood pressure",
            "Bowel sounds"
        ],
        correctIndex: 0,
        explanation: "Nitroglycerin can cause hypotension, so blood pressure must be assessed before administration. Bowel sounds are not relevant to safe nitroglycerin use. The wrong option is obviously less urgent, but the key testing point is medication safety before giving a vasodilator."
    },
    {
        question: "A patient with syndrome of inappropriate antidiuretic hormone has confusion and a sodium level of 118 mEq/L. What is the priority nursing action?",
        options: [
            "Initiate seizure precautions and notify the provider",
            "Encourage oral fluids to improve hydration"
        ],
        correctIndex: 0,
        explanation: "Severe hyponatremia can cause confusion, seizures, and neurologic injury. Seizure precautions and prompt provider notification are priorities. Encouraging fluids worsens dilutional hyponatremia in SIADH. The wrong option is tricky because confusion can look like dehydration, but the sodium value points the other way."
    },
    {
        question: "A patient with sickle cell crisis reports severe pain rated 9/10. Which intervention should the nurse prioritize?",
        options: [
            "Administer prescribed opioid analgesia and encourage hydration",
            "Apply cold packs to reduce swelling"
        ],
        correctIndex: 0,
        explanation: "Vaso-occlusive crisis requires rapid pain control and hydration to support perfusion. Cold can cause vasoconstriction and may worsen sickling. The wrong option is tricky because cold therapy is common for some injuries, but it is inappropriate in sickle cell crisis."
    },
    {
        question: "A patient with a head injury has clear fluid draining from the nose. What should the nurse do FIRST?",
        options: [
            "Test the drainage for glucose and notify the provider",
            "Pack the nostril tightly with gauze"
        ],
        correctIndex: 0,
        explanation: "Clear nasal drainage after head injury may be cerebrospinal fluid. The nurse should test the drainage if available and notify the provider. Packing the nose can increase pressure and infection risk. The wrong option is tricky because it seems like basic bleeding control, but suspected CSF leakage should not be plugged."
    },
    {
        question: "A patient with increased intracranial pressure is vomiting and has a decreased level of consciousness. Which position is most appropriate?",
        options: [
            "Head of bed elevated about 30 degrees with neck midline",
            "Flat supine with the head turned to the side"
        ],
        correctIndex: 0,
        explanation: "Elevating the head and keeping the neck midline promotes venous drainage and helps reduce intracranial pressure. Lying flat can worsen pressure, and turning the neck can obstruct venous return. The wrong answer is tricky because it seems protective for vomiting, but ICP management is the priority."
    },
    {
        question: "A patient with suspected appendicitis reports sudden relief of severe abdominal pain followed by rigid abdomen. What should the nurse suspect?",
        options: [
            "Ruptured appendix with peritonitis",
            "Normal improvement before discharge"
        ],
        correctIndex: 0,
        explanation: "Sudden pain relief followed by abdominal rigidity suggests rupture and peritonitis. This is an emergency requiring prompt provider notification. The wrong answer is tricky because the pain improves at first, but the rigid abdomen signals serious deterioration."
    },
    {
        question: "A patient with acute pancreatitis has severe epigastric pain and vomiting. Which order should the nurse question?",
        options: [
            "Keep the patient NPO and give IV fluids",
            "Provide a high-fat meal to stimulate digestion"
        ],
        correctIndex: 1,
        explanation: "Acute pancreatitis requires bowel rest, IV fluids, and pain management. A high-fat meal stimulates pancreatic enzyme secretion and worsens symptoms. The wrong order is the one to question because it directly conflicts with pancreatic rest."
    },
    {
        question: "A patient with cirrhosis becomes confused and has asterixis. Which medication should the nurse anticipate?",
        options: [
            "Lactulose",
            "Loperamide"
        ],
        correctIndex: 0,
        explanation: "Confusion and asterixis suggest hepatic encephalopathy from elevated ammonia. Lactulose helps lower ammonia through the stool. Loperamide can worsen ammonia retention by slowing bowel elimination. The wrong option is tricky because diarrhea control sounds helpful, but bowel clearance is therapeutic here."
    },
    {
        question: "A patient with suspected myocardial infarction reports chest pain unrelieved by rest. What should the nurse do FIRST?",
        options: [
            "Obtain a 12-lead ECG",
            "Schedule a stress test"
        ],
        correctIndex: 0,
        explanation: "A 12-lead ECG is an immediate priority in suspected MI to identify ischemia or ST elevation. A stress test is not appropriate during active chest pain. The wrong option is tricky because stress testing evaluates coronary disease, but not during an acute event."
    },
    {
        question: "A patient with atrial fibrillation suddenly develops slurred speech and right-sided weakness. What should the nurse do FIRST?",
        options: [
            "Activate the stroke response and note the time symptoms began",
            "Give the next scheduled anticoagulant dose"
        ],
        correctIndex: 0,
        explanation: "New neurologic deficits require immediate stroke response and exact symptom-onset timing to determine treatment eligibility. Giving anticoagulants without evaluation may be unsafe. The wrong option is tricky because atrial fibrillation raises clot risk, but acute stroke protocols come first."
    },
    {
        question: "A patient taking warfarin has bleeding gums and an INR of 6.2. What should the nurse anticipate?",
        options: [
            "Hold warfarin and notify the provider",
            "Give the scheduled warfarin dose with food"
        ],
        correctIndex: 0,
        explanation: "An INR of 6.2 with bleeding indicates excessive anticoagulation. Warfarin should be held and the provider notified; reversal may be needed depending on severity. Food does not make the dose safe. The wrong option is tricky because minor bleeding can seem manageable, but the INR is dangerously high."
    },
    {
        question: "A patient with a platelet count of 18,000/mm3 needs assistance with hygiene. Which action is most appropriate?",
        options: [
            "Use an electric razor and soft toothbrush",
            "Floss vigorously to prevent gum disease"
        ],
        correctIndex: 0,
        explanation: "Severe thrombocytopenia requires bleeding precautions such as electric razors and soft toothbrushes. Vigorous flossing can cause bleeding. The wrong option is tricky because oral care matters, but it must be gentle when platelets are very low."
    },
    {
        question: "A patient with neutropenia has a temperature of 100.8 F (38.2 C). What should the nurse do FIRST?",
        options: [
            "Notify the provider immediately and anticipate cultures",
            "Give acetaminophen and recheck in 4 hours"
        ],
        correctIndex: 0,
        explanation: "Fever in neutropenia is an emergency because infection can progress rapidly. The provider should be notified and cultures and antibiotics are often needed quickly. The wrong option is tricky because acetaminophen lowers fever, but it can delay treatment of sepsis."
    },
    {
        question: "A patient receiving chemotherapy has painful mouth ulcers. Which instruction is most appropriate?",
        options: [
            "Use a soft toothbrush and rinse with saline solution",
            "Use an alcohol-based mouthwash after meals"
        ],
        correctIndex: 0,
        explanation: "Stomatitis is managed with gentle oral care, soft toothbrushes, and non-irritating rinses such as saline. Alcohol-based mouthwash can worsen irritation and pain. The wrong option is tricky because mouthwash sounds clean, but alcohol is harsh on damaged mucosa."
    },
    {
        question: "A patient with glaucoma reports sudden eye pain, halos around lights, and nausea. What should the nurse do FIRST?",
        options: [
            "Notify the provider immediately",
            "Apply an eye patch and reassess later"
        ],
        correctIndex: 0,
        explanation: "Sudden eye pain, halos, and nausea can indicate acute angle-closure glaucoma, an emergency that can threaten vision. Provider notification is urgent. An eye patch does not reduce intraocular pressure. The wrong option is tricky because covering the eye feels protective, but it delays treatment."
    },
    {
        question: "A patient with a newly applied cast reports increasing pain unrelieved by medication and numbness in the fingers. What should the nurse do FIRST?",
        options: [
            "Assess neurovascular status and notify the provider",
            "Elevate the limb above the heart and wait 1 hour"
        ],
        correctIndex: 0,
        explanation: "Increasing pain and numbness after casting may indicate neurovascular compromise or compartment syndrome. Immediate assessment and provider notification are needed. Elevation can help swelling, but delaying care risks permanent damage. The wrong option is tricky because elevation is common cast care, but these are danger signs."
    },
    {
        question: "A patient with a spinal cord injury at T4 has pounding headache, sweating above the injury, and blood pressure of 210/110. What should the nurse do FIRST?",
        options: [
            "Sit the patient upright and check for bladder distention",
            "Place the patient flat and increase IV fluids"
        ],
        correctIndex: 0,
        explanation: "These findings indicate autonomic dysreflexia. The first steps are to sit the patient upright to lower blood pressure and remove the trigger, commonly bladder distention. Lying flat can worsen hypertension. The wrong option is tricky because flat positioning is used for some shock states, but this is a hypertensive emergency."
    },
    {
        question: "A patient with a history of adrenal insufficiency has severe weakness, hypotension, and vomiting. What should the nurse anticipate?",
        options: [
            "Administer IV hydrocortisone and fluids",
            "Restrict fluids and give insulin"
        ],
        correctIndex: 0,
        explanation: "Adrenal crisis causes hypotension, vomiting, weakness, and possible shock. Treatment includes IV corticosteroids and fluid replacement. Fluid restriction and insulin do not address cortisol deficiency. The wrong option is tricky because endocrine problems can involve glucose, but adrenal crisis needs steroids urgently."
    },
    {
        question: "A patient with myasthenia gravis develops difficulty swallowing and shallow respirations. What should the nurse prioritize?",
        options: [
            "Assess respiratory status and prepare for ventilatory support",
            "Offer oral fluids to evaluate swallowing"
        ],
        correctIndex: 0,
        explanation: "Bulbar weakness and shallow respirations can signal myasthenic crisis. Airway and breathing assessment with preparation for ventilatory support is the priority. Offering oral fluids increases aspiration risk. The wrong answer is tricky because swallowing assessment matters, but not by giving fluids during respiratory compromise."
    },
    {
        question: "A patient with Guillain-Barre syndrome reports tingling that is progressing upward and has a weak cough. What assessment is most important?",
        options: [
            "Respiratory effort and vital capacity",
            "Bowel sounds and appetite"
        ],
        correctIndex: 0,
        explanation: "Guillain-Barre can cause ascending paralysis and respiratory failure. Respiratory effort and vital capacity are priority assessments. Bowel function may be affected, but breathing risk is more urgent. The wrong option is tricky because autonomic symptoms can occur, but airway comes first."
    },
    {
        question: "A patient who is 32 weeks pregnant reports painless bright red vaginal bleeding. What should the nurse do?",
        options: [
            "Avoid vaginal examination and notify the provider",
            "Perform a vaginal exam to check cervical dilation"
        ],
        correctIndex: 0,
        explanation: "Painless bright red bleeding in late pregnancy suggests placenta previa. Vaginal examination can trigger severe hemorrhage and should be avoided until placenta location is known. The wrong option is tricky because checking dilation is common in pregnancy, but it is dangerous with suspected previa."
    },
    {
        question: "A postpartum patient has a boggy uterus and heavy lochia. What should the nurse do FIRST?",
        options: [
            "Massage the fundus until firm",
            "Document the finding and reassess in 30 minutes"
        ],
        correctIndex: 0,
        explanation: "A boggy uterus with heavy lochia indicates uterine atony and risk of postpartum hemorrhage. Fundal massage is the first action to stimulate contraction. Waiting delays treatment. The wrong option is tricky because documentation is required, but active bleeding needs immediate intervention."
    },
    {
        question: "A newborn has nasal flaring, grunting, and intercostal retractions. What should the nurse do FIRST?",
        options: [
            "Notify the provider and support oxygenation",
            "Begin oral feeding to improve energy"
        ],
        correctIndex: 0,
        explanation: "Nasal flaring, grunting, and retractions indicate respiratory distress. Oxygenation and provider notification are priorities. Oral feeding can worsen distress and increase aspiration risk. The wrong option is tricky because newborns need calories, but breathing comes first."
    },
    {
        question: "A child with epiglottitis is drooling, sitting upright, and appears anxious. What should the nurse do?",
        options: [
            "Keep the child calm and prepare for emergency airway support",
            "Inspect the throat with a tongue blade"
        ],
        correctIndex: 0,
        explanation: "Epiglottitis can cause sudden airway obstruction. The child should remain calm while emergency airway support is prepared. Inspecting the throat may trigger laryngospasm. The wrong option is tricky because visual assessment seems useful, but airway irritation can be dangerous."
    }
]

let currentIndex = 0              // 0-based index of current question
let passCount = 0
let failCount = 0                 // number of correct answers (passes)
let answerSelected = false       // has user selected an option for current Q?
let selectedOptionIndex = -1     // which option was selected (0 or 1)
let isCorrect = false        // was the selected answer correct?
let gameFinished = false         // all questions answered (correctly or not)
let allowNext = false           // internal flag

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
const failDisplay = document.getElementById('scoreDisplay');
const passCounter = document.getElementById('passCounter');
const progressMsg = document.getElementById('progressMessage');

// manipulations
let newQnsArr = randomiseArr(QUESTIONS)
QUESTIONS = newQnsArr.map(each => QUESTIONS[each])

// ----- helper functions -----
function updateCounterUI() {
    passCounter.textContent = `✅ ${passCount}`;
    failDisplay.textContent = `❌ ${failCount}`;
}

function randomiseArr(arr){
    const range = [...Array(arr.length).keys()]
    const randomised = range.sort(() => Math.random() - 0.5)
    return randomised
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

    optionBtns.forEach((btn, idx) => {
        btn.disabled = false;
        btn.classList.remove('correct', 'wrong', 'reveal-correct');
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
    const isWrongAnswer = (idx !== q.correctIndex);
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
    }else{
        failCount ++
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
