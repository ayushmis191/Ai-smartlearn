import type { QuizQuestion, Subject, SubjectId } from "../types";

/**
 * Educational Subjects & Topics Data
 * ------------------------------------------------------------
 * Covers the three core subjects for AI SmartLearn:
 * 1. Python Programming
 * 2. Mathematics
 * 3. Science
 * Each subject contains beginner-friendly explanations, examples,
 * and a 5-question multiple-choice quiz.
 */

export const SUBJECTS: Subject[] = [
  {
    id: "python",
    name: "Python Programming",
    shortName: "Python",
    description:
      "Learn core programming concepts using Python's clean, readable syntax—ideal for beginners entering software development and AI.",
    topics: [
      {
        id: "py-variables",
        title: "Variables and Data Types",
        summary: "Store numbers, text, and true/false values in named containers.",
        explanation:
          "A variable acts like a labeled box in memory where you store data to reuse later. Python automatically figures out the data type—such as integers (whole numbers), floats (decimals), strings (text), and booleans (True or False).",
        exampleLabel: "Python Example",
        exampleCodeOrFormula: `student_name = "Ayush"\nage = 20\ncgpa = 8.6\nis_enrolled = True\nprint(student_name, "is", age, "years old")`,
        keyTakeaway: "Use descriptive lowercase variable names with underscores (snake_case).",
        tutorPrompt: "Explain Python variables and data types with 3 simple examples for beginners.",
      },
      {
        id: "py-conditionals",
        title: "Conditional Statements (if / else)",
        summary: "Make decisions in your program based on logical conditions.",
        explanation:
          "Programs often need to choose different actions depending on the situation. Using if, elif, and else statements, Python checks whether a condition is True and runs only the matching indented block of code.",
        exampleLabel: "Python Example",
        exampleCodeOrFormula: `score = 82\nif score >= 75:\n    print("Distinction")\nelif score >= 40:\n    print("Pass")\nelse:\n    print("Needs Practice")`,
        keyTakeaway: "Indentation (4 spaces) tells Python which code belongs inside the if block.",
        tutorPrompt: "How do if, elif, and else statements work in Python? Give a student grade example.",
      },
      {
        id: "py-loops",
        title: "Loops (for and while)",
        summary: "Repeat tasks automatically without writing duplicate lines of code.",
        explanation:
          "A 'for' loop iterates over a sequence like a list or a range of numbers when you know how many times to repeat. A 'while' loop keeps running as long as a condition stays True.",
        exampleLabel: "Python Example",
        exampleCodeOrFormula: `for num in range(1, 6):\n    print("Step:", num)\n\n# Output: Step: 1 through Step: 5`,
        keyTakeaway: "Remember that range(1, 6) starts at 1 and stops before 6.",
        tutorPrompt: "What is the difference between a for loop and a while loop in Python?",
      },
      {
        id: "py-functions",
        title: "Functions and Reusability",
        summary: "Group reusable logic into named blocks using the def keyword.",
        explanation:
          "Functions let you organize code into clean, reusable pieces. You can pass inputs (parameters) into a function and send back a result using the return keyword.",
        exampleLabel: "Python Example",
        exampleCodeOrFormula: `def calculate_percentage(obtained, total):\n    return (obtained / total) * 100\n\nresult = calculate_percentage(4, 5)\nprint(f"Score: {result}%")`,
        keyTakeaway: "Functions keep programs clean, easy to test, and simple to debug.",
        tutorPrompt: "Explain how Python functions work with parameters and return values.",
      },
    ],
  },
  {
    id: "mathematics",
    name: "Mathematics",
    shortName: "Mathematics",
    description:
      "Build strong analytical thinking with foundational algebra, percentages, geometry, and probability concepts.",
    topics: [
      {
        id: "math-linear",
        title: "Linear Equations in One Variable",
        summary: "Solve for an unknown value (x) by keeping both sides balanced.",
        explanation:
          "A linear equation represents a balance scale. Whatever mathematical operation you perform on the left side of the equals sign (=), you must perform on the right side to keep the equation true and isolate x.",
        exampleLabel: "Worked Example",
        exampleCodeOrFormula: `Solve: 3x + 6 = 21\nStep 1: Subtract 6 from both sides -> 3x = 15\nStep 2: Divide both sides by 3    -> x = 5`,
        keyTakeaway: "Always check your answer by substituting x back into the original equation.",
        tutorPrompt: "Teach me how to solve linear equations step by step with two practice problems.",
      },
      {
        id: "math-percentages",
        title: "Percentages and Ratios",
        summary: "Compare parts to a whole and calculate real-world rates.",
        explanation:
          "Percent literally means 'per hundred' (out of 100). Percentages make it easy to compare quiz scores, discounts, interest rates, and growth on a common 0–100 scale.",
        exampleLabel: "Formula & Example",
        exampleCodeOrFormula: `Percentage = (Part / Whole) × 100\nExample: 42 marks out of 50\n(42 / 50) × 100 = 84%`,
        keyTakeaway: "To convert a decimal to a percentage, multiply by 100 (0.75 = 75%).",
        tutorPrompt: "Explain how to calculate percentages and percentage increase in simple steps.",
      },
      {
        id: "math-quadratic",
        title: "Quadratic Equations Basics",
        summary: "Understand equations with x² and find their roots.",
        explanation:
          "A quadratic equation has the standard form ax² + bx + c = 0 where a ≠ 0. Unlike linear equations that graph as straight lines, quadratics form smooth U-shaped curves called parabolas.",
        exampleLabel: "Standard Formula",
        exampleCodeOrFormula: `ax² + bx + c = 0\nQuadratic Formula:\nx = (-b ± √(b² - 4ac)) / (2a)`,
        keyTakeaway: "The term b² - 4ac (the discriminant) tells you how many real solutions exist.",
        tutorPrompt: "Explain quadratic equations and the quadratic formula in beginner-friendly terms.",
      },
      {
        id: "math-probability",
        title: "Introduction to Probability",
        summary: "Measure how likely an event is to happen from 0 to 1.",
        explanation:
          "Probability quantifies uncertainty. A probability of 0 means an event is impossible, while 1 (or 100%) means it is guaranteed. For equally likely outcomes, divide favorable outcomes by total possible outcomes.",
        exampleLabel: "Formula & Example",
        exampleCodeOrFormula: `P(Event) = Favorable Outcomes / Total Outcomes\nRolling an even number on a 6-sided die:\nEven numbers = {2, 4, 6} (3 outcomes)\nP(Even) = 3 / 6 = 1/2 = 0.5 (50%)`,
        keyTakeaway: "The probabilities of all possible outcomes always add up to 1.",
        tutorPrompt: "Explain basic probability with dice and coin toss examples.",
      },
    ],
  },
  {
    id: "science",
    name: "Science",
    shortName: "Science",
    description:
      "Explore essential physics, chemistry, and biology principles that explain how the natural and physical world works.",
    topics: [
      {
        id: "sci-newton",
        title: "Newton's Laws of Motion",
        summary: "Understand how forces cause objects to stay still, move, or accelerate.",
        explanation:
          "Sir Isaac Newton described motion with three laws: (1) Inertia—objects keep doing what they are doing unless a force acts on them; (2) Force equals mass times acceleration (F = m × a); (3) Every action has an equal and opposite reaction.",
        exampleLabel: "Core Law & Formula",
        exampleCodeOrFormula: `Second Law: F = m × a\nIf a 2 kg ball accelerates at 3 m/s²:\nForce = 2 × 3 = 6 Newtons (N)`,
        keyTakeaway: "Heavier objects (larger mass) need more force to achieve the same acceleration.",
        tutorPrompt: "Explain Newton's three laws of motion using everyday real-life examples.",
      },
      {
        id: "sci-photosynthesis",
        title: "Photosynthesis in Plants",
        summary: "How green plants convert sunlight, water, and CO₂ into food and oxygen.",
        explanation:
          "Plants are natural solar factories. Inside leaf cells called chloroplasts, green chlorophyll captures sunlight energy to combine carbon dioxide from the air and water from the soil into glucose (sugar) and oxygen.",
        exampleLabel: "Balanced Equation",
        exampleCodeOrFormula: `6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂\n(Carbon Dioxide + Water → Glucose + Oxygen)`,
        keyTakeaway: "Photosynthesis supplies both food energy for ecosystems and oxygen for respiration.",
        tutorPrompt: "Explain photosynthesis simply and why chlorophyll is important for plants.",
      },
      {
        id: "sci-atoms",
        title: "Atomic Structure and Elements",
        summary: "Meet protons, neutrons, and electrons—the building blocks of matter.",
        explanation:
          "Every element is made of tiny atoms. At the center is the nucleus containing positively charged protons and neutral neutrons. Negatively charged electrons orbit around the nucleus in energy shells.",
        exampleLabel: "Atomic Particles",
        exampleCodeOrFormula: `Proton   (+1 charge) -> in nucleus\nNeutron  ( 0 charge) -> in nucleus\nElectron (-1 charge) -> orbits outside\nAtomic Number = Number of Protons`,
        keyTakeaway: "The number of protons defines which element an atom is (e.g., Carbon always has 6).",
        tutorPrompt: "Explain protons, neutrons, and electrons in simple terms for a college beginner.",
      },
      {
        id: "sci-states",
        title: "States of Matter and Heat Energy",
        summary: "How particle spacing and energy create solids, liquids, and gases.",
        explanation:
          "Matter exists mainly as solid, liquid, or gas depending on how tightly particles are packed and how fast they move. Adding heat increases particle kinetic energy, causing melting or evaporation.",
        exampleLabel: "Water Example",
        exampleCodeOrFormula: `Ice (Solid, < 0°C)   -> Tightly packed, vibrates\nWater (Liquid, 0–100°C) -> Slides freely\nSteam (Gas, > 100°C) -> Fast moving, fills space`,
        keyTakeaway: "Changing state is a physical change—H₂O molecules remain H₂O in ice, water, and steam.",
        tutorPrompt: "How does temperature change matter between solid, liquid, and gas?",
      },
    ],
  },
];

/**
 * 5 Multiple-Choice Questions per Subject (4 options, 1 correct answer each).
 */
export const QUIZZES_BY_SUBJECT: Record<SubjectId, QuizQuestion[]> = {
  python: [
    {
      id: "py-q1",
      question: "Which keyword is used to define a function in Python?",
      options: ["function", "def", "define", "fun"],
      correctIndex: 1,
      explanation: "Python uses the 'def' keyword followed by the function name and parentheses.",
    },
    {
      id: "py-q2",
      question: "What will `print(type(3.14))` output in Python?",
      options: ["<class 'int'>", "<class 'str'>", "<class 'float'>", "<class 'bool'>"],
      correctIndex: 2,
      explanation: "Decimal numbers like 3.14 are stored as floating-point numbers ('float').",
    },
    {
      id: "py-q3",
      question: "Which numbers does `range(1, 5)` generate in a Python for loop?",
      options: ["1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "1, 2, 3, 4", "2, 3, 4, 5"],
      correctIndex: 2,
      explanation: "range(start, stop) includes the start value (1) and stops right before 5.",
    },
    {
      id: "py-q4",
      question: "Which data structure stores ordered, changeable items inside square brackets `[ ]`?",
      options: ["List", "Tuple", "Dictionary", "Set"],
      correctIndex: 0,
      explanation: "A Python list uses square brackets `[1, 2, 3]` and can be modified after creation.",
    },
    {
      id: "py-q5",
      question: "What does the `len(\"SmartLearn\")` function return?",
      options: ["9", "10", "11", "Error"],
      correctIndex: 1,
      explanation: "len() counts every character in the string 'SmartLearn', which has 10 letters.",
    },
  ],
  mathematics: [
    {
      id: "math-q1",
      question: "If 4x - 8 = 12, what is the value of x?",
      options: ["3", "4", "5", "6"],
      correctIndex: 2,
      explanation: "Add 8 to both sides to get 4x = 20, then divide by 4 to get x = 5.",
    },
    {
      id: "math-q2",
      question: "What is 25% of 200?",
      options: ["25", "40", "50", "75"],
      correctIndex: 2,
      explanation: "25% equals 25/100 (or 1/4). One-quarter of 200 is 50.",
    },
    {
      id: "math-q3",
      question: "If you roll a fair 6-sided die once, what is the probability of rolling a number greater than 4?",
      options: ["1/6", "1/3", "1/2", "2/3"],
      correctIndex: 1,
      explanation: "Numbers greater than 4 are {5, 6} (2 outcomes out of 6). 2/6 simplifies to 1/3.",
    },
    {
      id: "math-q4",
      question: "In the linear equation y = 2x + 3, what is the slope of the line?",
      options: ["2", "3", "5", "1.5"],
      correctIndex: 0,
      explanation: "In slope-intercept form y = mx + b, 'm' is the slope, so the slope is 2.",
    },
    {
      id: "math-q5",
      question: "A student scores 45 out of 50 on a test. What is their percentage score?",
      options: ["80%", "85%", "90%", "95%"],
      correctIndex: 2,
      explanation: "(45 / 50) × 100 = 0.9 × 100 = 90%.",
    },
  ],
  science: [
    {
      id: "sci-q1",
      question: "Which subatomic particle carries a positive (+1) electrical charge?",
      options: ["Electron", "Neutron", "Proton", "Photon"],
      correctIndex: 2,
      explanation: "Protons have a positive charge, electrons are negative, and neutrons are neutral.",
    },
    {
      id: "sci-q2",
      question: "According to Newton's Second Law (F = m × a), what force is needed to accelerate a 5 kg object at 4 m/s²?",
      options: ["9 N", "12 N", "20 N", "1.25 N"],
      correctIndex: 2,
      explanation: "Multiply mass by acceleration: 5 kg × 4 m/s² = 20 Newtons (N).",
    },
    {
      id: "sci-q3",
      question: "Which gas do green plants absorb from the air during photosynthesis?",
      options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
      correctIndex: 2,
      explanation: "Plants take in carbon dioxide (CO₂) and release oxygen (O₂) during photosynthesis.",
    },
    {
      id: "sci-q4",
      question: "At standard atmospheric pressure, at what temperature does pure water boil?",
      options: ["0°C", "50°C", "100°C", "212°C"],
      correctIndex: 2,
      explanation: "Pure water boils at 100°C (which equals 212°F) at standard sea-level pressure.",
    },
    {
      id: "sci-q5",
      question: "Which organelle inside a plant cell captures light energy for photosynthesis?",
      options: ["Mitochondria", "Chloroplast", "Nucleus", "Ribosome"],
      correctIndex: 1,
      explanation: "Chloroplasts contain green chlorophyll pigment that absorbs sunlight.",
    },
  ],
};
