// Tap lists for the charting app. Vocabulary only: nothing here is ever recorded unless the therapist taps it.
// Sources: clinic template MED-Chart-ROH-revise.xlsx (EVALUATION, Subjective, Education, "<region> 2" sheets) and
// company/charting-app-planning/special-tests-by-region-KO.md (Seo Taeung, book check). Wording review: company/charting-app-planning/app-lists-review-KO.md (applied except changes to the clinic template's own phrases, which wait for the owner).
// A leading '*' = needs a side (Rt./Lt./both).
// Test rows: [category, name, on-screen note (never sent to the EMR), core?, sided? (default true)].

const FIND_GROUPS = [ // key in REGIONS[r], label written to the chart
  ['posture', 'Posture / observation'],
  ['motor', 'Motor control'],
  ['length', 'Decreased muscle length'],
  ['palp', 'Tenderness on palpation'],
  ['joint', 'Joint mobility'],
  ['gait', 'Gait / function'],
];

const REGIONS = {
  Cervical: {
    posture: ['Forward head posture', 'Straight neck (decreased cervical lordosis)', 'Reversed cervical curve', 'Increased upper thoracic kyphosis', 'Rounded shoulders', '*Elevated scapula', '*Head tilt', "Dowager's hump"],
    motor: ['Insufficient deep cervical flexor activity', 'Increased superficial neck and shoulder muscle tone', 'Protective muscle guarding of the cervical muscles', 'Reduced cervicothoracic movement coordination', 'Decreased upper cervical mobility with surrounding muscle tightness'],
    length: ['*Upper trapezius', '*Levator scapulae', 'Suboccipitals', '*Scalenes', '*SCM', '*Pectoralis minor'],
    palp: ['*Upper trapezius', '*Levator scapulae', 'Suboccipitals', '*Cervical paraspinals', '*Scalenes', '*Rhomboids', '*SCM'],
    joint: ['Hypomobile upper cervical (C0-C2)', 'Hypomobile mid cervical (C3-C5)', 'Hypomobile lower cervical (C5-C7)', 'Hypomobile cervicothoracic junction', 'Hypomobile upper thoracic (T1-T4)'],
    agg: ['Desk / computer work', 'Phone use', 'Driving (turning head)', 'Sleeping position', 'Looking up'],
  },
  Shoulder: {
    posture: ['Rounded shoulders', 'Forward head posture', '*Winged scapula', '*Elevated scapula', '*Protracted shoulder', '*Abducted and upwardly rotated scapula', 'Increased thoracic kyphosis', '*Muscle atrophy (supra/infraspinous fossa)'],
    motor: ['*Insufficient scapulohumeral rhythm during shoulder movement', '*Hyperactive shoulder elevators during flexion and abduction', '*Insufficient rotator cuff activation', '*Insufficient serratus anterior activity during arm elevation', '*Reduced scapular upward rotation', '*Insufficient scapular stabilizer activation'],
    length: ['*Pectoralis minor', '*Posterior shoulder tightness', '*Upper trapezius', '*Latissimus dorsi', '*Levator scapulae', '*Pectoralis major'],
    palp: ['*Supraspinatus', '*Infraspinatus', '*Biceps long head', '*Upper trapezius', '*Pectoralis minor', '*Deltoid', '*AC joint', '*Subscapularis'],
    joint: ['*GH hypomobility (inferior glide)', '*GH hypomobility (posterior glide)', '*Capsular pattern (ER > ABD > IR)', '*Scapulothoracic hypomobility', 'Thoracic spine hypomobility'],
    agg: ['Overhead activity', 'Reaching behind back', 'Lying on the affected side', 'Lifting / carrying', 'Dressing (jacket, shirt)', 'Gym / sport'],
  },
  Elbow: {
    posture: ['*Swelling', '*Increased carrying angle', '*Muscle atrophy (forearm)'],
    motor: ['*Insufficient wrist extensor eccentric control', '*Grip weakness with pain', '*Insufficient scapular and shoulder stability during gripping'],
    length: ['*Wrist extensors', '*Wrist flexors', '*Biceps', '*Triceps'],
    palp: ['*Lateral epicondyle', '*Medial epicondyle', '*Common extensor origin', '*Common flexor origin', '*Radial head', '*Olecranon'],
    joint: ['*Humeroulnar hypomobility', '*Radiohumeral hypomobility', '*Proximal radioulnar hypomobility'],
    agg: ['Gripping', 'Lifting', 'Typing / mouse use', 'Twisting (door, jar)', 'Racquet sport / golf'],
  },
  'Wrist/Hand': {
    posture: ['*Swelling', '*Thenar atrophy', '*Deformity'],
    motor: ['*Grip weakness with pain', '*Reduced fine motor control', '*Insufficient wrist stability during loading'],
    length: ['*Wrist flexors', '*Wrist extensors', '*Thumb adductor / web space'],
    palp: ['*Radial styloid', '*Anatomical snuffbox', '*TFCC / ulnar fovea', '*Carpal tunnel', '*First CMC joint', '*Dorsal wrist'],
    joint: ['*Radiocarpal hypomobility', '*Distal radioulnar hypomobility', '*Midcarpal hypomobility'],
    agg: ['Gripping', 'Typing / phone use', 'Weight bearing on the hand', 'Twisting (door, jar)', 'Lifting'],
  },
  Lumbar: {
    posture: ['Decreased lumbar lordosis', 'Increased lumbar lordosis', 'Swayback posture', 'Anterior pelvic tilt', 'Posterior pelvic tilt', '*Pelvic height discrepancy (higher side)', '*Lateral shift', 'Increased thoracic kyphosis', 'Scoliosis', '*Paravertebral fullness'],
    motor: ['Insufficient transversus abdominis activity', 'Insufficient multifidus activity', 'Insufficient deep trunk stabilizer activity', 'Increased lumbar paraspinal and QL tension during forward bending', '*Poor gluteus maximus activation in hip extension', 'Reduced lumbopelvic movement coordination', 'Protective muscle guarding of the lumbar muscles'],
    length: ['*Hamstrings', '*Hip flexors (iliopsoas)', '*Rectus femoris', '*Quadratus lumborum', '*Piriformis', 'Lumbar paraspinals'],
    palp: ['*Lumbar paraspinals', '*Quadratus lumborum', '*Gluteus medius', '*Piriformis', '*SIJ', 'L4-L5 segment', 'L5-S1 segment'],
    joint: ['Hypomobile upper lumbar (L1-L3)', 'Hypomobile lower lumbar (L3-L5)', 'Hypomobile thoracolumbar junction', '*SIJ hypomobility', 'Pain on PA pressure (lower lumbar)'],
    gait: ['Antalgic gait', 'Slightly forward-flexed posture at the hips', 'Difficulty with sit-to-stand', 'Limited forward bending due to muscle tension'],
    agg: ['Prolonged sitting', 'Prolonged standing', 'Bending forward', 'Lifting', 'Rising from sitting', 'Rolling over in bed', 'Walking long distance'],
  },
  Hip: {
    posture: ['*Pelvic height discrepancy (higher side)', 'Anterior pelvic tilt', 'Posterior pelvic tilt', '*Hip held in external rotation', '*Hip held in flexion', '*Gluteal atrophy', '*Leg length difference (measured, shorter side)'],
    motor: ['*Poor gluteus maximus activation in hip extension', '*Insufficient gluteus medius control in single-leg stance', '*Femoral adduction and medial rotation during squat', '*Compensatory lumbar and pelvic rotation during hip movement', 'Insufficient deep trunk stabilizer activity'],
    length: ['*Hip flexors (iliopsoas)', '*Rectus femoris', '*Hamstrings', '*Adductors', '*TFL / ITB', '*Piriformis'],
    palp: ['*Greater trochanter', '*Gluteus medius', '*Piriformis', '*Iliopsoas', '*Adductor origin', '*TFL', '*Ischial tuberosity'],
    joint: ['*Hip hypomobility (posterior glide)', '*Hip hypomobility (inferior glide)', '*Capsular pattern (IR > flexion > abduction)'],
    gait: ['Antalgic gait', '*Trendelenburg gait', '*Decreased hip extension in terminal stance', '*Decreased stance time', '*Decreased push-off', 'Difficulty with sit-to-stand'],
    agg: ['Walking', 'Stairs', 'Prolonged sitting', 'Rising from sitting', 'Lying on the affected side', 'Putting on shoes / socks', 'Running / sport', 'Squatting'],
  },
  Knee: {
    posture: ['Genu varum', 'Genu valgum', 'Genu recurvatum', '*Swelling / effusion', '*Quadriceps atrophy', '*VMO atrophy', '*Decreased medial longitudinal arch', '*Patella alta / lateral tilt'],
    motor: ['*Decreased terminal knee extension control', '*Hypoactive vastus medialis with tensioned vastus lateralis and TFL', '*Lateral patellar tracking (observed)', '*Dynamic knee valgus during squat or step-down', '*Insufficient hip abductor control in single-leg tasks', '*Decreased eccentric hamstring control'],
    length: ['*Quadriceps', '*Hamstrings', '*ITB / TFL', '*Gastrocnemius-soleus', '*Hip flexors (iliopsoas)'],
    palp: ['*Medial joint line', '*Lateral joint line', '*Patellar tendon', '*Quadriceps tendon', '*Medial patellar facet', '*Lateral patellar facet', '*Pes anserinus', '*ITB (lateral femoral condyle)', '*MCL', '*Popliteal fossa'],
    joint: ['*Patellar hypomobility (medial glide)', '*Patellar hypomobility (superior/inferior glide)', '*Tibiofemoral hypomobility (flexion)', '*Tibiofemoral hypomobility (extension)', '*Proximal tibiofibular hypomobility'],
    gait: ['Antalgic gait', '*Decreased knee flexion in swing phase', '*Decreased stance time', '*Decreased heel strike at initial contact', 'Difficulty with stair negotiation', 'Difficulty with squatting'],
    agg: ['Stairs (up)', 'Stairs (down)', 'Squatting', 'Prolonged sitting with knees bent', 'Rising from sitting', 'Running', 'Jumping', 'Kneeling', 'Walking long distance'],
  },
  'Ankle/Foot': {
    posture: ['*Pes planus (decreased medial arch)', '*Swelling', '*Pitting edema', '*Rearfoot valgus', '*Rearfoot varus', '*Hallux valgus', '*Achilles tendon thickening', '*Calf atrophy'],
    motor: ['*Insufficient tibialis posterior activity', '*Insufficient peroneal activity', '*Excessive pronation in single-leg stance', '*Reduced single-leg balance', '*Insufficient foot intrinsic muscle activity', '*Unstable ankle with increased load on the knee'],
    length: ['*Gastrocnemius', '*Soleus', '*Plantar fascia', '*Tibialis posterior', '*Peroneals'],
    palp: ['*ATFL', '*CFL', '*Deltoid ligament', '*Achilles tendon (mid-portion)', '*Achilles insertion', '*Plantar fascia origin', '*Peroneal tendons', '*Tibialis posterior tendon', '*Sinus tarsi', '*Metatarsal heads'],
    joint: ['*Talocrural hypomobility (posterior talar glide)', '*Subtalar hypomobility', '*Midfoot hypomobility', '*First MTP hypomobility', '*Distal tibiofibular hypomobility'],
    gait: ['Antalgic gait', '*Decreased push-off', '*Decreased heel strike at initial contact', '*Decreased stance time', '*Early heel rise', '*Poor ankle motion during gait'],
    agg: ['Walking', 'Prolonged standing', 'Stairs', 'Running', 'Jumping', 'First steps in the morning', 'Uneven ground', 'Wearing certain shoes'],
  },
};

// Subjective: fixed phrases. [key, label on screen, text prefix in the chart, options, single choice?]
const SUBJ_GROUPS = [
  ['change', 'Since last session (patient report)', '', ['Improved', 'Slightly improved', 'No change', 'Worse', 'Flared up, then settled'], true],
  ['now', 'Current symptoms', 'Current symptoms', ['Pain at rest', 'Pain with movement', 'Stiffness', 'Morning stiffness', 'Night pain', 'Sleep disturbed by pain', 'Radiating pain', 'Numbness / tingling', 'Weakness', 'Giving way', 'Swelling', 'Headache', 'Muscle soreness after last treatment (1-2 days)', 'No pain at present']],
  ['agg', 'Aggravated by', 'Aggravated by', []], // filled from the region's agg list
  ['ease', 'Eased by', 'Eased by', ['Rest', 'Heat', 'Ice', 'Stretching', 'Home exercise', 'Changing position', 'Medication', 'Treatment session']],
  ['hep', 'Home exercise', 'Home exercise program', ['Done daily', 'Done 2-3 times a week', 'Done occasionally', 'Not done'], true],
  ['func', 'Function', 'Function', ['ADL without restriction', 'ADL still limited', 'Work without restriction', 'Work still limited', 'Returned to gym / sport', 'Sport still limited', 'Sleeping well']],
];
const CHANGE_TEXT = { 'Improved': 'improvement', 'Slightly improved': 'slight improvement', 'No change': 'no change', 'Worse': 'worsening',
  'Flared up, then settled': 'a temporary flare-up that has since settled' };

// Assessment: the therapist's taps only. The app never infers improvement from the numbers.
// Assessment lists (clinical advisor review 2026-12-19, owner approved). "Tolerated treatment well" was removed on purpose.
const RESPONSE = ['Pain decreased after treatment', 'ROM improved after treatment', 'Muscle tension decreased after treatment', 'Movement quality improved with cueing',
  'Less pain with the same movement', 'Mild soreness during exercise, settled after rest', 'No change immediately after treatment', 'Symptoms increased during treatment (session modified)'];
const ROM_RESPONSE = 'ROM improved after treatment'; // offered only on a day ROM was measured
const DEFICITS = ['pain', 'ROM deficit', 'strength deficit', 'motor control deficit', 'flexibility deficit', 'joint hypomobility', 'balance deficit'];
const ACTIVITIES = {
  'Cervical': ['turning the head to check the blind spot while driving', 'working at a computer', 'sleeping through the night', 'reading or using a phone', 'lifting and carrying groceries'],
  'Shoulder': ['reaching an overhead shelf', 'washing or combing hair', 'putting on a jacket', 'reaching behind the back', 'lifting and carrying groceries', 'sleeping on the affected side', 'gym pressing exercises'],
  'Elbow': ['gripping and lifting a bag', 'opening a jar or door', 'typing or using a mouse', 'lifting a pan', 'racquet sport or gym training'],
  'Wrist/Hand': ['typing', 'opening a jar', 'pushing up from a chair', 'preparing meals', 'carrying a bag'],
  'Lumbar': ['sitting at work', 'standing', 'bending to pick up an object from the floor', 'lifting from the floor', 'walking', 'housework', 'prayer positions'],
  'Hip': ['walking', 'climbing stairs', 'putting on shoes and socks', 'rising from a chair', 'squatting', 'standing on one leg'],
  'Knee': ['climbing and descending stairs', 'squatting', 'rising from a chair', 'walking', 'kneeling or praying', 'running'],
  'Ankle/Foot': ['walking on uneven ground', 'climbing stairs', 'standing at work', 'the first steps in the morning', 'running'],
};
const SKILLED = ['manual techniques adjusted to symptom response', 'exercise progression based on reassessment findings', 'correction of compensatory movement during exercise', 'graded loading for return to work or sport'];
const OUTLOOK = ['Further improvement is expected within the goal period.', 'Progress has slowed; treatment plan modified.', 'Goals nearly met; discharge planning started.'];

// Plan extras. Education phrases are shortened from the template's Education sheet.
const EDUCATION = ['Posture education (sitting / standing)', 'HEP reviewed for correct technique', 'HEP updated', 'Self-stretching instruction', 'Self-mobilization / self-release instruction',
  'Sleeping position education', 'Ergonomic / workstation advice', 'Activity modification advice', 'Load management for gym / sport', 'Swelling management advice', 'Pain education (pain mechanisms, pacing)'];
const NEXT_PLAN = ['Continue current treatment plan.', 'Progress exercise load and repetitions.', 'Progress to functional and sport-specific training.', 'Add balance and proprioception training.',
  'Focus on pain control, then progress active exercise.', 'Re-evaluate at the next visit.', 'Review HEP at the next visit.', 'Reduce treatment frequency.', 'Plan discharge with independent HEP.', 'Refer to physician if no meaningful improvement by re-evaluation.'];
const FREQ = ['1x/week', '2x/week', '3x/week'];

const SHOULDER_TX = {
  mt: ['Soft tissue release (shoulder, parascapular)', 'Myofascial release (pec minor, rotator cuff, upper trapezius)', 'GH joint play and mobilization',
    'GH inferior glide', 'Grade 1-2 distraction and gliding', 'MWM for elevation', 'Scapular mobilization', 'Thoracic spine mobilization', 'Neural mobilization', 'PROM/AAROM within pain-free range'],
  te: ['Scapular motor control training', 'Scapular stabilization exercise', 'ER strengthening with Thera-band', 'Scapular retraction rows',
    'Serratus anterior, middle and lower trapezius exercise', 'Stretching (pec minor, posterior cuff)', 'Pendulum exercise', 'Closed-chain stability exercise', 'Thoracic extension/rotation mobility'],
  ta: ['Functional reaching and lifting training', 'Push-pull training', 'Overhead task training',
    'Multi-plane reaching tasks', 'Functional lifting and carrying', 'Reaching with trunk stabilization', 'Sit-to-stand with reaching',
    'Desk-work posture and reaching training', 'Sport-specific task training (throwing, swinging, pressing)', 'Graded return to weight training'],
};
// Other regions' treatment lists are appended below as TX_REGIONS (generated from the template's "<region> 2" sheets).
// Note: only the cervical sheet has a Therapeutic Activities column; the other regions' "ta" lists are standard functional activities (approved by the owner 2026-12-20).
const TX_REGIONS = Object.assign({ Shoulder: SHOULDER_TX }, {
 "Cervical": {
  "mt": [
   "Suboccipital manual stretch and release",
   "Myofascial and trigger point release (UT, levator, rhomboids)",
   "Soft tissue release (neck, shoulder girdle)",
   "Cervicothoracic joint mobilization",
   "Cervical facet joint mobilization",
   "Manual cervical traction / distraction",
   "MET stretching of neck muscles",
   "Neural tissue mobilization (neck, shoulders)",
   "PA and lateral glide mobilization (C4-T2)",
   "C1-2 rotation mobilization with deep friction massage"
  ],
  "te": [
   "Cervical SNAG exercise with towel",
   "Deep neck flexor activation (craniocervical flexion)",
   "Deep cervical extensor activation in prone",
   "Cervical rotation with ball on wall",
   "Seated row with Thera-band",
   "Thoracic mobility exercise with foam roller",
   "Neck and upper back stretching exercise",
   "Postural correction exercise with a wand",
   "Pectoralis major/minor elongation on foam roller",
   "Breathing exercise and ventilatory muscle training"
  ],
  "ta": [
   "Postural correction training for desk work and phone use",
   "Wall push-up with cervical neutral alignment",
   "Functional reaching with cervical stability",
   "Simulated work tasks with head-trunk coordination",
   "Tall kneeling with controlled head rotation",
   "Head-mounted laser tracking on foam pad",
   "Wall squat with sustained chin tuck",
   "Simulated floor lifting with cervical neutral",
   "Sit-to-stand with neutral cervical posture",
   "Loaded carry with chin tuck"
  ]
 },
 "Elbow": {
  "mt": [
   "Elbow joint mobilization and traction",
   "Soft tissue release (elbow, forearm)",
   "Muscle energy technique (elbow, forearm)",
   "Friction and soft tissue mobilization (forearm)",
   "Humeroradial joint mobilization",
   "Pronator teres and FCR tendon mobilization",
   "ECRB and EDC soft tissue mobilization",
   "Elbow joint distraction (Grade I-II)",
   "Anterior glide of olecranon (Grade II-III)",
   "Ulnar distraction with distal glide"
  ],
  "te": [
   "Forearm muscle stretching (epicondyle attachments)",
   "Hold-relax with motor control training",
   "Wrist extensor stretching",
   "Isometric contraction within pain-free range",
   "AROM of wrist and fingers",
   "Controlled movement with free weights",
   "Eccentric exercise (low weight, high repetitions)",
   "Supinator/pronator eccentric exercise with Thera-band",
   "ER strengthening with Thera-band",
   "Foam roller self-release (rhomboid, teres minor, forearm)"
  ],
  "ta": [
   "Gripping and lifting task training",
   "Push/pull task training",
   "Carrying task training (grocery bags)",
   "Functional reaching and lifting training",
   "Keyboard and mouse ergonomic training",
   "Twisting task training (door handle, jar opening)",
   "Tool-use simulation",
   "Weight-bearing through upper limb training",
   "Return-to-gym task training"
  ]
 },
 "Wrist/Hand": {
  "mt": [
   "Wrist joint mobilization and traction",
   "Soft tissue release (wrist, forearm)",
   "Muscle energy technique (wrist, forearm)",
   "Interphalangeal joint mobilization",
   "Carpal joint mobilization",
   "Soft tissue mobilization (lumbricals, forearm muscles)",
   "Gentle manual therapy on TFCC",
   "Soft tissue mobilization (EPB, APL tendons)",
   "Proximal radioulnar joint mobilization",
   "1st metacarpal base glide and 1st MCP mobilization"
  ],
  "te": [
   "Forearm muscle stretching (epicondyle attachments)",
   "Hold-relax with motor control training",
   "Finger and forearm muscle stretching",
   "Static and eccentric strengthening exercise",
   "Muscle re-education exercise",
   "AROM of wrist and fingers",
   "Controlled movement with free weights",
   "Eccentric exercise with dumbbell (low weight, high reps)",
   "EPB/APL eccentric re-education training",
   "Thumb abduction/flexion/extension/adduction exercise"
  ],
  "ta": [
   "Grip and pinch task training",
   "Fine motor task training (buttons, writing)",
   "Keyboard and mouse ergonomic training",
   "Lifting with neutral wrist position training",
   "Meal preparation task simulation",
   "Reaching for items on shelves training",
   "Twisting task training (jar, door handle)",
   "Weight-bearing through wrist training",
   "Carrying task training"
  ]
 },
 "Lumbar": {
  "mt": [
   "Deep tissue release (abdominals, iliopsoas)",
   "Soft tissue massage (paraspinals, QL, gluteals)",
   "Graston technique (posterior superficial back line)",
   "Hip flexor release with release ball",
   "Myofascial release (mid-back, thoracolumbar)",
   "Lumbar facet joint mobilization",
   "Lumbar PA mobilization (L2-5, Grade III)",
   "Lumbar and SI joint mobilization with manual traction",
   "Lumbar/thoracic rotational mobilization in side-lying",
   "Mulligan technique with lumbar flexion in sitting"
  ],
  "te": [
   "Thoracic rotation exercise in side-lying",
   "Single-leg standing on Bosu",
   "SLR with lumbar neutral (core activation)",
   "Lumbopelvic and lumbosacral mobility training",
   "Transverse abdominis strengthening (drawing-in maneuver)",
   "Side plank progression (QL, obliques)",
   "Bird dog exercise with gym ball",
   "Stretching (hamstrings, calves, ITB, paraspinals, QL)",
   "Diaphragmatic breathing exercise",
   "Hip-hinge motion training with foam roller"
  ],
  "ta": [
   "Lifting and carrying mechanics training",
   "Forward bending and floor pick-up training",
   "Sit-to-stand training",
   "Squat training for low-seat transfers",
   "Household task simulation (vacuuming, mopping, laundry)",
   "Sitting and standing posture training for desk work",
   "Prolonged standing tolerance training",
   "Bed mobility and transfer training",
   "Stair negotiation training"
  ]
 },
 "Hip": {
  "mt": [
   "Hip AP glide mobilization (Grade II-III)",
   "Myofascial release (anterior thigh)",
   "Hip joint play and mobilization",
   "Soft tissue release (hip, gluteal region)",
   "Hip joint mobilization with manual traction",
   "Soft tissue release (quadriceps, hamstring, TFL, ITB)",
   "Soft tissue release (inguinal, adductor, rectus femoris)",
   "Lumbar/hip manipulation with gluteal myofascial release",
   "Deep tissue release (popliteus, hamstring, gluteus maximus)",
   "ART with Graston tool (quadriceps)"
  ],
  "te": [
   "90/90 hip stretching",
   "Gluteal activation in side-lying with ball",
   "Stretching (calf, ITB, hip)",
   "Hip motor control and stability training",
   "Lumbopelvic and hip joint mobility training",
   "Posture correction exercise",
   "Posture awareness and balance training",
   "Dynamic hip joint stability exercise",
   "Stretching (hamstring, hip flexor, quadriceps)",
   "Strengthening (quadriceps, gluteals, VMO)"
  ],
  "ta": [
   "Sit-to-stand training",
   "Stair negotiation training",
   "Gait training with heel-to-toe sequencing",
   "Squat training for low-seat transfers",
   "Single-leg stance functional training",
   "Lifting from floor with correct body mechanics",
   "Floor-to-stand transfer training (half-kneel strategy)",
   "Carrying task training",
   "Household task simulation (vacuuming, mopping, laundry)"
  ]
 },
 "Knee": {
  "mt": [
   "Mulligan mobilization with movement (knee)",
   "ART with Graston tool (hamstring)",
   "Graston technique (rectus femoris)",
   "Patellofemoral joint mobilization",
   "Supra- and infrapatellar glides (Grade II-IV)",
   "Deep tissue release (popliteus, hamstring, gluteus maximus)",
   "Knee joint play and mobilization",
   "Knee joint mobilization with manual traction",
   "Soft tissue release (knee ligaments and muscles)",
   "MET, positional release and functional massage (knee, thigh)"
  ],
  "te": [
   "Shin box exercise with isometric hold",
   "Bird dog exercise with gym ball",
   "Backward rocking with hip distraction",
   "Posterior hip capsule stretching with box",
   "Single-leg lunge and single-leg standing",
   "Isometric quadriceps contraction in sitting",
   "Stretching (hamstring, calf, hip flexor, quadriceps, ITB)",
   "Strengthening (quadriceps, gluteals, VMO)",
   "Isometric and isotonic exercise (knee, lower extremity)",
   "Posture and proprioception training (knee, lower extremity)"
  ],
  "ta": [
   "Sit-to-stand training",
   "Stair negotiation training",
   "Squat training for low-seat transfers",
   "Gait training with heel-to-toe sequencing",
   "Step-up and step-down training",
   "Single-leg stance functional training",
   "Lifting from floor with correct body mechanics",
   "Carrying task training",
   "Return-to-sport movement training"
  ]
 },
 "Ankle/Foot": {
  "mt": [
   "Ankle joint play and mobilization",
   "Soft tissue release (ankle, shin)",
   "Ankle joint mobilization with manual traction",
   "MET, positional release and functional massage (ankle, shin)",
   "Soft tissue mobilization (ankle ligaments, peroneal tendon)",
   "ART with Graston (Achilles tendon, gastrocnemius)",
   "Metatarsal joint mobilization",
   "Myofascial release (peroneal fascia)",
   "Tarsal plantar/dorsal glide mobilization",
   "Proximal phalanx dorsal glide (toe extension)"
  ],
  "te": [
   "Isometric and isotonic exercise (calf, ankle)",
   "Posture and proprioception training (ankle, lower extremity)",
   "Ankle muscle re-education with isotonic exercise",
   "Achilles tendon and calf stretching",
   "Toe gripping exercise (foot intrinsics)",
   "Plantar fascia stretching with roller",
   "MTP extension stretching",
   "Towel crumple exercise",
   "Medial longitudinal arch raising (foot doming)",
   "Heel and toe raise exercise"
  ],
  "ta": [
   "Gait training with heel-to-toe sequencing",
   "Stair negotiation training",
   "Single-leg balance training on unstable surface",
   "Sit-to-stand training",
   "Lunge and single-leg deadlift functional training",
   "Uneven surface walking training",
   "Step-up and step-down training",
   "Carrying task training",
   "Return-to-running movement training"
  ]
 }
});

// ROM, MMT and special tests: generated from company/charting-app-planning/special-tests-by-region.json
// (Seo Taeung, checked against Magee / Daniels, 2026-12-18; items he marked unverified are listed in the KO.md next to it).
const BOOK = {
 "Shoulder": {
  "rom": [
   "*Flexion",
   "*Abduction",
   "*ER (90° abd)",
   "*IR (90° abd)",
   "*Extension"
  ],
  "mmt": [
   "*External rotation",
   "*Internal rotation",
   "*Abduction / scaption",
   "*Flexion",
   "*Scapular (serratus / lower trap)"
  ],
  "tests": [
   [
    "RC pain",
    "Painful arc",
    "Subacromial tissues; AC joint if 170–180° · + if: Pain during 60–120° active abduction",
    true,
    true
   ],
   [
    "RC pain",
    "Hawkins-Kennedy",
    "Supraspinatus; RC-related pain (provocation) · + if: Pain with passive IR at 90° flexion",
    true,
    true
   ],
   [
    "Rotator cuff",
    "Resisted ER (infraspinatus test)",
    "Infraspinatus; RC tendinopathy or tear · + if: Pain or weakness on resisted ER, elbow at side",
    true,
    true
   ],
   [
    "Rotator cuff",
    "Drop arm",
    "Supraspinatus; full-thickness tear · + if: Cannot lower arm slowly from 90° abduction",
    true,
    true
   ],
   [
    "Rotator cuff",
    "ER lag sign",
    "Infraspinatus, supraspinatus; full-thickness tear · + if: Cannot hold passive max ER; arm springs back",
    true,
    true
   ],
   [
    "Rotator cuff",
    "Belly press",
    "Subscapularis; tear · + if: Elbow drops back or wrist flexes to press",
    true,
    true
   ],
   [
    "Instability",
    "Apprehension + Relocation",
    "Anterior capsule/labrum; anterior instability · + if: Apprehension at 90° abd + ER, relieved by posterior push",
    false,
    true
   ],
   [
    "Instability",
    "Sulcus sign",
    "Inferior GH stability; MDI if + with Feagin · + if: Sulcus below acromion on inferior traction",
    false,
    true
   ],
   [
    "Biceps",
    "Speed's",
    "Biceps long head; biceps tendinopathy · + if: Bicipital groove pain on resisted forward flexion",
    false,
    true
   ],
   [
    "AC joint",
    "Cross-body adduction",
    "AC joint pathology · + if: AC joint pain on horizontal adduction",
    false,
    true
   ]
  ]
 },
 "Knee": {
  "rom": [
   "*Flexion",
   "*Extension",
   "*Extension lag (active vs passive)"
  ],
  "mmt": [
   "*Knee extension (quadriceps)",
   "*Knee flexion (hamstrings)",
   "*Hip abduction"
  ],
  "tests": [
   [
    "Effusion",
    "Stroke (sweep) test",
    "Joint effusion grade · + if: Fluid wave returns to medial knee after sweep",
    true,
    true
   ],
   [
    "Ligament",
    "Lachman",
    "ACL; anterior tibial translation · + if: Increased translation or soft end-feel vs other side",
    true,
    true
   ],
   [
    "Ligament",
    "Valgus stress 0°/30°",
    "MCL (30°); capsule/cruciates if lax at 0° · + if: Medial gapping or pain vs other side",
    true,
    true
   ],
   [
    "Ligament",
    "Varus stress 0°/30°",
    "LCL (30°); posterolateral corner if lax at 0° · + if: Lateral gapping or pain vs other side",
    true,
    true
   ],
   [
    "Ligament",
    "Posterior sag",
    "PCL; posterior tibial sag at 90° flexion · + if: Tibia sags back vs other side",
    false,
    true
   ],
   [
    "Ligament",
    "Pivot shift",
    "ACL; anterolateral rotatory instability · + if: Clunk/subluxation reduction near 20–40° flexion",
    false,
    true
   ],
   [
    "Meniscus",
    "Joint line tenderness",
    "Meniscus or joint line pathology · + if: Pain on palpation of joint line",
    true,
    true
   ],
   [
    "Meniscus",
    "McMurray",
    "Meniscal tear · + if: Painful click/clunk at joint line",
    true,
    true
   ],
   [
    "Meniscus",
    "Thessaly (20°)",
    "Meniscal tear; loaded rotation · + if: Joint line pain or catching with rotation",
    false,
    true
   ],
   [
    "Patellofemoral",
    "Squat pain",
    "Patellofemoral pain (functional provocation) · + if: Anterior knee pain during squat",
    false,
    true
   ],
   [
    "Patellofemoral",
    "Patellar apprehension",
    "Lateral patellar instability · + if: Apprehension on lateral patellar glide",
    false,
    true
   ],
   [
    "ITB",
    "Noble compression",
    "Iliotibial band friction · + if: Lateral femoral condyle pain near 30° flexion",
    false,
    true
   ]
  ]
 },
 "Lumbar": {
  "rom": [
   "Flexion",
   "Extension",
   "*Side flexion",
   "Repeated movement response"
  ],
  "mmt": [
   "Trunk flexion",
   "Trunk extension",
   "*Pelvic elevation (QL)",
   "*Hip extension",
   "*Myotomes L2–S1 (key muscles)"
  ],
  "tests": [
   [
    "Directional preference",
    "Repeated movements",
    "Directional preference; symptom response · + if: Centralisation or peripheralisation of symptoms",
    true,
    false
   ],
   [
    "Neural tension",
    "SLR",
    "L4–S1 nerve root; sciatic tension · + if: Leg symptoms between 30–70°; record angle",
    true,
    true
   ],
   [
    "Neural tension",
    "Slump",
    "Neuromeningeal tension · + if: Symptoms reproduced, eased by neck extension",
    true,
    false
   ],
   [
    "Neural tension",
    "Crossed SLR",
    "Large disc herniation · + if: Raising well leg reproduces affected-leg pain",
    false,
    true
   ],
   [
    "Neural tension",
    "Prone knee bend",
    "Femoral nerve; L2–L4 root · + if: Anterior thigh pain on knee flexion, prone",
    false,
    true
   ],
   [
    "Neuro screen",
    "Dermatomes / reflexes / myotomes",
    "Nerve root conduction · + if: Deficit vs other side",
    true,
    true
   ],
   [
    "Instability",
    "Passive lumbar extension",
    "Lumbar structural instability · + if: Low back pain on passive lifting of both legs",
    false,
    false
   ],
   [
    "Instability",
    "Prone instability test",
    "Lumbar instability; stabilisation responder · + if: Pain on PA eases when legs lifted",
    false,
    false
   ],
   [
    "SIJ provocation",
    "SIJ distraction",
    "SIJ pain provocation · + if: Familiar SIJ pain",
    false,
    true
   ],
   [
    "SIJ provocation",
    "Thigh thrust",
    "SIJ pain provocation · + if: Familiar SIJ pain",
    false,
    true
   ],
   [
    "SIJ provocation",
    "SIJ compression",
    "SIJ pain provocation · + if: Familiar SIJ pain",
    false,
    true
   ],
   [
    "SIJ provocation",
    "Sacral thrust",
    "SIJ pain provocation · + if: Familiar SIJ pain",
    false,
    false
   ],
   [
    "SIJ provocation",
    "Gaenslen",
    "SIJ pain provocation · + if: Familiar SIJ pain",
    false,
    true
   ]
  ]
 },
 "Cervical": {
  "rom": [
   "Flexion",
   "Extension",
   "*Rotation",
   "*Side flexion"
  ],
  "mmt": [
   "Craniocervical flexion (CCFT)",
   "Cervical flexion",
   "Cervical extension",
   "*Scapular (lower/middle trap)"
  ],
  "tests": [
   [
    "Radiculopathy",
    "Spurling",
    "Foraminal compression; nerve root · + if: Arm pain reproduced with extension + side flexion + compression",
    true,
    true
   ],
   [
    "Radiculopathy",
    "Distraction",
    "Nerve root; symptom relief · + if: Arm symptoms ease with traction",
    true,
    false
   ],
   [
    "Radiculopathy",
    "ULTT A (median)",
    "Median nerve / C5–C7 neural tension · + if: Symptoms reproduced, changed by neck side flexion",
    true,
    true
   ],
   [
    "Radiculopathy",
    "Rotation < 60°",
    "Part of radiculopathy cluster (from ROM) · + if: Rotation to involved side < 60°",
    true,
    true
   ],
   [
    "Motor control",
    "CCFT",
    "Deep neck flexor endurance · + if: Cannot hold stage (22–30 mmHg) 10 s without substitution",
    true,
    false
   ],
   [
    "Headache",
    "Flexion-rotation test",
    "C1–C2 rotation; cervicogenic headache · + if: Rotation < 32° or ≥10° side difference",
    false,
    true
   ],
   [
    "Upper cervical",
    "Sharp-Purser",
    "Atlantoaxial instability (transverse lig.) · + if: Clunk or symptom relief on posterior glide",
    false,
    false
   ],
   [
    "Upper cervical",
    "Alar ligament stress",
    "Alar ligament integrity · + if: Excess motion with side flexion/rotation",
    false,
    false
   ],
   [
    "Myelopathy",
    "Hoffmann",
    "Upper motor neuron sign · + if: Thumb/finger flexion on nail flick → refer",
    false,
    true
   ],
   [
    "Myelopathy",
    "Lhermitte",
    "Spinal cord irritation · + if: Electric shock down spine on neck flexion → refer",
    false,
    false
   ]
  ]
 },
 "Hip": {
  "rom": [
   "*Flexion",
   "*Extension",
   "*Abduction",
   "*IR (90° flexion)",
   "*ER (90° flexion)"
  ],
  "mmt": [
   "*Hip abduction (glut med)",
   "*Hip extension (glut max)",
   "*Hip flexion",
   "*Hip ER / IR",
   "*Hip adduction"
  ],
  "tests": [
   [
    "Intra-articular",
    "FADIR",
    "Anterior hip / FAI, labrum; rule-out · + if: Groin pain with flexion + adduction + IR",
    true,
    true
   ],
   [
    "Intra-articular",
    "FABER",
    "Hip joint, SIJ or iliopsoas · + if: Pain or knee height asymmetry",
    true,
    true
   ],
   [
    "Intra-articular",
    "Scour",
    "Hip joint surface / labrum · + if: Pain or grinding on loaded arc",
    false,
    true
   ],
   [
    "Intra-articular",
    "Log roll",
    "Hip joint (intra-articular) · + if: Pain or increased ER vs other side",
    false,
    true
   ],
   [
    "Intra-articular",
    "Resisted SLR",
    "Hip joint / hip flexors · + if: Groin pain on resisted SLR at 30°",
    false,
    true
   ],
   [
    "Muscle length",
    "Thomas",
    "Hip flexor / rectus femoris length · + if: Thigh rises off bed or knee extends",
    true,
    true
   ],
   [
    "Muscle length",
    "Ober",
    "ITB / TFL length · + if: Leg does not drop to adduction",
    false,
    true
   ],
   [
    "Lateral hip",
    "Trendelenburg",
    "Hip abductor function · + if: Pelvis drops on unsupported side",
    true,
    true
   ],
   [
    "Lateral hip",
    "30-s single-leg stance",
    "Gluteal tendinopathy (GTPS) · + if: Lateral hip pain within 30 s",
    false,
    true
   ]
  ]
 },
 "Ankle/Foot": {
  "rom": [
   "*Dorsiflexion (weight-bearing lunge)",
   "*Plantarflexion",
   "*Inversion",
   "*Eversion"
  ],
  "mmt": [
   "*Plantarflexion (single-leg heel raise, count)",
   "*Dorsiflexion + inversion (tib. ant.)",
   "*Inversion (tib. post.)",
   "*Eversion (peronei)"
  ],
  "tests": [
   [
    "Lateral ligament",
    "Anterior drawer (ankle)",
    "ATFL · + if: Increased anterior talar translation vs other side",
    true,
    true
   ],
   [
    "Lateral ligament",
    "Talar tilt",
    "CFL · + if: Increased inversion tilt vs other side",
    true,
    true
   ],
   [
    "Balance",
    "Single-leg balance",
    "Postural control (CAI) · + if: Unable 20 s or more errors than other side",
    true,
    true
   ],
   [
    "Syndesmosis",
    "Squeeze test",
    "Syndesmosis / fibula stress fracture · + if: Distal leg pain when calf squeezed",
    false,
    true
   ],
   [
    "Syndesmosis",
    "External rotation (Kleiger)",
    "Syndesmosis / deltoid · + if: Pain on foot external rotation",
    false,
    true
   ],
   [
    "Achilles",
    "Thompson",
    "Achilles tendon rupture · + if: No plantarflexion when calf squeezed → refer",
    false,
    true
   ],
   [
    "Plantar fascia",
    "Windlass",
    "Plantar fascia · + if: Heel pain on passive great-toe extension",
    false,
    true
   ],
   [
    "Nerve",
    "Tinel (tarsal tunnel)",
    "Posterior tibial nerve · + if: Tingling distal to tap",
    false,
    true
   ],
   [
    "Fracture rule",
    "Ottawa ankle rules",
    "Need for X-ray (acute trauma only) · + if: Bony tenderness or cannot bear 4 steps → refer",
    false,
    true
   ]
  ]
 },
 "Elbow": {
  "rom": [
   "*Flexion",
   "*Extension",
   "*Supination",
   "*Pronation"
  ],
  "mmt": [
   "*Pain-free grip (kg)",
   "*Wrist extension",
   "*Wrist flexion",
   "*Elbow flexion",
   "*Elbow extension",
   "*Supination / pronation"
  ],
  "tests": [
   [
    "Lateral elbow",
    "Cozen's",
    "Common extensor origin; lateral elbow tendinopathy · + if: Lateral epicondyle pain on resisted wrist extension",
    true,
    true
   ],
   [
    "Lateral elbow",
    "Mill's",
    "Common extensor origin; passive stretch · + if: Lateral epicondyle pain on passive wrist flexion, elbow extended",
    false,
    true
   ],
   [
    "Lateral elbow",
    "Maudsley (resisted middle finger ext.)",
    "ECRB; lateral elbow tendinopathy · + if: Lateral epicondyle pain on resisted middle finger extension",
    false,
    true
   ],
   [
    "Medial elbow",
    "Medial epicondylalgia test",
    "Common flexor origin; medial elbow tendinopathy · + if: Medial epicondyle pain on passive wrist extension, elbow extended",
    false,
    true
   ],
   [
    "Ligament",
    "Valgus stress (elbow)",
    "UCL; medial laxity or pain · + if: Medial gapping, soft end-feel or pain vs other side",
    false,
    true
   ],
   [
    "Ligament",
    "Varus stress (elbow)",
    "LCL; lateral laxity or pain · + if: Lateral gapping or pain vs other side",
    false,
    true
   ],
   [
    "Nerve",
    "Elbow flexion test",
    "Ulnar nerve; cubital tunnel · + if: Ulnar-side tingling within 60 s of full elbow flexion",
    false,
    true
   ],
   [
    "Nerve",
    "Tinel's at elbow",
    "Ulnar nerve; cubital tunnel · + if: Tingling in ulnar distribution on tapping",
    false,
    true
   ]
  ]
 },
 "Wrist/Hand": {
  "rom": [
   "*Wrist flexion",
   "*Wrist extension",
   "*Radial deviation",
   "*Ulnar deviation",
   "*Supination / pronation"
  ],
  "mmt": [
   "*Grip (kg, dynamometer)",
   "*Wrist extension",
   "*Wrist flexion",
   "*Thumb abduction"
  ],
  "tests": [
   [
    "Carpal tunnel",
    "Phalen's",
    "Median nerve; carpal tunnel · + if: Median tingling within 60 s of full wrist flexion",
    true,
    true
   ],
   [
    "Carpal tunnel",
    "Tinel's at wrist",
    "Median nerve; carpal tunnel · + if: Median tingling on tapping carpal tunnel",
    true,
    true
   ],
   [
    "Carpal tunnel",
    "Carpal compression",
    "Median nerve; carpal tunnel · + if: Median tingling within 30 s of pressure",
    false,
    true
   ],
   [
    "Tendon",
    "Finkelstein's",
    "APL/EPB; de Quervain's · + if: Radial styloid pain vs other side",
    true,
    true
   ],
   [
    "Instability",
    "Watson (scaphoid shift)",
    "Scapholunate ligament; instability · + if: Clunk or dorsal wrist pain on scaphoid release",
    false,
    true
   ],
   [
    "TFCC",
    "Supination lift",
    "TFCC; ulnar-side wrist pain · + if: Ulnar wrist pain or difficulty lifting",
    false,
    true
   ],
   [
    "TFCC",
    "Ulnar fovea sign",
    "TFCC foveal tear / UT ligament · + if: Pain on pressing ulnar fovea",
    false,
    true
   ],
   [
    "Thumb",
    "Thumb CMC grind",
    "First CMC joint; osteoarthritis · + if: Pain or crepitus on axial load + rotation",
    false,
    true
   ]
  ]
 }
};
Object.entries(BOOK).forEach(([r, b]) => Object.assign(REGIONS[r], b));
// Normal ROM ranges from special-tests-by-region.json (book-checked by the clinical advisor). Shown only on tap.
const ROM_NORMAL = {"Shoulder": {"Flexion": "160–180°", "Abduction": "170–180°", "ER (90° abd)": "80–90°", "IR (90° abd)": "60–100°", "Extension": "50–60°"}, "Knee": {"Flexion": "0–135°", "Extension": "0–15° (hyperext.)", "Extension lag (active vs passive)": "0°"}, "Lumbar": {"Flexion": "40–60° (or fingertip-floor cm)", "Extension": "20–35°", "Side flexion": "15–20°", "Repeated movement response": "centralise / peripheralise"}, "Cervical": {"Flexion": "80–90°", "Extension": "70°", "Rotation": "70–90°", "Side flexion": "20–45°"}, "Hip": {"Flexion": "110–120°", "Extension": "10–15°", "Abduction": "30–50°", "IR (90° flexion)": "30–40°", "ER (90° flexion)": "40–60°"}, "Ankle/Foot": {"Dorsiflexion (weight-bearing lunge)": "≥10 cm or side diff < 2 cm", "Plantarflexion": "50°", "Inversion": "45–60°", "Eversion": "15–30°"}, "Elbow": {"Flexion": "140–150°", "Extension": "0–10° (hyperext.)", "Supination": "90°", "Pronation": "80–90°"}, "Wrist/Hand": {"Wrist flexion": "80–90°", "Wrist extension": "70–90°", "Radial deviation": "15°", "Ulnar deviation": "30–45°", "Supination / pronation": "90° / 80–90°"}};
// Start and end position per ROM movement; filled from the clinical advisor file when it arrives.
const ROM_HOW = {"Shoulder": {"Flexion": "Supine, knees bent, arm at side, thumb up → raise arm forward and overhead. Axis: lateral shoulder, below acromion.", "Abduction": "Supine or sitting, arm at side, palm forward → raise arm out to the side and overhead. Axis: front of shoulder, near coracoid.", "ER (90° abd)": "Supine, shoulder 90° abduction, elbow 90°, forearm vertical → rotate back of hand toward the bed by the head. Axis: olecranon.", "IR (90° abd)": "Supine, shoulder 90° abduction, elbow 90°, forearm vertical → rotate palm toward the bed by the hip; stop when scapula lifts. Axis: olecranon.", "Extension": "Prone, arm at side, elbow slightly bent → lift arm backward off the bed. Axis: lateral shoulder, below acromion."}, "Knee": {"Flexion": "Supine, knee straight → slide heel toward buttock. Axis: lateral femoral epicondyle.", "Extension": "Supine, heel on a small roll → straighten knee fully; record hyperextension or degrees short of 0°. Axis: lateral femoral epicondyle.", "Extension lag (active vs passive)": "Supine, measure passive extension first → patient actively straightens the knee; lag = passive minus active. Axis: lateral femoral epicondyle."}, "Lumbar": {"Flexion": "Standing, feet shoulder-width, knees straight → bend forward, hands toward floor. Inclinometers at T12 and S1, or fingertip-to-floor (cm).", "Extension": "Standing, feet shoulder-width, knees straight → lean backward, pelvis steady. Inclinometers at T12 and S1.", "Side flexion": "Standing, feet shoulder-width → slide hand down the side of the thigh, no rotation. Axis: S1 spinous process, or fingertip-to-floor (cm).", "Repeated movement response": "Standing or prone, record baseline symptoms → repeat one direction about 10 times, then record where symptoms moved. No goniometer."}, "Cervical": {"Flexion": "Sitting upright, back supported, looking ahead → chin toward chest. Axis: ear canal (or inclinometer on top of head).", "Extension": "Sitting upright, back supported, looking ahead → look up to the ceiling. Axis: ear canal (or inclinometer on top of head).", "Rotation": "Sitting upright, shoulders still, looking ahead → turn chin toward shoulder. Axis: center of top of head.", "Side flexion": "Sitting upright, shoulders still, looking ahead → ear toward shoulder, no rotation. Axis: C7 spinous process."}, "Hip": {"Flexion": "Supine, other leg flat → bring knee toward chest, knee bent. Axis: greater trochanter.", "Extension": "Prone, knee straight, pelvis flat → lift thigh off the bed. Axis: greater trochanter.", "Abduction": "Supine, knee straight, toes up → slide leg out to the side, pelvis level. Axis: ASIS of the tested side.", "IR (90° flexion)": "Sitting, hip and knee 90°, lower leg hanging → move foot outward. Axis: center of patella.", "ER (90° flexion)": "Sitting, hip and knee 90°, lower leg hanging → move foot inward. Axis: center of patella."}, "Ankle/Foot": {"Dorsiflexion (weight-bearing lunge)": "Standing, foot facing wall, heel down → bend knee to touch the wall, move foot back until the heel is about to lift. Measure big toe to wall (cm).", "Plantarflexion": "Sitting or supine, knee bent, ankle 90° → point foot down. Axis: lateral malleolus.", "Inversion": "Sitting, knee 90°, foot relaxed → turn sole inward. Axis: front of ankle, midway between malleoli.", "Eversion": "Sitting, knee 90°, foot relaxed → turn sole outward. Axis: front of ankle, midway between malleoli."}, "Elbow": {"Flexion": "Supine, arm at side, elbow straight, palm up → bend elbow, hand toward shoulder. Axis: lateral epicondyle.", "Extension": "Supine, arm at side, palm up, elbow bent → straighten elbow fully. Axis: lateral epicondyle.", "Supination": "Sitting, elbow 90° at side, thumb up → turn palm up. Axis: just medial to ulnar styloid (volar wrist).", "Pronation": "Sitting, elbow 90° at side, thumb up → turn palm down. Axis: just lateral to ulnar styloid (dorsal wrist)."}, "Wrist/Hand": {"Wrist flexion": "Forearm on table, palm down, hand over the edge, fingers relaxed → bend hand down. Axis: ulnar side of wrist (triquetrum).", "Wrist extension": "Forearm on table, palm down, hand over the edge, fingers relaxed → lift hand up. Axis: ulnar side of wrist (triquetrum).", "Radial deviation": "Forearm and hand flat on table, palm down → move hand toward thumb side. Axis: capitate (dorsal wrist).", "Ulnar deviation": "Forearm and hand flat on table, palm down → move hand toward little finger side. Axis: capitate (dorsal wrist).", "Supination / pronation": "Sitting, elbow 90° at side, thumb up → turn palm up, then palm down. Axis: ulnar styloid."}};
// Muscle lists for length and palpation from muscles-by-region.json (clinical advisor, 2026-12-19). `first` = how many show before "More".
const MUSCLES = {"Cervical": {"length": ["*Upper trapezius", "*Levator scapulae", "Suboccipitals", "*Scalenes", "*SCM", "*Pectoralis minor", "*Splenius capitis / cervicis", "*Semispinalis capitis", "*Cervical paraspinals"], "palp": ["*Upper trapezius", "*Levator scapulae", "Suboccipitals", "*Cervical paraspinals", "*Scalenes", "*Rhomboids", "*SCM", "*Splenius capitis", "*Splenius cervicis", "*Semispinalis capitis", "*Longissimus capitis (mastoid)", "*Middle trapezius", "*Suprahyoid muscles", "*Infrahyoid muscles", "*Cervical facet joints", "Cervical spinous processes", "*First rib"], "first": {"length": 6, "palp": 7}}, "Shoulder": {"length": ["*Pectoralis minor", "*Pectoralis major (clavicular)", "*Pectoralis major (sternal)", "*Latissimus dorsi", "*Upper trapezius", "*Levator scapulae", "*Posterior shoulder tightness", "*Teres major", "*Infraspinatus / teres minor", "*Subscapularis", "*Posterior deltoid", "*Anterior deltoid", "*Biceps long head", "*Triceps long head", "*Coracobrachialis", "*Rhomboids / middle trapezius"], "palp": ["*Supraspinatus", "*Infraspinatus", "*Biceps long head", "*Upper trapezius", "*Pectoralis minor", "*Subscapularis", "*AC joint", "*Levator scapulae", "*Anterior deltoid", "*Middle deltoid", "*Posterior deltoid", "*Teres minor", "*Teres major", "*Latissimus dorsi", "*Pectoralis major (clavicular)", "*Pectoralis major (sternal)", "*Middle trapezius", "*Lower trapezius", "*Rhomboid major", "*Rhomboid minor", "*Serratus anterior", "*Coracobrachialis", "*Biceps short head", "*Triceps long head", "*Subclavius", "*Coracoid process", "*Greater tubercle", "*SC joint"], "first": {"length": 7, "palp": 8}}, "Elbow": {"length": ["*Wrist extensors", "*Wrist flexors", "*Biceps", "*Triceps", "*Brachialis", "*Brachioradialis", "*Pronator teres", "*Supinator", "*Finger flexors", "*Finger extensors"], "palp": ["*Lateral epicondyle", "*Medial epicondyle", "*Common extensor origin", "*Common flexor origin", "*Radial head", "*Olecranon", "*ECRB", "*ECRL", "*Extensor digitorum", "*ECU", "*Brachioradialis", "*Supinator", "*Biceps (distal tendon)", "*Brachialis", "*Triceps", "*Anconeus", "*Pronator teres", "*FCR", "*Palmaris longus", "*FCU", "*FDS", "*Cubital tunnel (ulnar nerve)", "*UCL (elbow)", "*LCL (elbow)"], "first": {"length": 4, "palp": 6}}, "Wrist/Hand": {"length": ["*Wrist flexors", "*Wrist extensors", "*Thumb adductor / web space", "*Finger flexors (FDS / FDP)", "*Finger extensors (EDC)", "*Flexor pollicis longus", "*EPL / EPB / APL (thumb extensors)", "*Intrinsics (interossei / lumbricals)"], "palp": ["*Radial styloid", "*Anatomical snuffbox", "*TFCC / ulnar fovea", "*Carpal tunnel", "*First CMC joint", "*Dorsal wrist", "*APL / EPB tendons (1st compartment)", "*ECRL / ECRB tendons", "*EPL tendon", "*Extensor digitorum tendons", "*Extensor indicis", "*Extensor digiti minimi", "*ECU tendon", "*FCR tendon", "*Palmaris longus tendon", "*FCU tendon", "*FDS / FDP tendons", "*Flexor pollicis longus", "*Pronator quadratus", "*Abductor pollicis brevis", "*Flexor pollicis brevis", "*Opponens pollicis", "*Adductor pollicis", "*Abductor digiti minimi", "*Flexor digiti minimi", "*Opponens digiti minimi", "*Dorsal interossei", "*Palmar interossei", "*Lumbricals", "*A1 pulley", "*Lunate / scapholunate interval", "*Pisiform", "*Hook of hamate"], "first": {"length": 3, "palp": 6}}, "Lumbar": {"length": ["*Hamstrings", "*Hip flexors (iliopsoas)", "*Rectus femoris", "*Quadratus lumborum", "*Piriformis", "Lumbar paraspinals", "*TFL / ITB", "*Latissimus dorsi", "*Gluteus maximus", "*Hip adductors", "Rectus abdominis", "*Obliques (external / internal)"], "palp": ["*Lumbar paraspinals", "*Quadratus lumborum", "*Gluteus medius", "*Piriformis", "*SIJ", "L4-L5 segment", "L5-S1 segment", "*Iliocostalis lumborum", "*Longissimus thoracis", "*Multifidus", "*Latissimus dorsi", "*Gluteus maximus", "*Iliopsoas", "Rectus abdominis", "*External oblique", "*Internal oblique", "*Iliac crest", "*PSIS", "L1-L2 segment", "L2-L3 segment", "L3-L4 segment", "*Lumbar facet joints", "Coccyx"], "first": {"length": 6, "palp": 7}}, "Hip": {"length": ["*Hip flexors (iliopsoas)", "*Rectus femoris", "*Hamstrings", "*Adductors", "*TFL / ITB", "*Piriformis", "*Gluteus maximus", "*Gracilis", "*Sartorius", "*Hip external rotators", "*Hip internal rotators"], "palp": ["*Greater trochanter", "*Gluteus medius", "*Piriformis", "*Iliopsoas", "*Adductor origin", "*TFL", "*Ischial tuberosity", "*Gluteus maximus", "*Gluteus minimus", "*Sartorius", "*Rectus femoris (proximal)", "*Pectineus", "*Adductor longus", "*Adductor brevis", "*Adductor magnus", "*Gracilis", "*Biceps femoris (long head)", "*Semitendinosus", "*Semimembranosus", "*Quadratus femoris", "*Deep external rotators (gemelli / obturator internus)", "*ASIS", "*AIIS", "*Inguinal ligament", "Pubic symphysis"], "first": {"length": 6, "palp": 7}}, "Knee": {"length": ["*Quadriceps", "*Hamstrings", "*ITB / TFL", "*Gastrocnemius-soleus", "*Hip flexors (iliopsoas)", "*Rectus femoris", "*Medial hamstrings (semitendinosus / semimembranosus)", "*Lateral hamstrings (biceps femoris)", "*Gastrocnemius", "*Soleus", "*Hip adductors", "*Gracilis", "*Sartorius"], "palp": ["*Medial joint line", "*Lateral joint line", "*Patellar tendon", "*Quadriceps tendon", "*Medial patellar facet", "*Lateral patellar facet", "*Pes anserinus", "*ITB (lateral femoral condyle)", "*MCL", "*Popliteal fossa", "*LCL", "*Rectus femoris", "*Vastus medialis (VMO)", "*Vastus lateralis", "*Vastus intermedius", "*Biceps femoris", "*Semitendinosus", "*Semimembranosus", "*Gracilis", "*Sartorius", "*Popliteus", "*Gastrocnemius (medial head)", "*Gastrocnemius (lateral head)", "*Plantaris", "*Tibial tuberosity", "*Fibular head", "*Infrapatellar fat pad", "*Gerdy's tubercle"], "first": {"length": 5, "palp": 10}}, "Ankle/Foot": {"length": ["*Gastrocnemius", "*Soleus", "*Plantar fascia", "*Tibialis posterior", "*Peroneals", "*Tibialis anterior", "*Flexor hallucis longus", "*Flexor digitorum longus", "*Extensor hallucis longus", "*Extensor digitorum longus"], "palp": ["*ATFL", "*CFL", "*Deltoid ligament", "*Achilles tendon (mid-portion)", "*Achilles insertion", "*Plantar fascia origin", "*Peroneal tendons", "*Tibialis posterior tendon", "*Sinus tarsi", "*Metatarsal heads", "*Gastrocnemius", "*Soleus", "*Tibialis anterior", "*Extensor hallucis longus", "*Extensor digitorum longus", "*Extensor digitorum brevis", "*Peroneus longus", "*Peroneus brevis", "*Peroneus tertius", "*Flexor hallucis longus", "*Flexor digitorum longus", "*Abductor hallucis", "*Flexor hallucis brevis", "*Adductor hallucis", "*Flexor digitorum brevis", "*Abductor digiti minimi (foot)", "*Quadratus plantae", "*Foot interossei / lumbricals", "*Navicular tuberosity", "*Base of 5th metatarsal", "*Medial malleolus", "*Lateral malleolus", "*AITFL (anterior syndesmosis)", "*PTFL", "*First MTP joint"], "first": {"length": 5, "palp": 10}}};
Object.entries(MUSCLES).forEach(([r, b]) => Object.assign(REGIONS[r], b));
// Goal activities in the base form used after "patient will" / "to allow patient to" (goal-plan-KO.md section 4).
const GOAL_ACTIVITIES = {
  'Cervical': ['turn the head to check the blind spot while driving', 'work at a computer', 'sleep through the night', 'read or use a phone', 'lift and carry groceries'],
  'Shoulder': ['reach an overhead shelf', 'wash or comb hair', 'put on a jacket', 'reach behind the back', 'lift and carry groceries', 'sleep on the affected side', 'return to gym pressing'],
  'Elbow': ['grip and lift a bag', 'open a jar or door', 'type or use a mouse', 'lift a pan', 'return to racquet sport or gym'],
  'Wrist/Hand': ['type', 'open a jar', 'push up from a chair', 'prepare meals', 'carry a bag'],
  'Lumbar': ['sit at work', 'stand', 'bend to pick up an object from the floor', 'lift from the floor', 'walk', 'do housework', 'perform prayer positions'],
  'Hip': ['walk', 'climb stairs', 'put on shoes and socks', 'rise from a chair', 'squat', 'stand on one leg'],
  'Knee': ['climb and descend stairs', 'squat', 'rise from a chair', 'walk', 'kneel or pray', 'return to running'],
  'Ankle/Foot': ['walk on uneven ground', 'climb stairs', 'stand at work', 'take the first morning steps without limping', 'return to running'],
};

// Default activity per measured movement for suggested goals (clinical advisor, 2026-12-19). null or missing = no suggestion.
const GOAL_ACT = {"Shoulder": {"rom": {"Flexion": "reach an overhead shelf", "Abduction": "reach an overhead shelf", "ER (90° abd)": "wash or comb hair", "IR (90° abd)": "reach behind the back", "Extension": "reach behind the back"}, "mmt": {"External rotation": "put on a jacket", "Internal rotation": "lift and carry groceries", "Abduction / scaption": "reach an overhead shelf", "Flexion": "reach an overhead shelf", "Scapular (serratus / lower trap)": "reach an overhead shelf"}}, "Knee": {"rom": {"Flexion": "climb and descend stairs"}, "mmt": {"Knee extension (quadriceps)": "climb and descend stairs", "Knee flexion (hamstrings)": "walk", "Hip abduction": "climb and descend stairs"}}, "Lumbar": {"rom": {"Flexion": "bend to pick up an object from the floor", "Extension": "stand", "Side flexion": "do housework"}, "mmt": {"Trunk flexion": "lift from the floor", "Trunk extension": "lift from the floor", "Pelvic elevation (QL)": "walk", "Hip extension": "lift from the floor", "Myotomes L2–S1 (key muscles)": null}}, "Cervical": {"rom": {"Flexion": "read or use a phone", "Extension": null, "Rotation": "turn the head to check the blind spot while driving", "Side flexion": null}, "mmt": {"Craniocervical flexion (CCFT)": "work at a computer", "Cervical flexion": "work at a computer", "Cervical extension": "work at a computer", "Scapular (lower/middle trap)": "lift and carry groceries"}}, "Hip": {"rom": {"Flexion": "put on shoes and socks", "Extension": "walk", "Abduction": null, "IR (90° flexion)": "squat", "ER (90° flexion)": "put on shoes and socks"}, "mmt": {"Hip abduction (glut med)": "stand on one leg", "Hip extension (glut max)": "climb stairs", "Hip flexion": "climb stairs", "Hip ER / IR": "stand on one leg", "Hip adduction": "walk"}}, "Ankle/Foot": {"rom": {"Dorsiflexion (weight-bearing lunge)": "climb stairs", "Plantarflexion": "climb stairs", "Inversion": "walk on uneven ground", "Eversion": "walk on uneven ground"}, "mmt": {"Dorsiflexion + inversion (tib. ant.)": "walk on uneven ground", "Inversion (tib. post.)": "walk on uneven ground", "Eversion (peronei)": "walk on uneven ground"}}, "Elbow": {"rom": {"Flexion": null, "Supination": "open a jar or door", "Pronation": "type or use a mouse"}, "mmt": {"Wrist extension": "grip and lift a bag", "Wrist flexion": "grip and lift a bag", "Elbow flexion": "lift a pan", "Elbow extension": "return to racquet sport or gym", "Supination / pronation": "open a jar or door"}}, "Wrist/Hand": {"rom": {"Wrist flexion": null, "Wrist extension": "push up from a chair", "Radial deviation": null, "Ulnar deviation": "open a jar", "Supination / pronation": null}, "mmt": {"Wrist extension": "carry a bag", "Wrist flexion": "carry a bag", "Thumb abduction": "open a jar"}}};

// MMT by muscle (owner 2026-12-20; list by the clinical advisor, company/charting-app-planning/mmt-muscle-list-KO.md). Replaces the movement-based lists above.
const MMT_MUSCLES = {"mmt": {"Cervical": ["Deep neck flexors (craniocervical flexion)", "Neck extensors (cervical extension)", "*Sternocleidomastoid (neck flexion, head turned)", "*Upper trapezius / levator scapulae (scapular elevation)", "*Middle trapezius (scapular adduction)", "*Lower trapezius (scapular depression + adduction)", "*Serratus anterior (scapular upward rotation)"], "Shoulder": ["*Supraspinatus / deltoid (scaption, thumb up)", "*Infraspinatus / teres minor (external rotation)", "*Subscapularis (internal rotation)", "*Anterior deltoid (flexion)", "*Middle deltoid (abduction)", "*Posterior deltoid (horizontal abduction)", "*Serratus anterior (scapular upward rotation)", "*Middle trapezius (scapular adduction)", "*Lower trapezius (scapular depression + adduction)", "*Rhomboids (scapular adduction + downward rotation)"], "Elbow": ["*Pain-free grip (kg)", "*ECRL / ECRB (wrist extension, radial)", "*FCR / FCU (wrist flexion)", "*Biceps / brachialis (elbow flexion, palm up)", "*Brachioradialis (elbow flexion, thumb up)", "*Triceps (elbow extension)", "*Supinator / biceps (forearm supination)", "*Pronator teres (forearm pronation)"], "Wrist/Hand": ["*Grip (kg, dynamometer)", "*ECRL / ECRB (wrist extension, radial)", "*ECU (wrist extension, ulnar)", "*FCR (wrist flexion, radial)", "*FCU (wrist flexion, ulnar)", "*Extensor digitorum (finger MP extension)", "*FDS / FDP (finger flexion)", "*Abductor pollicis longus (thumb abduction, radial)", "*Abductor pollicis brevis (thumb abduction, palmar)", "*Dorsal interossei (finger abduction)"], "Lumbar": ["Rectus abdominis (trunk flexion)", "*Obliques (trunk rotation)", "Erector spinae (trunk extension)", "*Quadratus lumborum (pelvic elevation)", "*Gluteus maximus (hip extension, knee bent)", "*Gluteus medius (hip abduction)", "*Iliopsoas (hip flexion)"], "Hip": ["*Gluteus medius / minimus (hip abduction)", "*Gluteus maximus (hip extension, knee bent)", "*Iliopsoas (hip flexion)", "*Tensor fasciae latae (hip abduction from flexion)", "*Deep external rotators (hip external rotation)", "*Gluteus minimus / TFL (hip internal rotation)", "*Adductors (hip adduction)", "*Hamstrings (knee flexion)"], "Knee": ["*Quadriceps (knee extension)", "*Hamstrings (knee flexion)", "*Gluteus medius (hip abduction)", "*Gluteus maximus (hip extension, knee bent)", "*Deep external rotators (hip external rotation)", "*Gastrocnemius / soleus (single-leg heel raise, count)"], "Ankle/Foot": ["*Gastrocnemius / soleus (single-leg heel raise, count)", "*Soleus (heel raise, knee bent, count)", "*Tibialis anterior (dorsiflexion + inversion)", "*Tibialis posterior (inversion)", "*Peroneus longus / brevis (eversion)", "*Extensor hallucis longus (great toe extension)", "*Extensor digitorum longus / brevis (toe extension)", "*Flexor hallucis longus (great toe flexion)"]}, "mmt_activity": {"Cervical": {"Deep neck flexors (craniocervical flexion)": "work at a computer", "Neck extensors (cervical extension)": "work at a computer", "Sternocleidomastoid (neck flexion, head turned)": "work at a computer", "Upper trapezius / levator scapulae (scapular elevation)": "lift and carry groceries", "Middle trapezius (scapular adduction)": "lift and carry groceries", "Lower trapezius (scapular depression + adduction)": "lift and carry groceries", "Serratus anterior (scapular upward rotation)": "lift and carry groceries"}, "Shoulder": {"Supraspinatus / deltoid (scaption, thumb up)": "reach an overhead shelf", "Infraspinatus / teres minor (external rotation)": "put on a jacket", "Subscapularis (internal rotation)": "reach behind the back", "Anterior deltoid (flexion)": "reach an overhead shelf", "Middle deltoid (abduction)": "reach an overhead shelf", "Posterior deltoid (horizontal abduction)": "put on a jacket", "Serratus anterior (scapular upward rotation)": "reach an overhead shelf", "Middle trapezius (scapular adduction)": "lift and carry groceries", "Lower trapezius (scapular depression + adduction)": "reach an overhead shelf", "Rhomboids (scapular adduction + downward rotation)": "lift and carry groceries"}, "Elbow": {"Pain-free grip (kg)": null, "ECRL / ECRB (wrist extension, radial)": "grip and lift a bag", "FCR / FCU (wrist flexion)": "grip and lift a bag", "Biceps / brachialis (elbow flexion, palm up)": "lift a pan", "Brachioradialis (elbow flexion, thumb up)": "lift a pan", "Triceps (elbow extension)": "return to racquet sport or gym", "Supinator / biceps (forearm supination)": "open a jar or door", "Pronator teres (forearm pronation)": "open a jar or door"}, "Wrist/Hand": {"Grip (kg, dynamometer)": null, "ECRL / ECRB (wrist extension, radial)": "carry a bag", "ECU (wrist extension, ulnar)": "carry a bag", "FCR (wrist flexion, radial)": "carry a bag", "FCU (wrist flexion, ulnar)": "carry a bag", "Extensor digitorum (finger MP extension)": "type", "FDS / FDP (finger flexion)": "carry a bag", "Abductor pollicis longus (thumb abduction, radial)": "open a jar", "Abductor pollicis brevis (thumb abduction, palmar)": "open a jar", "Dorsal interossei (finger abduction)": "type"}, "Lumbar": {"Rectus abdominis (trunk flexion)": "lift from the floor", "Obliques (trunk rotation)": "do housework", "Erector spinae (trunk extension)": "lift from the floor", "Quadratus lumborum (pelvic elevation)": "walk", "Gluteus maximus (hip extension, knee bent)": "lift from the floor", "Gluteus medius (hip abduction)": "walk", "Iliopsoas (hip flexion)": "walk"}, "Hip": {"Gluteus medius / minimus (hip abduction)": "stand on one leg", "Gluteus maximus (hip extension, knee bent)": "climb stairs", "Iliopsoas (hip flexion)": "climb stairs", "Tensor fasciae latae (hip abduction from flexion)": "walk", "Deep external rotators (hip external rotation)": "stand on one leg", "Gluteus minimus / TFL (hip internal rotation)": "stand on one leg", "Adductors (hip adduction)": "walk", "Hamstrings (knee flexion)": "walk"}, "Knee": {"Quadriceps (knee extension)": "climb and descend stairs", "Hamstrings (knee flexion)": "walk", "Gluteus medius (hip abduction)": "climb and descend stairs", "Gluteus maximus (hip extension, knee bent)": "rise from a chair", "Deep external rotators (hip external rotation)": "climb and descend stairs", "Gastrocnemius / soleus (single-leg heel raise, count)": null}, "Ankle/Foot": {"Gastrocnemius / soleus (single-leg heel raise, count)": null, "Soleus (heel raise, knee bent, count)": null, "Tibialis anterior (dorsiflexion + inversion)": "walk on uneven ground", "Tibialis posterior (inversion)": "walk on uneven ground", "Peroneus longus / brevis (eversion)": "walk on uneven ground", "Extensor hallucis longus (great toe extension)": "walk on uneven ground", "Extensor digitorum longus / brevis (toe extension)": "walk on uneven ground", "Flexor hallucis longus (great toe flexion)": "walk on uneven ground"}}};
Object.entries(MMT_MUSCLES.mmt).forEach(([r, l]) => { REGIONS[r].mmt = l; (GOAL_ACT[r] || (GOAL_ACT[r] = {})).mmt = MMT_MUSCLES.mmt_activity[r]; });

// Thoracic region (owner 2026-12-21). Reviewed by the clinical advisor the same day against the clinic's books and current evidence:
// company/charting-app-planning/thoracic-review-KO.md. Normal ROM ranges match Magee ch. 8.
REGIONS.Thoracic = {"posture": ["Increased thoracic kyphosis", "Decreased thoracic kyphosis (flat thoracic spine)", "Forward head posture", "Rounded shoulders", "Scoliosis", "*Winged scapula", "*Paravertebral fullness"], "motor": ["Insufficient thoracic extension control", "*Insufficient lower trapezius activity", "*Insufficient serratus anterior activity during arm elevation", "Upper chest (apical) breathing pattern", "Reduced lateral rib expansion on breathing", "Protective muscle guarding of the thoracic muscles"], "length": ["*Pectoralis major", "*Pectoralis minor", "*Latissimus dorsi", "Thoracic paraspinals", "*Upper trapezius", "*Levator scapulae", "Rectus abdominis"], "palp": ["*Thoracic paraspinals", "*Rhomboids", "*Middle trapezius", "*Lower trapezius", "*Levator scapulae", "*Rib angles", "*Serratus anterior", "*Latissimus dorsi", "*Iliocostalis thoracis", "*Costotransverse joints", "*Intercostals", "T1-T4 segment", "T5-T8 segment", "T9-T12 segment", "*Sternocostal joints"], "joint": ["Hypomobile upper thoracic (T1-T4)", "Hypomobile mid thoracic (T5-T8)", "Hypomobile lower thoracic (T9-T12)", "Hypomobile cervicothoracic junction", "*Rib hypomobility", "Pain on PA pressure (thoracic)"], "agg": ["Prolonged sitting", "Desk / computer work", "Deep breathing", "Coughing or sneezing", "Trunk rotation", "Reaching overhead", "Lying on the back", "Carrying a bag"], "rom": ["Flexion", "Extension", "*Rotation (seated)", "*Side flexion"], "mmt": ["Erector spinae (trunk extension)", "*Middle trapezius (scapular adduction)", "*Lower trapezius (scapular depression + adduction)", "*Rhomboids (scapular adduction + downward rotation)", "*Serratus anterior (scapular upward rotation)", "Rectus abdominis (trunk flexion)", "*Obliques (trunk rotation)"], "tests": [["Red flag screen", "Thoracic red flag screen", "Fracture, cancer, infection, cardiac or visceral source · + if: Cancer history, unexplained weight loss, fever or unwell, trauma or osteoporosis/steroids, constant non-mechanical or night pain, chest pain or breathlessness on exertion, leg neuro signs → refer", true, false], ["Segmental", "PA spring test (thoracic)", "Segmental pain provocation · + if: Reproduces familiar pain (stiffness alone is unreliable; note the level)", true, false], ["Rib", "Rib spring test", "Rib / costovertebral joint · + if: Familiar pain or reduced spring vs other side", false, true], ["Rib", "Chest expansion (4th intercostal space)", "Costovertebral mobility; axial spondyloarthritis screen · + if: Under 3 cm (normal 3–7.5 cm); record cm", false, false], ["Neural", "Slump test", "Neural tension; thoracic nerve root or cord · + if: Reproduces familiar thoracic or leg symptoms, eased when the neck is extended", false, false], ["Scoliosis", "Adams forward bend", "Structural scoliosis · + if: Rib or paraspinal hump on forward bending; with scoliometer, ATR 5° or more → refer for X-ray", false, false], ["Fracture screen", "Closed-fist percussion", "Vertebral compression fracture · + if: Sharp, severe midline pain on percussion, or cannot lie flat because of pain (supine sign) → refer", false, false]], "first": {"length": 6, "palp": 7}};
TX_REGIONS.Thoracic = {"mt": ["Soft tissue massage (thoracic paraspinals, rhomboids)", "Myofascial release (mid-back, thoracolumbar)", "Thoracic PA mobilization (T3-8, Grade III)", "Thoracic rotational mobilization in side-lying", "Rib mobilization", "Cervicothoracic junction mobilization", "Pectoralis minor release", "Trigger point release (rhomboids, middle trapezius)"], "te": ["Thoracic extension over foam roller", "Thoracic rotation exercise in side-lying", "Quadruped thoracic rotation (thread the needle)", "Scapular retraction exercise with band (rows)", "Prone Y-T-W exercise (lower / middle trapezius)", "Serratus anterior strengthening (wall slide)", "Diaphragmatic breathing with lateral rib expansion", "Pectoral stretching (doorway)"], "ta": ["Sitting posture and desk set-up training", "Overhead reaching task training", "Lifting and carrying training with neutral spine", "Pushing and pulling task training", "Trunk rotation task training (reaching across, checking behind when driving)"]};
ACTIVITIES.Thoracic = ["sitting at work", "computer work", "reaching overhead", "turning the trunk", "carrying a bag", "deep breathing", "sleeping"];
GOAL_ACTIVITIES.Thoracic = ["sit at work", "do computer work", "reach overhead", "turn the trunk", "carry a bag", "sleep through the night"];
ROM_NORMAL.Thoracic = {"Flexion": "20–45°", "Extension": "25–45°", "Rotation (seated)": "35–50° each side", "Side flexion": "20–40° each side"};
ROM_HOW.Thoracic = {"Flexion": "Standing or sitting, arms relaxed → curl the upper back forward. Inclinometers at T1 and T12.", "Extension": "Standing or sitting → arch the upper back backward, pelvis steady. Inclinometers at T1 and T12.", "Rotation (seated)": "Sitting, arms crossed on chest, feet flat (fixes the pelvis) → turn the trunk, head turning with it. Goniometer from above: axis at the top of the head, fixed arm parallel to the line of the knees, moving arm along the line of the shoulders (acromions). Use the same method every time.", "Side flexion": "Standing, feet shoulder-width → slide hand down the side of the thigh, no rotation. Inclinometers at T1 and T12."};
GOAL_ACT.Thoracic = {"rom": {"Flexion": null, "Extension": "reach overhead", "Rotation (seated)": "turn the trunk", "Side flexion": null}, "mmt": {"Erector spinae (trunk extension)": "sit at work", "Middle trapezius (scapular adduction)": "do computer work", "Lower trapezius (scapular depression + adduction)": "reach overhead", "Rhomboids (scapular adduction + downward rotation)": "carry a bag", "Serratus anterior (scapular upward rotation)": "reach overhead", "Rectus abdominis (trunk flexion)": "carry a bag", "Obliques (trunk rotation)": "turn the trunk"}};

// ICD-10-CM pick list (owner 2026-12-21). Names are the official ones from the NLM Clinical Tables API, fetched 2026-12-21, then matched to the EMR code list (older edition: M54.5, M51.36, M72.2, G35);
// region and side are read from the name. [name, app region ('' = therapist picks), side]. Rebuild: scratch build.py in the planning notes.
const ICD = {"G35":["Multiple sclerosis","",""],"G56.00":["Carpal tunnel syndrome, unspecified upper limb","Wrist/Hand",""],"G56.01":["Carpal tunnel syndrome, right upper limb","Wrist/Hand","Rt."],"G56.02":["Carpal tunnel syndrome, left upper limb","Wrist/Hand","Lt."],"G56.03":["Carpal tunnel syndrome, bilateral upper limbs","Wrist/Hand","Both"],"G57.00":["Lesion of sciatic nerve, unspecified lower limb","Hip",""],"G57.01":["Lesion of sciatic nerve, right lower limb","Hip","Rt."],"G57.02":["Lesion of sciatic nerve, left lower limb","Hip","Lt."],"G57.03":["Lesion of sciatic nerve, bilateral lower limbs","Hip","Both"],"G81.90":["Hemiplegia, unspecified affecting unspecified side","",""],"G81.91":["Hemiplegia, unspecified affecting right dominant side","","Rt."],"G81.92":["Hemiplegia, unspecified affecting left dominant side","","Lt."],"G81.93":["Hemiplegia, unspecified affecting right nondominant side","","Rt."],"G81.94":["Hemiplegia, unspecified affecting left nondominant side","","Lt."],"I69.351":["Hemiplegia and hemiparesis following cerebral infarction affecting right dominant side","","Rt."],"I69.352":["Hemiplegia and hemiparesis following cerebral infarction affecting left dominant side","","Lt."],"I69.353":["Hemiplegia and hemiparesis following cerebral infarction affecting right non-dominant side","","Rt."],"I69.354":["Hemiplegia and hemiparesis following cerebral infarction affecting left non-dominant side","","Lt."],"I69.359":["Hemiplegia and hemiparesis following cerebral infarction affecting unspecified side","",""],"M16.0":["Bilateral primary osteoarthritis of hip","Hip","Both"],"M16.10":["Unilateral primary osteoarthritis, unspecified hip","Hip",""],"M16.11":["Unilateral primary osteoarthritis, right hip","Hip","Rt."],"M16.12":["Unilateral primary osteoarthritis, left hip","Hip","Lt."],"M17.0":["Bilateral primary osteoarthritis of knee","Knee","Both"],"M17.10":["Unilateral primary osteoarthritis, unspecified knee","Knee",""],"M17.11":["Unilateral primary osteoarthritis, right knee","Knee","Rt."],"M17.12":["Unilateral primary osteoarthritis, left knee","Knee","Lt."],"M17.9":["Osteoarthritis of knee, unspecified","Knee",""],"M18.10":["Unilateral primary osteoarthritis of first carpometacarpal joint, unspecified hand","Wrist/Hand",""],"M18.11":["Unilateral primary osteoarthritis of first carpometacarpal joint, right hand","Wrist/Hand","Rt."],"M18.12":["Unilateral primary osteoarthritis of first carpometacarpal joint, left hand","Wrist/Hand","Lt."],"M19.011":["Primary osteoarthritis, right shoulder","Shoulder","Rt."],"M19.012":["Primary osteoarthritis, left shoulder","Shoulder","Lt."],"M19.019":["Primary osteoarthritis, unspecified shoulder","Shoulder",""],"M20.10":["Hallux valgus (acquired), unspecified foot","Ankle/Foot",""],"M20.11":["Hallux valgus (acquired), right foot","Ankle/Foot","Rt."],"M20.12":["Hallux valgus (acquired), left foot","Ankle/Foot","Lt."],"M22.00":["Recurrent dislocation of patella, unspecified knee","Knee",""],"M22.01":["Recurrent dislocation of patella, right knee","Knee","Rt."],"M22.02":["Recurrent dislocation of patella, left knee","Knee","Lt."],"M22.2X1":["Patellofemoral disorders, right knee","Knee","Rt."],"M22.2X2":["Patellofemoral disorders, left knee","Knee","Lt."],"M22.2X9":["Patellofemoral disorders, unspecified knee","Knee",""],"M22.40":["Chondromalacia patellae, unspecified knee","Knee",""],"M22.41":["Chondromalacia patellae, right knee","Knee","Rt."],"M22.42":["Chondromalacia patellae, left knee","Knee","Lt."],"M23.200":["Derangement of unspecified lateral meniscus due to old tear or injury, right knee","Knee","Rt."],"M23.201":["Derangement of unspecified lateral meniscus due to old tear or injury, left knee","Knee","Lt."],"M23.202":["Derangement of unspecified lateral meniscus due to old tear or injury, unspecified knee","Knee",""],"M23.203":["Derangement of unspecified medial meniscus due to old tear or injury, right knee","Knee","Rt."],"M23.204":["Derangement of unspecified medial meniscus due to old tear or injury, left knee","Knee","Lt."],"M23.205":["Derangement of unspecified medial meniscus due to old tear or injury, unspecified knee","Knee",""],"M23.206":["Derangement of unspecified meniscus due to old tear or injury, right knee","Knee","Rt."],"M23.207":["Derangement of unspecified meniscus due to old tear or injury, left knee","Knee","Lt."],"M23.209":["Derangement of unspecified meniscus due to old tear or injury, unspecified knee","Knee",""],"M23.211":["Derangement of anterior horn of medial meniscus due to old tear or injury, right knee","Knee","Rt."],"M23.212":["Derangement of anterior horn of medial meniscus due to old tear or injury, left knee","Knee","Lt."],"M23.219":["Derangement of anterior horn of medial meniscus due to old tear or injury, unspecified knee","Knee",""],"M23.221":["Derangement of posterior horn of medial meniscus due to old tear or injury, right knee","Knee","Rt."],"M23.222":["Derangement of posterior horn of medial meniscus due to old tear or injury, left knee","Knee","Lt."],"M23.229":["Derangement of posterior horn of medial meniscus due to old tear or injury, unspecified knee","Knee",""],"M23.231":["Derangement of other medial meniscus due to old tear or injury, right knee","Knee","Rt."],"M23.232":["Derangement of other medial meniscus due to old tear or injury, left knee","Knee","Lt."],"M23.239":["Derangement of other medial meniscus due to old tear or injury, unspecified knee","Knee",""],"M23.241":["Derangement of anterior horn of lateral meniscus due to old tear or injury, right knee","Knee","Rt."],"M23.242":["Derangement of anterior horn of lateral meniscus due to old tear or injury, left knee","Knee","Lt."],"M23.249":["Derangement of anterior horn of lateral meniscus due to old tear or injury, unspecified knee","Knee",""],"M23.251":["Derangement of posterior horn of lateral meniscus due to old tear or injury, right knee","Knee","Rt."],"M23.252":["Derangement of posterior horn of lateral meniscus due to old tear or injury, left knee","Knee","Lt."],"M23.259":["Derangement of posterior horn of lateral meniscus due to old tear or injury, unspecified knee","Knee",""],"M23.261":["Derangement of other lateral meniscus due to old tear or injury, right knee","Knee","Rt."],"M23.262":["Derangement of other lateral meniscus due to old tear or injury, left knee","Knee","Lt."],"M23.269":["Derangement of other lateral meniscus due to old tear or injury, unspecified knee","Knee",""],"M23.300":["Other meniscus derangements, unspecified lateral meniscus, right knee","Knee","Rt."],"M23.301":["Other meniscus derangements, unspecified lateral meniscus, left knee","Knee","Lt."],"M23.302":["Other meniscus derangements, unspecified lateral meniscus, unspecified knee","Knee",""],"M23.303":["Other meniscus derangements, unspecified medial meniscus, right knee","Knee","Rt."],"M23.304":["Other meniscus derangements, unspecified medial meniscus, left knee","Knee","Lt."],"M23.305":["Other meniscus derangements, unspecified medial meniscus, unspecified knee","Knee",""],"M23.306":["Other meniscus derangements, unspecified meniscus, right knee","Knee","Rt."],"M23.307":["Other meniscus derangements, unspecified meniscus, left knee","Knee","Lt."],"M23.309":["Other meniscus derangements, unspecified meniscus, unspecified knee","Knee",""],"M23.311":["Other meniscus derangements, anterior horn of medial meniscus, right knee","Knee","Rt."],"M23.312":["Other meniscus derangements, anterior horn of medial meniscus, left knee","Knee","Lt."],"M23.319":["Other meniscus derangements, anterior horn of medial meniscus, unspecified knee","Knee",""],"M23.321":["Other meniscus derangements, posterior horn of medial meniscus, right knee","Knee","Rt."],"M23.322":["Other meniscus derangements, posterior horn of medial meniscus, left knee","Knee","Lt."],"M23.329":["Other meniscus derangements, posterior horn of medial meniscus, unspecified knee","Knee",""],"M23.331":["Other meniscus derangements, other medial meniscus, right knee","Knee","Rt."],"M23.332":["Other meniscus derangements, other medial meniscus, left knee","Knee","Lt."],"M23.339":["Other meniscus derangements, other medial meniscus, unspecified knee","Knee",""],"M23.341":["Other meniscus derangements, anterior horn of lateral meniscus, right knee","Knee","Rt."],"M23.342":["Other meniscus derangements, anterior horn of lateral meniscus, left knee","Knee","Lt."],"M23.349":["Other meniscus derangements, anterior horn of lateral meniscus, unspecified knee","Knee",""],"M23.351":["Other meniscus derangements, posterior horn of lateral meniscus, right knee","Knee","Rt."],"M23.352":["Other meniscus derangements, posterior horn of lateral meniscus, left knee","Knee","Lt."],"M23.359":["Other meniscus derangements, posterior horn of lateral meniscus, unspecified knee","Knee",""],"M23.361":["Other meniscus derangements, other lateral meniscus, right knee","Knee","Rt."],"M23.362":["Other meniscus derangements, other lateral meniscus, left knee","Knee","Lt."],"M23.369":["Other meniscus derangements, other lateral meniscus, unspecified knee","Knee",""],"M23.90":["Unspecified internal derangement of unspecified knee","Knee",""],"M23.91":["Unspecified internal derangement of right knee","Knee","Rt."],"M23.92":["Unspecified internal derangement of left knee","Knee","Lt."],"M25.311":["Other instability, right shoulder","Shoulder","Rt."],"M25.312":["Other instability, left shoulder","Shoulder","Lt."],"M25.319":["Other instability, unspecified shoulder","Shoulder",""],"M25.371":["Other instability, right ankle","Ankle/Foot","Rt."],"M25.372":["Other instability, left ankle","Ankle/Foot","Lt."],"M25.373":["Other instability, unspecified ankle","Ankle/Foot",""],"M25.374":["Other instability, right foot","Ankle/Foot","Rt."],"M25.375":["Other instability, left foot","Ankle/Foot","Lt."],"M25.376":["Other instability, unspecified foot","Ankle/Foot",""],"M25.421":["Effusion, right elbow","Elbow","Rt."],"M25.422":["Effusion, left elbow","Elbow","Lt."],"M25.429":["Effusion, unspecified elbow","Elbow",""],"M25.461":["Effusion, right knee","Knee","Rt."],"M25.462":["Effusion, left knee","Knee","Lt."],"M25.469":["Effusion, unspecified knee","Knee",""],"M25.511":["Pain in right shoulder","Shoulder","Rt."],"M25.512":["Pain in left shoulder","Shoulder","Lt."],"M25.519":["Pain in unspecified shoulder","Shoulder",""],"M25.521":["Pain in right elbow","Elbow","Rt."],"M25.522":["Pain in left elbow","Elbow","Lt."],"M25.529":["Pain in unspecified elbow","Elbow",""],"M25.531":["Pain in right wrist","Wrist/Hand","Rt."],"M25.532":["Pain in left wrist","Wrist/Hand","Lt."],"M25.539":["Pain in unspecified wrist","Wrist/Hand",""],"M25.541":["Pain in joints of right hand","Wrist/Hand","Rt."],"M25.542":["Pain in joints of left hand","Wrist/Hand","Lt."],"M25.549":["Pain in joints of unspecified hand","Wrist/Hand",""],"M25.551":["Pain in right hip","Hip","Rt."],"M25.552":["Pain in left hip","Hip","Lt."],"M25.559":["Pain in unspecified hip","Hip",""],"M25.561":["Pain in right knee","Knee","Rt."],"M25.562":["Pain in left knee","Knee","Lt."],"M25.569":["Pain in unspecified knee","Knee",""],"M25.571":["Pain in right ankle and joints of right foot","Ankle/Foot","Rt."],"M25.572":["Pain in left ankle and joints of left foot","Ankle/Foot","Lt."],"M25.579":["Pain in unspecified ankle and joints of unspecified foot","Ankle/Foot",""],"M25.611":["Stiffness of right shoulder, not elsewhere classified","Shoulder","Rt."],"M25.612":["Stiffness of left shoulder, not elsewhere classified","Shoulder","Lt."],"M25.619":["Stiffness of unspecified shoulder, not elsewhere classified","Shoulder",""],"M25.621":["Stiffness of right elbow, not elsewhere classified","Elbow","Rt."],"M25.622":["Stiffness of left elbow, not elsewhere classified","Elbow","Lt."],"M25.629":["Stiffness of unspecified elbow, not elsewhere classified","Elbow",""],"M25.631":["Stiffness of right wrist, not elsewhere classified","Wrist/Hand","Rt."],"M25.632":["Stiffness of left wrist, not elsewhere classified","Wrist/Hand","Lt."],"M25.639":["Stiffness of unspecified wrist, not elsewhere classified","Wrist/Hand",""],"M25.641":["Stiffness of right hand, not elsewhere classified","Wrist/Hand","Rt."],"M25.642":["Stiffness of left hand, not elsewhere classified","Wrist/Hand","Lt."],"M25.649":["Stiffness of unspecified hand, not elsewhere classified","Wrist/Hand",""],"M25.651":["Stiffness of right hip, not elsewhere classified","Hip","Rt."],"M25.652":["Stiffness of left hip, not elsewhere classified","Hip","Lt."],"M25.659":["Stiffness of unspecified hip, not elsewhere classified","Hip",""],"M25.661":["Stiffness of right knee, not elsewhere classified","Knee","Rt."],"M25.662":["Stiffness of left knee, not elsewhere classified","Knee","Lt."],"M25.669":["Stiffness of unspecified knee, not elsewhere classified","Knee",""],"M25.671":["Stiffness of right ankle, not elsewhere classified","Ankle/Foot","Rt."],"M25.672":["Stiffness of left ankle, not elsewhere classified","Ankle/Foot","Lt."],"M25.673":["Stiffness of unspecified ankle, not elsewhere classified","Ankle/Foot",""],"M25.674":["Stiffness of right foot, not elsewhere classified","Ankle/Foot","Rt."],"M25.675":["Stiffness of left foot, not elsewhere classified","Ankle/Foot","Lt."],"M25.676":["Stiffness of unspecified foot, not elsewhere classified","Ankle/Foot",""],"M40.00":["Postural kyphosis, site unspecified","Thoracic",""],"M40.03":["Postural kyphosis, cervicothoracic region","Thoracic",""],"M40.04":["Postural kyphosis, thoracic region","Thoracic",""],"M40.05":["Postural kyphosis, thoracolumbar region","Thoracic",""],"M41.122":["Adolescent idiopathic scoliosis, cervical region","Cervical",""],"M41.123":["Adolescent idiopathic scoliosis, cervicothoracic region","Thoracic",""],"M41.124":["Adolescent idiopathic scoliosis, thoracic region","Thoracic",""],"M41.125":["Adolescent idiopathic scoliosis, thoracolumbar region","Thoracic",""],"M41.126":["Adolescent idiopathic scoliosis, lumbar region","Lumbar",""],"M41.127":["Adolescent idiopathic scoliosis, lumbosacral region","Lumbar",""],"M41.129":["Adolescent idiopathic scoliosis, site unspecified","Thoracic",""],"M43.16":["Spondylolisthesis, lumbar region","Lumbar",""],"M43.6":["Torticollis","Cervical",""],"M47.22":["Other spondylosis with radiculopathy, cervical region","Cervical",""],"M47.26":["Other spondylosis with radiculopathy, lumbar region","Lumbar",""],"M47.812":["Spondylosis without myelopathy or radiculopathy, cervical region","Cervical",""],"M47.816":["Spondylosis without myelopathy or radiculopathy, lumbar region","Lumbar",""],"M47.817":["Spondylosis without myelopathy or radiculopathy, lumbosacral region","Lumbar",""],"M47.891":["Other spondylosis, occipito-atlanto-axial region","",""],"M47.892":["Other spondylosis, cervical region","Cervical",""],"M47.893":["Other spondylosis, cervicothoracic region","",""],"M47.894":["Other spondylosis, thoracic region","Thoracic",""],"M47.895":["Other spondylosis, thoracolumbar region","",""],"M47.896":["Other spondylosis, lumbar region","Lumbar",""],"M47.897":["Other spondylosis, lumbosacral region","Lumbar",""],"M47.898":["Other spondylosis, sacral and sacrococcygeal region","",""],"M47.899":["Other spondylosis, site unspecified","",""],"M48.061":["Spinal stenosis, lumbar region without neurogenic claudication","Lumbar",""],"M48.062":["Spinal stenosis, lumbar region with neurogenic claudication","Lumbar",""],"M50.10":["Cervical disc disorder with radiculopathy, unspecified cervical region","Cervical",""],"M50.11":["Cervical disc disorder with radiculopathy, high cervical region","Cervical",""],"M50.120":["Mid-cervical disc disorder, unspecified level","Cervical",""],"M50.121":["Cervical disc disorder at C4-C5 level with radiculopathy","Cervical",""],"M50.122":["Cervical disc disorder at C5-C6 level with radiculopathy","Cervical",""],"M50.123":["Cervical disc disorder at C6-C7 level with radiculopathy","Cervical",""],"M50.13":["Cervical disc disorder with radiculopathy, cervicothoracic region","Cervical",""],"M50.20":["Other cervical disc displacement, unspecified cervical region","Cervical",""],"M50.21":["Other cervical disc displacement, high cervical region","Cervical",""],"M50.220":["Other cervical disc displacement, mid-cervical region, unspecified level","Cervical",""],"M50.221":["Other cervical disc displacement at C4-C5 level","Cervical",""],"M50.222":["Other cervical disc displacement at C5-C6 level","Cervical",""],"M50.223":["Other cervical disc displacement at C6-C7 level","Cervical",""],"M50.23":["Other cervical disc displacement, cervicothoracic region","Cervical",""],"M50.30":["Other cervical disc degeneration, unspecified cervical region","Cervical",""],"M50.31":["Other cervical disc degeneration, high cervical region","Cervical",""],"M50.320":["Other cervical disc degeneration, mid-cervical region, unspecified level","Cervical",""],"M50.321":["Other cervical disc degeneration at C4-C5 level","Cervical",""],"M50.322":["Other cervical disc degeneration at C5-C6 level","Cervical",""],"M50.323":["Other cervical disc degeneration at C6-C7 level","Cervical",""],"M50.33":["Other cervical disc degeneration, cervicothoracic region","Cervical",""],"M51.16":["Intervertebral disc disorders with radiculopathy, lumbar region","Lumbar",""],"M51.17":["Intervertebral disc disorders with radiculopathy, lumbosacral region","Lumbar",""],"M51.26":["Other intervertebral disc displacement, lumbar region","Lumbar",""],"M51.27":["Other intervertebral disc displacement, lumbosacral region","Lumbar",""],"M51.36":["Other intervertebral disc degeneration, lumbar region","Lumbar",""],"M51.37":["Other intervertebral disc degeneration, lumbosacral region","Lumbar",""],"M53.0":["Cervicocranial syndrome","Cervical",""],"M53.1":["Cervicobrachial syndrome","Cervical",""],"M53.3":["Sacrococcygeal disorders, not elsewhere classified","Lumbar",""],"M54.12":["Radiculopathy, cervical region","Cervical",""],"M54.13":["Radiculopathy, cervicothoracic region","Cervical",""],"M54.14":["Radiculopathy, thoracic region","Thoracic",""],"M54.16":["Radiculopathy, lumbar region","Lumbar",""],"M54.17":["Radiculopathy, lumbosacral region","Lumbar",""],"M54.2":["Cervicalgia","Cervical",""],"M54.30":["Sciatica, unspecified side","Lumbar",""],"M54.31":["Sciatica, right side","Lumbar","Rt."],"M54.32":["Sciatica, left side","Lumbar","Lt."],"M54.40":["Lumbago with sciatica, unspecified side","Lumbar",""],"M54.41":["Lumbago with sciatica, right side","Lumbar","Rt."],"M54.42":["Lumbago with sciatica, left side","Lumbar","Lt."],"M54.5":["Low back pain","Lumbar",""],"M54.6":["Pain in thoracic spine","Thoracic",""],"M54.81":["Occipital neuralgia","Cervical",""],"M62.061":["Separation of muscle (nontraumatic), right lower leg","","Rt."],"M62.062":["Separation of muscle (nontraumatic), left lower leg","","Lt."],"M62.069":["Separation of muscle (nontraumatic), unspecified lower leg","",""],"M62.81":["Muscle weakness (generalized)","",""],"M62.830":["Muscle spasm of back","",""],"M62.831":["Muscle spasm of calf","",""],"M62.838":["Other muscle spasm","",""],"M65.30":["Trigger finger, unspecified finger","Wrist/Hand",""],"M65.311":["Trigger thumb, right thumb","Wrist/Hand","Rt."],"M65.312":["Trigger thumb, left thumb","Wrist/Hand","Lt."],"M65.319":["Trigger thumb, unspecified thumb","Wrist/Hand",""],"M65.321":["Trigger finger, right index finger","Wrist/Hand","Rt."],"M65.322":["Trigger finger, left index finger","Wrist/Hand","Lt."],"M65.329":["Trigger finger, unspecified index finger","Wrist/Hand",""],"M65.331":["Trigger finger, right middle finger","Wrist/Hand","Rt."],"M65.332":["Trigger finger, left middle finger","Wrist/Hand","Lt."],"M65.339":["Trigger finger, unspecified middle finger","Wrist/Hand",""],"M65.341":["Trigger finger, right ring finger","Wrist/Hand","Rt."],"M65.342":["Trigger finger, left ring finger","Wrist/Hand","Lt."],"M65.349":["Trigger finger, unspecified ring finger","Wrist/Hand",""],"M65.351":["Trigger finger, right little finger","Wrist/Hand","Rt."],"M65.352":["Trigger finger, left little finger","Wrist/Hand","Lt."],"M65.359":["Trigger finger, unspecified little finger","Wrist/Hand",""],"M65.4":["Radial styloid tenosynovitis [de Quervain]","Wrist/Hand",""],"M66.361":["Spontaneous rupture of flexor tendons, right lower leg","","Rt."],"M66.362":["Spontaneous rupture of flexor tendons, left lower leg","","Lt."],"M66.369":["Spontaneous rupture of flexor tendons, unspecified lower leg","",""],"M70.20":["Olecranon bursitis, unspecified elbow","Elbow",""],"M70.21":["Olecranon bursitis, right elbow","Elbow","Rt."],"M70.22":["Olecranon bursitis, left elbow","Elbow","Lt."],"M70.60":["Trochanteric bursitis, unspecified hip","Hip",""],"M70.61":["Trochanteric bursitis, right hip","Hip","Rt."],"M70.62":["Trochanteric bursitis, left hip","Hip","Lt."],"M72.2":["Plantar fascial fibromatosis","Ankle/Foot",""],"M75.00":["Adhesive capsulitis of unspecified shoulder","Shoulder",""],"M75.01":["Adhesive capsulitis of right shoulder","Shoulder","Rt."],"M75.02":["Adhesive capsulitis of left shoulder","Shoulder","Lt."],"M75.100":["Unspecified rotator cuff tear or rupture of unspecified shoulder, not specified as traumatic","Shoulder",""],"M75.101":["Unspecified rotator cuff tear or rupture of right shoulder, not specified as traumatic","Shoulder","Rt."],"M75.102":["Unspecified rotator cuff tear or rupture of left shoulder, not specified as traumatic","Shoulder","Lt."],"M75.110":["Incomplete rotator cuff tear or rupture of unspecified shoulder, not specified as traumatic","Shoulder",""],"M75.111":["Incomplete rotator cuff tear or rupture of right shoulder, not specified as traumatic","Shoulder","Rt."],"M75.112":["Incomplete rotator cuff tear or rupture of left shoulder, not specified as traumatic","Shoulder","Lt."],"M75.120":["Complete rotator cuff tear or rupture of unspecified shoulder, not specified as traumatic","Shoulder",""],"M75.121":["Complete rotator cuff tear or rupture of right shoulder, not specified as traumatic","Shoulder","Rt."],"M75.122":["Complete rotator cuff tear or rupture of left shoulder, not specified as traumatic","Shoulder","Lt."],"M75.20":["Bicipital tendinitis, unspecified shoulder","Shoulder",""],"M75.21":["Bicipital tendinitis, right shoulder","Shoulder","Rt."],"M75.22":["Bicipital tendinitis, left shoulder","Shoulder","Lt."],"M75.30":["Calcific tendinitis of unspecified shoulder","Shoulder",""],"M75.31":["Calcific tendinitis of right shoulder","Shoulder","Rt."],"M75.32":["Calcific tendinitis of left shoulder","Shoulder","Lt."],"M75.40":["Impingement syndrome of unspecified shoulder","Shoulder",""],"M75.41":["Impingement syndrome of right shoulder","Shoulder","Rt."],"M75.42":["Impingement syndrome of left shoulder","Shoulder","Lt."],"M75.50":["Bursitis of unspecified shoulder","Shoulder",""],"M75.51":["Bursitis of right shoulder","Shoulder","Rt."],"M75.52":["Bursitis of left shoulder","Shoulder","Lt."],"M75.80":["Other shoulder lesions, unspecified shoulder","Shoulder",""],"M75.81":["Other shoulder lesions, right shoulder","Shoulder","Rt."],"M75.82":["Other shoulder lesions, left shoulder","Shoulder","Lt."],"M76.00":["Gluteal tendinitis, unspecified hip","Hip",""],"M76.01":["Gluteal tendinitis, right hip","Hip","Rt."],"M76.02":["Gluteal tendinitis, left hip","Hip","Lt."],"M76.10":["Psoas tendinitis, unspecified hip","Hip",""],"M76.11":["Psoas tendinitis, right hip","Hip","Rt."],"M76.12":["Psoas tendinitis, left hip","Hip","Lt."],"M76.30":["Iliotibial band syndrome, unspecified leg","Knee",""],"M76.31":["Iliotibial band syndrome, right leg","Knee","Rt."],"M76.32":["Iliotibial band syndrome, left leg","Knee","Lt."],"M76.50":["Patellar tendinitis, unspecified knee","Knee",""],"M76.51":["Patellar tendinitis, right knee","Knee","Rt."],"M76.52":["Patellar tendinitis, left knee","Knee","Lt."],"M76.60":["Achilles tendinitis, unspecified leg","Ankle/Foot",""],"M76.61":["Achilles tendinitis, right leg","Ankle/Foot","Rt."],"M76.62":["Achilles tendinitis, left leg","Ankle/Foot","Lt."],"M76.70":["Peroneal tendinitis, unspecified leg","Ankle/Foot",""],"M76.71":["Peroneal tendinitis, right leg","Ankle/Foot","Rt."],"M76.72":["Peroneal tendinitis, left leg","Ankle/Foot","Lt."],"M77.00":["Medial epicondylitis, unspecified elbow","Elbow",""],"M77.01":["Medial epicondylitis, right elbow","Elbow","Rt."],"M77.02":["Medial epicondylitis, left elbow","Elbow","Lt."],"M77.10":["Lateral epicondylitis, unspecified elbow","Elbow",""],"M77.11":["Lateral epicondylitis, right elbow","Elbow","Rt."],"M77.12":["Lateral epicondylitis, left elbow","Elbow","Lt."],"M77.30":["Calcaneal spur, unspecified foot","Ankle/Foot",""],"M77.31":["Calcaneal spur, right foot","Ankle/Foot","Rt."],"M77.32":["Calcaneal spur, left foot","Ankle/Foot","Lt."],"M77.40":["Metatarsalgia, unspecified foot","Ankle/Foot",""],"M77.41":["Metatarsalgia, right foot","Ankle/Foot","Rt."],"M77.42":["Metatarsalgia, left foot","Ankle/Foot","Lt."],"M79.10":["Myalgia, unspecified site","",""],"M79.11":["Myalgia of mastication muscle","",""],"M79.12":["Myalgia of auxiliary muscles, head and neck","",""],"M79.18":["Myalgia, other site","",""],"M79.601":["Pain in right arm","","Rt."],"M79.602":["Pain in left arm","","Lt."],"M79.603":["Pain in arm, unspecified","",""],"M79.604":["Pain in right leg","","Rt."],"M79.605":["Pain in left leg","","Lt."],"M79.606":["Pain in leg, unspecified","",""],"M79.609":["Pain in unspecified limb","",""],"M79.641":["Pain in right hand","Wrist/Hand","Rt."],"M79.642":["Pain in left hand","Wrist/Hand","Lt."],"M79.643":["Pain in unspecified hand","Wrist/Hand",""],"M79.644":["Pain in right finger(s)","Wrist/Hand","Rt."],"M79.645":["Pain in left finger(s)","Wrist/Hand","Lt."],"M79.646":["Pain in unspecified finger(s)","Wrist/Hand",""],"M79.651":["Pain in right thigh","","Rt."],"M79.652":["Pain in left thigh","","Lt."],"M79.659":["Pain in unspecified thigh","",""],"M79.661":["Pain in right lower leg","","Rt."],"M79.662":["Pain in left lower leg","","Lt."],"M79.669":["Pain in unspecified lower leg","",""],"M79.671":["Pain in right foot","Ankle/Foot","Rt."],"M79.672":["Pain in left foot","Ankle/Foot","Lt."],"M79.673":["Pain in unspecified foot","Ankle/Foot",""],"M79.674":["Pain in right toe(s)","Ankle/Foot","Rt."],"M79.675":["Pain in left toe(s)","Ankle/Foot","Lt."],"M79.676":["Pain in unspecified toe(s)","Ankle/Foot",""],"M79.81":["Nontraumatic hematoma of soft tissue","",""],"M87.050":["Idiopathic aseptic necrosis of pelvis","Hip",""],"M87.051":["Idiopathic aseptic necrosis of right femur","Hip","Rt."],"M87.052":["Idiopathic aseptic necrosis of left femur","Hip","Lt."],"M87.059":["Idiopathic aseptic necrosis of unspecified femur","Hip",""],"M93.221":["Osteochondritis dissecans, right elbow","Elbow","Rt."],"M93.222":["Osteochondritis dissecans, left elbow","Elbow","Lt."],"M93.229":["Osteochondritis dissecans, unspecified elbow","Elbow",""],"R07.89":["Other chest pain","",""],"R25.2":["Cramp and spasm","",""],"R26.2":["Difficulty in walking, not elsewhere classified","",""],"R26.81":["Unsteadiness on feet","",""],"R26.89":["Other abnormalities of gait and mobility","",""],"R29.3":["Abnormal posture","",""],"R60.0":["Localized edema","",""],"S13.4XXA":["Sprain of ligaments of cervical spine, initial encounter","Cervical",""],"S13.4XXD":["Sprain of ligaments of cervical spine, subsequent encounter","Cervical",""],"S16.1XXA":["Strain of muscle, fascia and tendon at neck level, initial encounter","Cervical",""],"S16.1XXD":["Strain of muscle, fascia and tendon at neck level, subsequent encounter","Cervical",""],"S33.5XXA":["Sprain of ligaments of lumbar spine, initial encounter","Lumbar",""],"S33.5XXD":["Sprain of ligaments of lumbar spine, subsequent encounter","Lumbar",""],"S39.012A":["Strain of muscle, fascia and tendon of lower back, initial encounter","Lumbar",""],"S39.012D":["Strain of muscle, fascia and tendon of lower back, subsequent encounter","Lumbar",""],"S43.421A":["Sprain of right rotator cuff capsule, initial encounter","Shoulder","Rt."],"S43.421D":["Sprain of right rotator cuff capsule, subsequent encounter","Shoulder","Rt."],"S43.422A":["Sprain of left rotator cuff capsule, initial encounter","Shoulder","Lt."],"S43.422D":["Sprain of left rotator cuff capsule, subsequent encounter","Shoulder","Lt."],"S43.429A":["Sprain of unspecified rotator cuff capsule, initial encounter","Shoulder",""],"S43.429D":["Sprain of unspecified rotator cuff capsule, subsequent encounter","Shoulder",""],"S43.50XA":["Sprain of unspecified acromioclavicular joint, initial encounter","Shoulder",""],"S43.50XD":["Sprain of unspecified acromioclavicular joint, subsequent encounter","Shoulder",""],"S43.51XA":["Sprain of right acromioclavicular joint, initial encounter","Shoulder","Rt."],"S43.51XD":["Sprain of right acromioclavicular joint, subsequent encounter","Shoulder","Rt."],"S43.52XA":["Sprain of left acromioclavicular joint, initial encounter","Shoulder","Lt."],"S43.52XD":["Sprain of left acromioclavicular joint, subsequent encounter","Shoulder","Lt."],"S46.011A":["Strain of muscle(s) and tendon(s) of the rotator cuff of right shoulder, initial encounter","Shoulder","Rt."],"S46.011D":["Strain of muscle(s) and tendon(s) of the rotator cuff of right shoulder, subsequent encounter","Shoulder","Rt."],"S46.012A":["Strain of muscle(s) and tendon(s) of the rotator cuff of left shoulder, initial encounter","Shoulder","Lt."],"S46.012D":["Strain of muscle(s) and tendon(s) of the rotator cuff of left shoulder, subsequent encounter","Shoulder","Lt."],"S46.019A":["Strain of muscle(s) and tendon(s) of the rotator cuff of unspecified shoulder, initial encounter","Shoulder",""],"S46.019D":["Strain of muscle(s) and tendon(s) of the rotator cuff of unspecified shoulder, subsequent encounter","Shoulder",""],"S53.20XA":["Traumatic rupture of unspecified radial collateral ligament, initial encounter","Elbow",""],"S53.20XD":["Traumatic rupture of unspecified radial collateral ligament, subsequent encounter","Elbow",""],"S53.21XA":["Traumatic rupture of right radial collateral ligament, initial encounter","Elbow","Rt."],"S53.21XD":["Traumatic rupture of right radial collateral ligament, subsequent encounter","Elbow","Rt."],"S53.22XA":["Traumatic rupture of left radial collateral ligament, initial encounter","Elbow","Lt."],"S53.22XD":["Traumatic rupture of left radial collateral ligament, subsequent encounter","Elbow","Lt."],"S53.30XA":["Traumatic rupture of unspecified ulnar collateral ligament, initial encounter","Elbow",""],"S53.30XD":["Traumatic rupture of unspecified ulnar collateral ligament, subsequent encounter","Elbow",""],"S53.31XA":["Traumatic rupture of right ulnar collateral ligament, initial encounter","Elbow","Rt."],"S53.31XD":["Traumatic rupture of right ulnar collateral ligament, subsequent encounter","Elbow","Rt."],"S53.32XA":["Traumatic rupture of left ulnar collateral ligament, initial encounter","Elbow","Lt."],"S53.32XD":["Traumatic rupture of left ulnar collateral ligament, subsequent encounter","Elbow","Lt."],"S76.011A":["Strain of muscle, fascia and tendon of right hip, initial encounter","Hip","Rt."],"S76.011D":["Strain of muscle, fascia and tendon of right hip, subsequent encounter","Hip","Rt."],"S76.012A":["Strain of muscle, fascia and tendon of left hip, initial encounter","Hip","Lt."],"S76.012D":["Strain of muscle, fascia and tendon of left hip, subsequent encounter","Hip","Lt."],"S76.019A":["Strain of muscle, fascia and tendon of unspecified hip, initial encounter","Hip",""],"S76.019D":["Strain of muscle, fascia and tendon of unspecified hip, subsequent encounter","Hip",""],"S76.111A":["Strain of right quadriceps muscle, fascia and tendon, initial encounter","","Rt."],"S76.111D":["Strain of right quadriceps muscle, fascia and tendon, subsequent encounter","","Rt."],"S76.112A":["Strain of left quadriceps muscle, fascia and tendon, initial encounter","","Lt."],"S76.112D":["Strain of left quadriceps muscle, fascia and tendon, subsequent encounter","","Lt."],"S76.119A":["Strain of unspecified quadriceps muscle, fascia and tendon, initial encounter","",""],"S76.119D":["Strain of unspecified quadriceps muscle, fascia and tendon, subsequent encounter","",""],"S83.241A":["Other tear of medial meniscus, current injury, right knee, initial encounter","Knee","Rt."],"S83.241D":["Other tear of medial meniscus, current injury, right knee, subsequent encounter","Knee","Rt."],"S83.242A":["Other tear of medial meniscus, current injury, left knee, initial encounter","Knee","Lt."],"S83.242D":["Other tear of medial meniscus, current injury, left knee, subsequent encounter","Knee","Lt."],"S83.249A":["Other tear of medial meniscus, current injury, unspecified knee, initial encounter","Knee",""],"S83.249D":["Other tear of medial meniscus, current injury, unspecified knee, subsequent encounter","Knee",""],"S83.411A":["Sprain of medial collateral ligament of right knee, initial encounter","Knee","Rt."],"S83.411D":["Sprain of medial collateral ligament of right knee, subsequent encounter","Knee","Rt."],"S83.412A":["Sprain of medial collateral ligament of left knee, initial encounter","Knee","Lt."],"S83.412D":["Sprain of medial collateral ligament of left knee, subsequent encounter","Knee","Lt."],"S83.419A":["Sprain of medial collateral ligament of unspecified knee, initial encounter","Knee",""],"S83.419D":["Sprain of medial collateral ligament of unspecified knee, subsequent encounter","Knee",""],"S83.511A":["Sprain of anterior cruciate ligament of right knee, initial encounter","Knee","Rt."],"S83.511D":["Sprain of anterior cruciate ligament of right knee, subsequent encounter","Knee","Rt."],"S83.512A":["Sprain of anterior cruciate ligament of left knee, initial encounter","Knee","Lt."],"S83.512D":["Sprain of anterior cruciate ligament of left knee, subsequent encounter","Knee","Lt."],"S83.519A":["Sprain of anterior cruciate ligament of unspecified knee, initial encounter","Knee",""],"S83.519D":["Sprain of anterior cruciate ligament of unspecified knee, subsequent encounter","Knee",""],"S86.011A":["Strain of right Achilles tendon, initial encounter","Ankle/Foot","Rt."],"S86.011D":["Strain of right Achilles tendon, subsequent encounter","Ankle/Foot","Rt."],"S86.012A":["Strain of left Achilles tendon, initial encounter","Ankle/Foot","Lt."],"S86.012D":["Strain of left Achilles tendon, subsequent encounter","Ankle/Foot","Lt."],"S86.019A":["Strain of unspecified Achilles tendon, initial encounter","Ankle/Foot",""],"S86.019D":["Strain of unspecified Achilles tendon, subsequent encounter","Ankle/Foot",""],"S90.00XA":["Contusion of unspecified ankle, initial encounter","Ankle/Foot",""],"S90.00XD":["Contusion of unspecified ankle, subsequent encounter","Ankle/Foot",""],"S90.01XA":["Contusion of right ankle, initial encounter","Ankle/Foot","Rt."],"S90.01XD":["Contusion of right ankle, subsequent encounter","Ankle/Foot","Rt."],"S90.02XA":["Contusion of left ankle, initial encounter","Ankle/Foot","Lt."],"S90.02XD":["Contusion of left ankle, subsequent encounter","Ankle/Foot","Lt."],"S93.401A":["Sprain of unspecified ligament of right ankle, initial encounter","Ankle/Foot","Rt."],"S93.401D":["Sprain of unspecified ligament of right ankle, subsequent encounter","Ankle/Foot","Rt."],"S93.402A":["Sprain of unspecified ligament of left ankle, initial encounter","Ankle/Foot","Lt."],"S93.402D":["Sprain of unspecified ligament of left ankle, subsequent encounter","Ankle/Foot","Lt."],"S93.409A":["Sprain of unspecified ligament of unspecified ankle, initial encounter","Ankle/Foot",""],"S93.409D":["Sprain of unspecified ligament of unspecified ankle, subsequent encounter","Ankle/Foot",""],"S93.491A":["Sprain of other ligament of right ankle, initial encounter","Ankle/Foot","Rt."],"S93.491D":["Sprain of other ligament of right ankle, subsequent encounter","Ankle/Foot","Rt."],"S93.492A":["Sprain of other ligament of left ankle, initial encounter","Ankle/Foot","Lt."],"S93.492D":["Sprain of other ligament of left ankle, subsequent encounter","Ankle/Foot","Lt."],"S93.499A":["Sprain of other ligament of unspecified ankle, initial encounter","Ankle/Foot",""],"S93.499D":["Sprain of other ligament of unspecified ankle, subsequent encounter","Ankle/Foot",""],"Z47.1":["Aftercare following joint replacement surgery","",""],"Z47.89":["Encounter for other orthopedic aftercare","",""],"Z96.60":["Presence of unspecified orthopedic joint implant","",""],"Z96.611":["Presence of right artificial shoulder joint","Shoulder","Rt."],"Z96.612":["Presence of left artificial shoulder joint","Shoulder","Lt."],"Z96.619":["Presence of unspecified artificial shoulder joint","Shoulder",""],"Z96.621":["Presence of right artificial elbow joint","Elbow","Rt."],"Z96.622":["Presence of left artificial elbow joint","Elbow","Lt."],"Z96.629":["Presence of unspecified artificial elbow joint","Elbow",""],"Z96.631":["Presence of right artificial wrist joint","Wrist/Hand","Rt."],"Z96.632":["Presence of left artificial wrist joint","Wrist/Hand","Lt."],"Z96.639":["Presence of unspecified artificial wrist joint","Wrist/Hand",""],"Z96.641":["Presence of right artificial hip joint","Hip","Rt."],"Z96.642":["Presence of left artificial hip joint","Hip","Lt."],"Z96.643":["Presence of artificial hip joint, bilateral","Hip","Both"],"Z96.649":["Presence of unspecified artificial hip joint","Hip",""],"Z96.651":["Presence of right artificial knee joint","Knee","Rt."],"Z96.652":["Presence of left artificial knee joint","Knee","Lt."],"Z96.653":["Presence of artificial knee joint, bilateral","Knee","Both"],"Z96.659":["Presence of unspecified artificial knee joint","Knee",""],"Z96.661":["Presence of right artificial ankle joint","Ankle/Foot","Rt."],"Z96.662":["Presence of left artificial ankle joint","Ankle/Foot","Lt."],"Z96.669":["Presence of unspecified artificial ankle joint","Ankle/Foot",""],"Z96.691":["Finger-joint replacement of right hand","","Rt."],"Z96.692":["Finger-joint replacement of left hand","","Lt."],"Z96.693":["Finger-joint replacement, bilateral","","Both"],"Z96.698":["Presence of other orthopedic joint implants","",""],"Z98.890":["Other specified postprocedural states","",""],"Z98.891":["History of uterine scar from previous surgery","",""]};
// Codes the owner actually used since 2026-09-01, most patients first (counts only). Shown first in the picker.
const ICD_COMMON = ["M54.2", "M54.5", "M54.6", "M25.511", "M62.830", "M25.512", "M79.12", "M25.561", "M25.562", "R25.2", "M75.42", "M76.51", "M54.16", "M25.462", "R29.3", "M79.672", "M76.62", "M75.41", "M76.52", "M77.12", "R07.89", "M25.551", "M54.41", "M87.051", "M75.82", "M75.02", "M54.40", "M77.11", "M93.221", "M62.81", "M47.22", "M54.32", "M77.32", "M72.2", "M25.522", "M79.661", "M79.81", "M62.061", "M66.361", "M48.062", "M75.52", "M76.61", "M79.10", "S43.52XA", "M25.571", "M47.812", "M53.3", "M47.892", "M25.311", "M50.30", "M17.9", "M23.322", "S76.011A", "S76.111A", "M79.18", "M22.01", "M22.02", "M25.371", "M25.372", "M22.2X1", "M54.81", "S93.492A", "S90.02XA", "S53.21XD", "S53.31XD", "M25.421", "M25.621", "R60.0"];
