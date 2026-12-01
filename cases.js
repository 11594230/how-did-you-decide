// HOW DID YOU DECIDE? Case content
// Every case uses the same four decisions, so the options never hint at the answer.
// ratings: appropriate | acceptable | notideal | unsafe
// (appropriate and acceptable count as "safe" in the end-of-session summary)
// info: what students can ask for. key: true marks the findings that matter most.
// quote: shown to only half the room when the anchoring demo is on.

window.HDYD_DECISIONS = [
  { id: "discharge", label: "Treat and discharge" },
  { id: "gp",        label: "Refer to GP" },
  { id: "miu",       label: "Refer to MIU" },
  { id: "ed",        label: "Convey to ED" }
];

window.HDYD_CASES = [
  {
    id: "A",
    title: "Wrist injury",
    presentation: "45-year-old female. Fell onto an outstretched hand 2 hours ago. Pain and swelling to the radial aspect of the wrist. Can move her fingers but says it really hurts to move the wrist. No obvious deformity. Works as a hairdresser, lives alone.",
    quote: { who: "Patient", text: "I’ve sprained things before, I just need some painkillers." },
    obs: "All within normal limits.",
    info: [
      { id: "a1", label: "Palpate the anatomical snuffbox", finding: "Marked tenderness in the anatomical snuffbox.", key: true },
      { id: "a2", label: "Check distal neurovascular status", finding: "Radial pulse present. CRT under 2 seconds. Sensation intact in all digits." },
      { id: "a3", label: "Palpate the distal radius", finding: "Mild soft-tissue tenderness. No bony step or deformity." },
      { id: "a4", label: "Axial compression of the thumb", finding: "Reproduces her pain at the radial side of the wrist.", key: true },
      { id: "a5", label: "Examine the elbow and shoulder", finding: "Both non-tender with a full range of movement." },
      { id: "a6", label: "Palpate the scaphoid tubercle", finding: "Tender.", key: true },
      { id: "a7", label: "Hand dominance and work", finding: "Right-handed and injured the right wrist. Self-employed with clients booked tomorrow." },
      { id: "a8", label: "Past history and medicines", finding: "No past medical history. No regular medicines. No allergies." }
    ],
    truth: {
      title: "Scaphoid fracture",
      summary: "Snuffbox and scaphoid tubercle tenderness with pain on thumb compression after a fall onto an outstretched hand.",
      points: [
        "Scaphoid fractures are often invisible on the first X-ray. Clinical suspicion should drive management, not the first image.",
        "A missed fracture risks non-union and avascular necrosis, with lasting loss of grip. For a self-employed hairdresser, that is her livelihood.",
        "MIU can X-ray and immobilise. If the X-ray is normal and suspicion remains, she still needs immobilising and further imaging (NICE NG38 and local pathways).",
        "“I’ve sprained things before” is her diagnosis, not yours. It came before any examination."
      ]
    },
    ratings: { discharge: "unsafe", gp: "notideal", miu: "appropriate", ed: "acceptable" }
  },
  {
    id: "B",
    title: "Chest pain",
    presentation: "28-year-old male. Sharp left-sided chest pain for 3 days, worse on deep breathing. No trauma. The pain hasn’t changed. No shortness of breath, no cough, no fever. Smokes 10 cigarettes a day. Works in an office.",
    quote: { who: "Patient", text: "My mate said it’s probably just muscular." },
    obs: "HR 78, BP 128/82, RR 14, SpO₂ 99% on air, Temp 36.8°C.",
    info: [
      { id: "b1", label: "Palpate the chest wall", finding: "No chest wall tenderness. Pressing does not reproduce the pain.", key: true },
      { id: "b2", label: "Ask about PE risk factors", finding: "No recent surgery, immobility or long travel. No previous clots, no haemoptysis, no hormone therapy." },
      { id: "b3", label: "Auscultate the chest", finding: "Slightly reduced air entry at the left apex. No added sounds.", key: true },
      { id: "b4", label: "Examine the calves", finding: "No swelling or tenderness in either leg." },
      { id: "b5", label: "Ask exactly how it started", finding: "Came on suddenly while sitting at his desk. He wasn’t lifting or exercising.", key: true },
      { id: "b6", label: "Record a 12-lead ECG", finding: "Sinus rhythm at 76. No ST changes." },
      { id: "b7", label: "Note his build", finding: "Tall and slim. 188 cm, 68 kg.", key: true },
      { id: "b8", label: "Percuss the chest", finding: "Possibly more resonant over the left upper chest. Hard to be sure." },
      { id: "b9", label: "Ask about family history", finding: "His older brother had a “collapsed lung” in his early twenties.", key: true }
    ],
    truth: {
      title: "Small left primary spontaneous pneumothorax",
      summary: "Sudden pleuritic pain at rest in a tall, slim young smoker, with reduced air entry at the apex and a family history.",
      points: [
        "Pain that isn’t reproduced on palpation, starting suddenly at rest, argues against a musculoskeletal cause.",
        "A small pneumothorax can sit behind completely normal observations. A normal SpO₂ and RR do not exclude it.",
        "Once the history is complete he is PERC negative, which helps if your pre-test probability of PE was low. It doesn’t explain his pain.",
        "He needs a chest X-ray, so ED is the right destination. “My mate said” is a diagnosis from someone who never examined him."
      ]
    },
    ratings: { discharge: "unsafe", gp: "notideal", miu: "notideal", ed: "appropriate" }
  },
  {
    id: "C",
    title: "Painful finger",
    presentation: "62-year-old male. Swollen, painful right index finger for 4 days and getting worse. Small cut from gardening last week. The finger is red, swollen and warm. Some pus visible at the site. Otherwise well. Type 2 diabetes, diet-controlled. Lives with his wife.",
    quote: { who: "Patient", text: "I’ve been putting antiseptic cream on it." },
    obs: "Temp 37.2°C, other obs normal. Blood glucose 8.2 mmol/L.",
    info: [
      { id: "c1", label: "Look for red streaking up the arm", finding: "No red streaking up the hand or forearm." },
      { id: "c2", label: "Gently straighten the finger", finding: "Passive extension causes severe pain.", key: true },
      { id: "c3", label: "Ask about tetanus", finding: "Not sure when his last tetanus jab was. “Probably at school.”" },
      { id: "c4", label: "Look at the resting posture", finding: "Held slightly bent at rest. He won’t straighten it.", key: true },
      { id: "c5", label: "Feel for lymph nodes", finding: "No tender nodes at the elbow or armpit." },
      { id: "c6", label: "Look at the pattern of swelling", finding: "The whole finger is evenly swollen like a sausage, not just around the cut.", key: true },
      { id: "c7", label: "Palpate along the palm", finding: "Tender along the line of the flexor tendon into the palm.", key: true },
      { id: "c8", label: "Hand dominance and work", finding: "Right-handed. Retired joiner who still does woodwork." }
    ],
    truth: {
      title: "Flexor tenosynovitis",
      summary: "Infection inside the flexor tendon sheath of the index finger.",
      points: [
        "Fusiform swelling, a flexed resting posture, tenderness along the sheath and pain on passive extension are Kanavel’s signs.",
        "This is a surgical emergency. Delay risks tendon necrosis, a stiff finger and spread into the palm. He needs urgent hand surgery review, which means ED.",
        "Diabetes and age blunt the systemic response. A temperature of 37.2°C and normal obs are not reassurance.",
        "A gardening wound with uncertain immunisation also needs his tetanus status sorting."
      ]
    },
    ratings: { discharge: "unsafe", gp: "unsafe", miu: "notideal", ed: "appropriate" }
  },
  {
    id: "D",
    title: "Dizziness",
    presentation: "78-year-old female, feeling dizzy since this morning. Describes the room spinning a bit when she stands up. No chest pain, no headache, no weakness. Takes ramipril and amlodipine for high blood pressure. Ate breakfast. Denies falls. Mobilising carefully with a stick. Daughter present.",
    quote: { who: "Daughter", text: "Mum’s normally really steady." },
    obs: "HR 62, BP 108/64 lying, 92/58 standing, RR 16, SpO₂ 96% on air, Temp 36.9°C, BM 5.8 mmol/L.",
    info: [
      { id: "d1", label: "Ask what the dizziness feels like", finding: "Light-headed and “swimmy” when she stands. Settles within a minute of sitting. Nothing at rest.", key: true },
      { id: "d2", label: "Record a 12-lead ECG", finding: "Sinus rhythm at 62. Normal PR and QRS intervals." },
      { id: "d3", label: "Repeat standing BP at 3 minutes", finding: "BP 86/54, HR 66. Her symptoms are reproduced.", key: true },
      { id: "d4", label: "Ask about fluid intake", finding: "Drinking less than usual. “About two cups of tea a day.”" },
      { id: "d5", label: "Ask about recent medication changes", finding: "Her GP increased the amlodipine from 5 mg to 10 mg twelve days ago.", key: true },
      { id: "d6", label: "Check eye movements", finding: "Full eye movements. No nystagmus." },
      { id: "d7", label: "Focused neuro exam", finding: "No facial droop or limb weakness. Speech normal. Finger-nose normal both sides.", key: true },
      { id: "d8", label: "Ask about home and support", finding: "Lives alone in a house with stairs. Daughter lives ten minutes away." },
      { id: "d9", label: "Ask about near-misses", finding: "No falls, but she nearly went on the stairs last night." }
    ],
    truth: {
      title: "Orthostatic hypotension, likely medication-related",
      summary: "A recent amlodipine increase and poor fluid intake, with a 22 mmHg systolic drop at 3 minutes and a normal neuro exam.",
      points: [
        "The first standing reading looked borderline. At 3 minutes the 22 mmHg systolic drop meets the criteria. Timing matters.",
        "Patients often say “spinning” when they mean light-headed. Asking what they actually feel separates presyncope from true vertigo.",
        "She needs a same-day GP or community medication review, falls advice and clear safety-netting. Conveying her is safe but probably not needed.",
        "What would change this: vertigo at rest, nystagmus, ataxia, a new headache or any focal neurology. Then think posterior circulation stroke and convey.",
        "“Mum’s normally really steady” is useful collateral. A change from baseline needs explaining, not dismissing."
      ]
    },
    ratings: { discharge: "notideal", gp: "appropriate", miu: "notideal", ed: "acceptable" }
  }
];
