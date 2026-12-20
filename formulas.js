/* ==========================================================================
   Formula Sheet Builder — Chapter & Formula Dataset
   Add new chapters by appending an object to FORMULA_DATABASE.
   ========================================================================== */

window.FORMULA_DATABASE = [
  /* ===================== MATHEMATICS ===================== */
  {
    id: "math-quadratic-equations",
    subject: "Mathematics",
    chapter: "Quadratic Equations",
    aliases: ["quadratic", "roots", "discriminant", "algebra", "parabola"],
    summary:
      "Key formulas for solving second-degree polynomial equations, analyzing the nature of roots, and connecting roots to coefficients.",
    subtopics: [
      {
        title: "Standard Form & Solutions",
        formulas: [
          {
            name: "Standard Quadratic Equation",
            expression: "ax² + bx + c = 0",
            explanation:
              "General form of a quadratic equation where the highest power of the variable x is 2.",
            variables: [
              { symbol: "x", meaning: "Unknown variable", unit: "" },
              { symbol: "a", meaning: "Coefficient of x² (leading coefficient)", unit: "" },
              { symbol: "b", meaning: "Coefficient of x", unit: "" },
              { symbol: "c", meaning: "Constant term", unit: "" }
            ],
            note: "Condition: a ≠ 0. If a = 0, the equation becomes linear."
          },
          {
            name: "Quadratic Formula",
            expression: "x = (−b ± √(b² − 4ac)) / 2a",
            explanation:
              "Directly finds both roots of any quadratic equation using its coefficients.",
            variables: [
              { symbol: "x", meaning: "Roots (solutions) of the equation", unit: "" },
              { symbol: "a, b, c", meaning: "Real coefficients from ax² + bx + c = 0", unit: "" }
            ],
            note: "Always write the equation in standard form ax² + bx + c = 0 before identifying a, b, and c."
          },
          {
            name: "Discriminant",
            expression: "D = b² − 4ac",
            explanation:
              "Determines the nature and count of roots without solving the full equation.",
            variables: [
              { symbol: "D", meaning: "Discriminant value", unit: "" },
              { symbol: "a, b, c", meaning: "Coefficients of the quadratic equation", unit: "" }
            ],
            note: "D > 0: two distinct real roots • D = 0: two equal real roots • D < 0: complex conjugate roots."
          }
        ]
      },
      {
        title: "Relations Between Roots & Vertex",
        formulas: [
          {
            name: "Sum of Roots",
            expression: "α + β = −b / a",
            explanation:
              "Gives the sum of the two roots directly from the equation's coefficients.",
            variables: [
              { symbol: "α, β", meaning: "Two roots of the quadratic equation", unit: "" },
              { symbol: "a, b", meaning: "Coefficients of x² and x", unit: "" }
            ]
          },
          {
            name: "Product of Roots",
            expression: "α · β = c / a",
            explanation:
              "Gives the product of the two roots directly from the constant and leading coefficient.",
            variables: [
              { symbol: "α, β", meaning: "Two roots of the quadratic equation", unit: "" },
              { symbol: "c, a", meaning: "Constant term and leading coefficient", unit: "" }
            ]
          },
          {
            name: "Forming Equation from Roots",
            expression: "x² − (α + β)x + αβ = 0",
            explanation:
              "Constructs a quadratic equation when the sum and product of its roots are known.",
            variables: [
              { symbol: "α + β", meaning: "Sum of the given roots", unit: "" },
              { symbol: "αβ", meaning: "Product of the given roots", unit: "" }
            ]
          },
          {
            name: "Vertex of Parabola",
            expression: "h = −b / 2a,   k = c − b² / 4a",
            explanation:
              "Finds the turning point (minimum if a > 0, maximum if a < 0) of y = ax² + bx + c.",
            variables: [
              { symbol: "(h, k)", meaning: "Coordinates of the parabola's vertex", unit: "" },
              { symbol: "a, b, c", meaning: "Quadratic coefficients", unit: "" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "math-trigonometry",
    subject: "Mathematics",
    chapter: "Trigonometry",
    aliases: ["trig", "sin", "cos", "tan", "identities", "angles", "ratios"],
    summary:
      "Core trigonometric ratios, fundamental Pythagorean identities, angle-sum rules, and double-angle formulas.",
    subtopics: [
      {
        title: "Basic Trigonometric Ratios",
        formulas: [
          {
            name: "Sine, Cosine & Tangent",
            expression: "sin θ = P / H,   cos θ = B / H,   tan θ = P / B",
            explanation:
              "Relates acute angles of a right-angled triangle to ratios of its side lengths.",
            variables: [
              { symbol: "θ", meaning: "Acute reference angle", unit: "deg or rad" },
              { symbol: "P", meaning: "Perpendicular (opposite side)", unit: "length" },
              { symbol: "B", meaning: "Base (adjacent side)", unit: "length" },
              { symbol: "H", meaning: "Hypotenuse (longest side)", unit: "length" }
            ],
            note: "Memory aid: SOH–CAH–TOA. Also, tan θ = sin θ / cos θ (for cos θ ≠ 0)."
          },
          {
            name: "Reciprocal Ratios",
            expression: "csc θ = 1 / sin θ,   sec θ = 1 / cos θ,   cot θ = 1 / tan θ",
            explanation:
              "Defines the three reciprocal trigonometric functions for simplifying expressions.",
            variables: [
              { symbol: "θ", meaning: "Angle (where denominator ≠ 0)", unit: "deg or rad" }
            ]
          },
          {
            name: "Degree–Radian Conversion",
            expression: "radians = degrees × (π / 180°)",
            explanation:
              "Converts angles between degrees and radians for calculus and physics problems.",
            variables: [
              { symbol: "π", meaning: "Mathematical constant (≈ 3.14159)", unit: "" }
            ],
            note: "Key values: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 180° = π."
          }
        ]
      },
      {
        title: "Fundamental & Compound Identities",
        formulas: [
          {
            name: "Pythagorean Identities",
            expression: "sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ  |  1 + cot²θ = csc²θ",
            explanation:
              "Core identities derived from the Pythagorean theorem; true for all valid angles.",
            variables: [
              { symbol: "θ", meaning: "Any angle in the domain of the function", unit: "deg or rad" }
            ]
          },
          {
            name: "Angle Sum & Difference",
            expression: "sin(A ± B) = sin A cos B ± cos A sin B",
            explanation:
              "Expands the sine of a sum or difference of two angles into simpler products.",
            variables: [
              { symbol: "A, B", meaning: "Two angles", unit: "deg or rad" }
            ],
            note: "Cosine rule flips the sign: cos(A ± B) = cos A cos B ∓ sin A sin B."
          },
          {
            name: "Double-Angle Formulas",
            expression: "sin 2θ = 2 sin θ cos θ,   cos 2θ = cos²θ − sin²θ",
            explanation:
              "Expresses trigonometric functions of twice an angle in terms of single-angle ratios.",
            variables: [
              { symbol: "θ", meaning: "Base angle", unit: "deg or rad" }
            ],
            note: "Alternate forms: cos 2θ = 2cos²θ − 1 = 1 − 2sin²θ."
          }
        ]
      }
    ]
  },

  {
    id: "math-coordinate-geometry",
    subject: "Mathematics",
    chapter: "Coordinate Geometry",
    aliases: ["coordinate", "distance", "midpoint", "slope", "line", "cartesian"],
    summary:
      "Essential formulas for distances, section points, triangle area, and straight-line equations in the Cartesian plane.",
    subtopics: [
      {
        title: "Points, Distance & Division",
        formulas: [
          {
            name: "Distance Formula",
            expression: "d = √((x₂ − x₁)² + (y₂ − y₁)²)",
            explanation:
              "Computes the straight-line distance between two points in the 2D plane.",
            variables: [
              { symbol: "d", meaning: "Distance between the points", unit: "units" },
              { symbol: "(x₁, y₁)", meaning: "Coordinates of the first point", unit: "" },
              { symbol: "(x₂, y₂)", meaning: "Coordinates of the second point", unit: "" }
            ]
          },
          {
            name: "Midpoint Formula",
            expression: "M = ((x₁ + x₂) / 2,  (y₁ + y₂) / 2)",
            explanation:
              "Finds the exact center point lying halfway between two given points.",
            variables: [
              { symbol: "M", meaning: "Midpoint coordinates", unit: "" },
              { symbol: "(x₁, y₁), (x₂, y₂)", meaning: "Endpoint coordinates", unit: "" }
            ]
          },
          {
            name: "Section Formula (Internal)",
            expression: "P = ((m·x₂ + n·x₁) / (m + n),  (m·y₂ + n·y₁) / (m + n))",
            explanation:
              "Finds the point dividing the segment between two points internally in ratio m : n.",
            variables: [
              { symbol: "P", meaning: "Dividing point", unit: "" },
              { symbol: "m : n", meaning: "Ratio of segment lengths AP : PB", unit: "" }
            ],
            note: "Watch the cross-pairing: m multiplies x₂ and y₂, while n multiplies x₁ and y₁."
          },
          {
            name: "Area of a Triangle",
            expression: "A = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|",
            explanation:
              "Calculates the area of a triangle given the coordinates of its three vertices.",
            variables: [
              { symbol: "A", meaning: "Area (always non-negative)", unit: "sq. units" },
              { symbol: "(xᵢ, yᵢ)", meaning: "Coordinates of vertex i (i = 1, 2, 3)", unit: "" }
            ],
            note: "If A = 0, the three points are collinear (lie on the same straight line)."
          }
        ]
      },
      {
        title: "Straight Lines",
        formulas: [
          {
            name: "Slope (Gradient) of a Line",
            expression: "m = (y₂ − y₁) / (x₂ − x₁) = tan θ",
            explanation:
              "Measures how steeply a line rises or falls between two distinct points.",
            variables: [
              { symbol: "m", meaning: "Slope of the line", unit: "" },
              { symbol: "θ", meaning: "Angle made with positive x-axis", unit: "deg or rad" }
            ],
            note: "Parallel lines: m₁ = m₂ • Perpendicular lines: m₁ · m₂ = −1 (for non-vertical lines)."
          },
          {
            name: "Slope–Intercept & Point–Slope Forms",
            expression: "y = mx + c   |   y − y₁ = m(x − x₁)",
            explanation:
              "Standard equations for writing a straight line from its slope and y-intercept or a known point.",
            variables: [
              { symbol: "m", meaning: "Slope of the line", unit: "" },
              { symbol: "c", meaning: "y-intercept (value of y when x = 0)", unit: "" },
              { symbol: "(x₁, y₁)", meaning: "Known point on the line", unit: "" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "math-arithmetic-progression",
    subject: "Mathematics",
    chapter: "Arithmetic Progression",
    aliases: ["ap", "sequence", "series", "arithmetic", "progression", "sum of n terms"],
    summary:
      "Formulas for finding terms, common differences, arithmetic means, and partial sums in an Arithmetic Progression (AP).",
    subtopics: [
      {
        title: "Terms & Common Difference",
        formulas: [
          {
            name: "Common Difference",
            expression: "d = aₙ − aₙ₋₁",
            explanation:
              "Constant difference between any term and its immediately preceding term in an AP.",
            variables: [
              { symbol: "d", meaning: "Common difference", unit: "" },
              { symbol: "aₙ", meaning: "n-th term of the progression", unit: "" },
              { symbol: "aₙ₋₁", meaning: "Term just before the n-th term", unit: "" }
            ],
            note: "An AP increases when d > 0, decreases when d < 0, and stays constant when d = 0."
          },
          {
            name: "n-th Term Formula",
            expression: "aₙ = a + (n − 1)d",
            explanation:
              "Computes any term directly without listing all previous terms.",
            variables: [
              { symbol: "aₙ", meaning: "n-th term (general term)", unit: "" },
              { symbol: "a", meaning: "First term (a₁)", unit: "" },
              { symbol: "n", meaning: "Term position (positive integer)", unit: "" },
              { symbol: "d", meaning: "Common difference", unit: "" }
            ]
          },
          {
            name: "Arithmetic Mean",
            expression: "AM = (a + b) / 2",
            explanation:
              "Finds the middle value that makes a, AM, b three consecutive terms of an AP.",
            variables: [
              { symbol: "a, b", meaning: "Two given numbers", unit: "" }
            ]
          }
        ]
      },
      {
        title: "Sums of Series",
        formulas: [
          {
            name: "Sum of First n Terms",
            expression: "Sₙ = (n / 2) [2a + (n − 1)d]",
            explanation:
              "Calculates the total sum of the first n terms when first term and common difference are known.",
            variables: [
              { symbol: "Sₙ", meaning: "Sum of the first n terms", unit: "" },
              { symbol: "n", meaning: "Number of terms", unit: "" },
              { symbol: "a", meaning: "First term", unit: "" },
              { symbol: "d", meaning: "Common difference", unit: "" }
            ]
          },
          {
            name: "Sum Using First & Last Term",
            expression: "Sₙ = (n / 2)(a + l)",
            explanation:
              "Quick shortcut for summing an AP when the last term l is already known.",
            variables: [
              { symbol: "l", meaning: "Last (n-th) term of the AP", unit: "" },
              { symbol: "a", meaning: "First term", unit: "" },
              { symbol: "n", meaning: "Total number of terms", unit: "" }
            ]
          },
          {
            name: "Sum of First n Natural Numbers",
            expression: "1 + 2 + 3 + … + n = n(n + 1) / 2",
            explanation:
              "Special case of an AP with a = 1 and d = 1; frequently used in algebra and CS.",
            variables: [
              { symbol: "n", meaning: "Last natural number", unit: "" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "math-differentiation",
    subject: "Mathematics",
    chapter: "Differentiation (Basics)",
    aliases: ["calculus", "derivative", "differentiation", "chain rule", "product rule", "rate of change"],
    summary:
      "Core derivative rules, standard elementary derivatives, and the product, quotient, and chain rules for single-variable calculus.",
    subtopics: [
      {
        title: "Definition & Standard Derivatives",
        formulas: [
          {
            name: "First Principle (Limit Definition)",
            expression: "f′(x) = lim(h→0) [f(x + h) − f(x)] / h",
            explanation:
              "Defines the derivative as the instantaneous rate of change or slope of the tangent line.",
            variables: [
              { symbol: "f′(x)", meaning: "Derivative of f with respect to x", unit: "" },
              { symbol: "h", meaning: "Infinitesimal change in x", unit: "" }
            ]
          },
          {
            name: "Power Rule",
            expression: "d/dx (xⁿ) = n · xⁿ⁻¹",
            explanation:
              "Differentiates any power of x by multiplying by the exponent and reducing it by 1.",
            variables: [
              { symbol: "n", meaning: "Any real constant exponent", unit: "" },
              { symbol: "x", meaning: "Independent variable", unit: "" }
            ],
            note: "Derivative of any constant c is 0: d/dx (c) = 0."
          },
          {
            name: "Exponential & Logarithmic Derivatives",
            expression: "d/dx (eˣ) = eˣ   |   d/dx (ln x) = 1 / x",
            explanation:
              "Standard derivatives for natural exponential and natural logarithm functions.",
            variables: [
              { symbol: "e", meaning: "Euler's number (≈ 2.71828)", unit: "" },
              { symbol: "x", meaning: "Variable (x > 0 for ln x)", unit: "" }
            ]
          },
          {
            name: "Trigonometric Derivatives",
            expression: "d/dx (sin x) = cos x,   d/dx (cos x) = −sin x,   d/dx (tan x) = sec²x",
            explanation:
              "Fundamental derivatives of primary trigonometric functions (angles in radians).",
            variables: [
              { symbol: "x", meaning: "Angle in radians", unit: "rad" }
            ],
            note: "These formulas hold only when x is measured in radians, not degrees."
          }
        ]
      },
      {
        title: "Combination Rules",
        formulas: [
          {
            name: "Product Rule",
            expression: "d/dx [u · v] = u · (dv/dx) + v · (du/dx)",
            explanation:
              "Finds the derivative of a product of two differentiable functions.",
            variables: [
              { symbol: "u, v", meaning: "Differentiable functions of x", unit: "" }
            ]
          },
          {
            name: "Quotient Rule",
            expression: "d/dx [u / v] = [v · (du/dx) − u · (dv/dx)] / v²",
            explanation:
              "Differentiates a ratio of two functions where the denominator v is non-zero.",
            variables: [
              { symbol: "u", meaning: "Numerator function", unit: "" },
              { symbol: "v", meaning: "Denominator function (v ≠ 0)", unit: "" }
            ],
            note: "Order matters in the numerator: subtract u·v′ from v·u′."
          },
          {
            name: "Chain Rule",
            expression: "dy/dx = (dy/du) · (du/dx)",
            explanation:
              "Differentiates composite functions like f(g(x)) from the outside inward.",
            variables: [
              { symbol: "y", meaning: "Outer function of u", unit: "" },
              { symbol: "u", meaning: "Inner function of x", unit: "" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "math-probability",
    subject: "Mathematics",
    chapter: "Probability (Basics)",
    aliases: ["probability", "chance", "bayes", "conditional", "events", "stats", "statistics"],
    summary:
      "Fundamental probability rules covering simple events, addition and multiplication laws, conditional probability, and Bayes' theorem.",
    subtopics: [
      {
        title: "Core Event Rules",
        formulas: [
          {
            name: "Classical Probability",
            expression: "P(E) = n(E) / n(S)",
            explanation:
              "Ratio of favorable outcomes to all equally likely outcomes in the sample space.",
            variables: [
              { symbol: "P(E)", meaning: "Probability of event E", unit: "0 to 1" },
              { symbol: "n(E)", meaning: "Number of favorable outcomes", unit: "" },
              { symbol: "n(S)", meaning: "Total outcomes in sample space S", unit: "" }
            ],
            note: "Always satisfies 0 ≤ P(E) ≤ 1. P = 0 is impossible; P = 1 is certain."
          },
          {
            name: "Complement Rule",
            expression: "P(E′) = 1 − P(E)",
            explanation:
              "Gives the probability that event E does NOT occur.",
            variables: [
              { symbol: "E′", meaning: "Complement of event E", unit: "" }
            ],
            note: "Often simplifies 'at least one' problems: P(at least 1) = 1 − P(none)."
          },
          {
            name: "Addition Rule",
            expression: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
            explanation:
              "Probability that either event A or event B (or both) occurs.",
            variables: [
              { symbol: "A ∪ B", meaning: "Event A or B", unit: "" },
              { symbol: "A ∩ B", meaning: "Both A and B occur together", unit: "" }
            ],
            note: "If A and B are mutually exclusive, P(A ∩ B) = 0."
          }
        ]
      },
      {
        title: "Conditional & Independent Events",
        formulas: [
          {
            name: "Conditional Probability",
            expression: "P(A | B) = P(A ∩ B) / P(B)",
            explanation:
              "Probability of event A occurring given that event B has already occurred.",
            variables: [
              { symbol: "P(A | B)", meaning: "Probability of A given B", unit: "" },
              { symbol: "P(B)", meaning: "Probability of B (must be > 0)", unit: "" }
            ]
          },
          {
            name: "Independent Events Rule",
            expression: "P(A ∩ B) = P(A) · P(B)",
            explanation:
              "Holds when the occurrence of one event does not affect the probability of the other.",
            variables: [
              { symbol: "P(A), P(B)", meaning: "Individual event probabilities", unit: "" }
            ]
          },
          {
            name: "Bayes' Theorem",
            expression: "P(A | B) = [P(B | A) · P(A)] / P(B)",
            explanation:
              "Updates the probability of a hypothesis A after observing new evidence B.",
            variables: [
              { symbol: "P(A)", meaning: "Prior probability of A", unit: "" },
              { symbol: "P(B | A)", meaning: "Likelihood of evidence B given A", unit: "" },
              { symbol: "P(B)", meaning: "Total probability of evidence B", unit: "" }
            ]
          }
        ]
      }
    ]
  },

  /* ===================== PHYSICS ===================== */
  {
    id: "phy-kinematics",
    subject: "Physics",
    chapter: "Kinematics (Equations of Motion)",
    aliases: ["kinematics", "motion", "velocity", "acceleration", "suvat", "displacement", "free fall"],
    summary:
      "Equations describing straight-line motion of objects moving with constant acceleration, along with average velocity and free fall.",
    subtopics: [
      {
        title: "Equations of Motion (Constant Acceleration)",
        formulas: [
          {
            name: "First Equation of Motion",
            expression: "v = u + at",
            explanation:
              "Relates final velocity to initial velocity, constant acceleration, and elapsed time.",
            variables: [
              { symbol: "v", meaning: "Final velocity", unit: "m/s" },
              { symbol: "u", meaning: "Initial velocity", unit: "m/s" },
              { symbol: "a", meaning: "Constant acceleration", unit: "m/s²" },
              { symbol: "t", meaning: "Time taken", unit: "s" }
            ],
            note: "Best used when displacement (s) is not given or not needed."
          },
          {
            name: "Second Equation of Motion",
            expression: "s = ut + ½at²",
            explanation:
              "Calculates displacement over a time interval under uniform acceleration.",
            variables: [
              { symbol: "s", meaning: "Displacement", unit: "m" },
              { symbol: "u", meaning: "Initial velocity", unit: "m/s" },
              { symbol: "a", meaning: "Constant acceleration", unit: "m/s²" },
              { symbol: "t", meaning: "Time taken", unit: "s" }
            ],
            note: "Choose a positive direction first; deceleration has a negative sign."
          },
          {
            name: "Third Equation of Motion",
            expression: "v² = u² + 2as",
            explanation:
              "Links velocities, acceleration, and displacement directly without requiring time.",
            variables: [
              { symbol: "v", meaning: "Final velocity", unit: "m/s" },
              { symbol: "u", meaning: "Initial velocity", unit: "m/s" },
              { symbol: "a", meaning: "Constant acceleration", unit: "m/s²" },
              { symbol: "s", meaning: "Displacement", unit: "m" }
            ]
          }
        ]
      },
      {
        title: "Average Quantities & Free Fall",
        formulas: [
          {
            name: "Average Velocity (Uniform Acceleration)",
            expression: "v_avg = (u + v) / 2   |   s = ((u + v) / 2) · t",
            explanation:
              "Computes average velocity and displacement when acceleration is constant.",
            variables: [
              { symbol: "v_avg", meaning: "Average velocity", unit: "m/s" },
              { symbol: "s", meaning: "Displacement", unit: "m" },
              { symbol: "t", meaning: "Time interval", unit: "s" }
            ]
          },
          {
            name: "Displacement in n-th Second",
            expression: "sₙ = u + (a / 2)(2n − 1)",
            explanation:
              "Distance covered specifically during the n-th single second of motion.",
            variables: [
              { symbol: "sₙ", meaning: "Displacement in the n-th second", unit: "m" },
              { symbol: "n", meaning: "Specific second number (1, 2, 3, …)", unit: "s" }
            ]
          },
          {
            name: "Free Fall Under Gravity",
            expression: "v = u ± gt,   h = ut ± ½gt²",
            explanation:
              "Special case of constant acceleration with a = g ≈ 9.8 m/s² near Earth's surface.",
            variables: [
              { symbol: "g", meaning: "Acceleration due to gravity (≈ 9.8 m/s²)", unit: "m/s²" },
              { symbol: "h", meaning: "Vertical height / displacement", unit: "m" }
            ],
            note: "Use +g for downward motion and −g for upward motion (air resistance ignored)."
          }
        ]
      }
    ]
  },

  {
    id: "phy-newtons-laws",
    subject: "Physics",
    chapter: "Newton's Laws of Motion",
    aliases: ["newton", "force", "momentum", "friction", "impulse", "inertia", "f=ma", "dynamics"],
    summary:
      "Formulas linking net force, mass, acceleration, linear momentum, impulse, weight, and friction.",
    subtopics: [
      {
        title: "Force & Momentum",
        formulas: [
          {
            name: "Second Law of Motion",
            expression: "F_net = m · a",
            explanation:
              "Net external force on a constant-mass object equals its mass times acceleration.",
            variables: [
              { symbol: "F_net", meaning: "Net unbalanced force", unit: "N" },
              { symbol: "m", meaning: "Mass of the object", unit: "kg" },
              { symbol: "a", meaning: "Acceleration produced", unit: "m/s²" }
            ],
            note: "1 Newton (N) = 1 kg·m/s². Acceleration is always in the direction of F_net."
          },
          {
            name: "Linear Momentum",
            expression: "p = m · v",
            explanation:
              "Quantifies the quantity of motion carried by a moving body.",
            variables: [
              { symbol: "p", meaning: "Linear momentum (vector)", unit: "kg·m/s" },
              { symbol: "m", meaning: "Mass", unit: "kg" },
              { symbol: "v", meaning: "Velocity", unit: "m/s" }
            ]
          },
          {
            name: "Force–Momentum Form & Impulse",
            expression: "F = Δp / Δt   |   J = F · Δt = m(v − u)",
            explanation:
              "General form of Newton's Second Law and impulse equal to change in momentum.",
            variables: [
              { symbol: "J", meaning: "Impulse", unit: "N·s" },
              { symbol: "Δp", meaning: "Change in momentum", unit: "kg·m/s" },
              { symbol: "Δt", meaning: "Time duration of force", unit: "s" }
            ]
          }
        ]
      },
      {
        title: "Conservation, Weight & Friction",
        formulas: [
          {
            name: "Conservation of Momentum",
            expression: "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂",
            explanation:
              "Total momentum of an isolated system stays constant when net external force is zero.",
            variables: [
              { symbol: "m₁, m₂", meaning: "Masses of colliding bodies", unit: "kg" },
              { symbol: "u₁, u₂", meaning: "Velocities before collision", unit: "m/s" },
              { symbol: "v₁, v₂", meaning: "Velocities after collision", unit: "m/s" }
            ],
            note: "Assign opposite signs (+/−) for velocities in opposite directions."
          },
          {
            name: "Weight",
            expression: "W = m · g",
            explanation:
              "Gravitational force exerted on a body by a planet (directed downward).",
            variables: [
              { symbol: "W", meaning: "Weight (force)", unit: "N" },
              { symbol: "m", meaning: "Mass (constant everywhere)", unit: "kg" },
              { symbol: "g", meaning: "Gravitational field strength (≈ 9.8 m/s²)", unit: "m/s²" }
            ]
          },
          {
            name: "Friction Force",
            expression: "f_s(max) = μ_s · N   |   f_k = μ_k · N",
            explanation:
              "Calculates maximum static friction and sliding kinetic friction between surfaces.",
            variables: [
              { symbol: "f_s(max), f_k", meaning: "Maximum static / kinetic friction", unit: "N" },
              { symbol: "μ_s, μ_k", meaning: "Coefficients of friction (μ_s ≥ μ_k)", unit: "unitless" },
              { symbol: "N", meaning: "Normal contact force", unit: "N" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "phy-work-energy-power",
    subject: "Physics",
    chapter: "Work, Energy & Power",
    aliases: ["work", "energy", "power", "kinetic", "potential", "joule", "watt", "efficiency"],
    summary:
      "Key mechanics equations for mechanical work, kinetic and potential energy, conservation laws, power, and efficiency.",
    subtopics: [
      {
        title: "Work & Mechanical Energy",
        formulas: [
          {
            name: "Work Done by a Constant Force",
            expression: "W = F · s · cos θ",
            explanation:
              "Energy transferred when a force displaces an object at angle θ to the force.",
            variables: [
              { symbol: "W", meaning: "Work done", unit: "J (joule)" },
              { symbol: "F", meaning: "Applied force magnitude", unit: "N" },
              { symbol: "s", meaning: "Displacement magnitude", unit: "m" },
              { symbol: "θ", meaning: "Angle between force and displacement", unit: "deg" }
            ],
            note: "If θ = 90° (force perpendicular to motion), work done is zero."
          },
          {
            name: "Kinetic Energy",
            expression: "KE = ½ m v²",
            explanation:
              "Energy possessed by a body due to its translational motion.",
            variables: [
              { symbol: "KE", meaning: "Kinetic energy", unit: "J" },
              { symbol: "m", meaning: "Mass", unit: "kg" },
              { symbol: "v", meaning: "Speed", unit: "m/s" }
            ],
            note: "Doubling speed quadruples kinetic energy because KE depends on v²."
          },
          {
            name: "Gravitational Potential Energy",
            expression: "PE = m · g · h",
            explanation:
              "Stored energy of an object due to its height above a chosen reference level.",
            variables: [
              { symbol: "PE", meaning: "Potential energy", unit: "J" },
              { symbol: "m", meaning: "Mass", unit: "kg" },
              { symbol: "g", meaning: "Gravity (≈ 9.8 m/s²)", unit: "m/s²" },
              { symbol: "h", meaning: "Height above reference", unit: "m" }
            ]
          },
          {
            name: "Work–Energy Theorem",
            expression: "W_net = ΔKE = ½mv² − ½mu²",
            explanation:
              "Net work done on an object equals its total change in kinetic energy.",
            variables: [
              { symbol: "W_net", meaning: "Net work done by all forces", unit: "J" },
              { symbol: "u, v", meaning: "Initial and final speeds", unit: "m/s" }
            ]
          }
        ]
      },
      {
        title: "Power & Efficiency",
        formulas: [
          {
            name: "Power",
            expression: "P = W / t = F · v",
            explanation:
              "Rate at which work is done or energy is transferred per unit time.",
            variables: [
              { symbol: "P", meaning: "Power", unit: "W (watt = J/s)" },
              { symbol: "W", meaning: "Work or energy transferred", unit: "J" },
              { symbol: "t", meaning: "Time interval", unit: "s" },
              { symbol: "v", meaning: "Velocity in direction of force", unit: "m/s" }
            ],
            note: "1 kilowatt (kW) = 1000 W • 1 horsepower (hp) ≈ 746 W."
          },
          {
            name: "Mechanical Efficiency",
            expression: "η = (Useful Output / Total Input) × 100%",
            explanation:
              "Measures how effectively a machine converts input energy or power into useful output.",
            variables: [
              { symbol: "η", meaning: "Efficiency percentage", unit: "%" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "phy-gravitation",
    subject: "Physics",
    chapter: "Gravitation",
    aliases: ["gravity", "gravitation", "kepler", "orbit", "escape velocity", "universal law", "planet"],
    summary:
      "Newton's law of universal gravitation, surface gravity, orbital and escape speeds, and Kepler's third law.",
    subtopics: [
      {
        title: "Universal Gravitation & Field Strength",
        formulas: [
          {
            name: "Universal Law of Gravitation",
            expression: "F = G · (m₁ · m₂) / r²",
            explanation:
              "Every pair of masses attracts each other with a force proportional to their product and inversely proportional to distance squared.",
            variables: [
              { symbol: "F", meaning: "Gravitational force", unit: "N" },
              { symbol: "G", meaning: "Universal gravitational constant (6.674 × 10⁻¹¹)", unit: "N·m²/kg²" },
              { symbol: "m₁, m₂", meaning: "Masses of the two objects", unit: "kg" },
              { symbol: "r", meaning: "Center-to-center separation", unit: "m" }
            ],
            note: "Always measure r between the centers of the two objects, not surface-to-surface."
          },
          {
            name: "Acceleration Due to Gravity",
            expression: "g = G · M / R²",
            explanation:
              "Calculates surface gravitational acceleration of a planet of mass M and radius R.",
            variables: [
              { symbol: "g", meaning: "Acceleration due to gravity", unit: "m/s²" },
              { symbol: "M", meaning: "Mass of planet", unit: "kg" },
              { symbol: "R", meaning: "Radius of planet", unit: "m" }
            ],
            note: "On Earth, g ≈ 9.8 m/s² (independent of the falling object's mass)."
          },
          {
            name: "Gravitational Potential Energy",
            expression: "U = −G · (M · m) / r",
            explanation:
              "Potential energy of a two-body system with zero reference taken at infinite separation.",
            variables: [
              { symbol: "U", meaning: "Gravitational potential energy", unit: "J" },
              { symbol: "r", meaning: "Center-to-center distance", unit: "m" }
            ],
            note: "Negative sign indicates an attractive, bound system."
          }
        ]
      },
      {
        title: "Orbits & Escape Velocity",
        formulas: [
          {
            name: "Orbital Velocity",
            expression: "v_o = √(G · M / r)",
            explanation:
              "Speed required for a satellite to maintain a circular orbit at radius r from a planet's center.",
            variables: [
              { symbol: "v_o", meaning: "Orbital speed", unit: "m/s" },
              { symbol: "r", meaning: "Orbital radius (R + altitude h)", unit: "m" }
            ]
          },
          {
            name: "Escape Velocity",
            expression: "v_e = √(2GM / R) = √(2gR)",
            explanation:
              "Minimum launch speed needed to escape a planet's gravitational pull without further propulsion.",
            variables: [
              { symbol: "v_e", meaning: "Escape speed", unit: "m/s" },
              { symbol: "R", meaning: "Planet radius", unit: "m" }
            ],
            note: "For Earth, v_e ≈ 11.2 km/s. Notice v_e = √2 · v_o near the surface."
          },
          {
            name: "Kepler's Third Law",
            expression: "T² ∝ r³   (T² = 4π²r³ / GM)",
            explanation:
              "Square of an orbit's time period is proportional to the cube of its semi-major axis (mean radius).",
            variables: [
              { symbol: "T", meaning: "Orbital period", unit: "s" },
              { symbol: "r", meaning: "Mean orbital radius", unit: "m" }
            ]
          }
        ]
      }
    ]
  },

  {
    id: "phy-electricity",
    subject: "Physics",
    chapter: "Electricity (Ohm's Law & Circuits)",
    aliases: ["electricity", "ohm", "circuits", "current", "voltage", "resistance", "resistors", "power"],
    summary:
      "Core circuit equations covering current, voltage, Ohm's law, resistivity, series/parallel resistors, electrical power, and heating.",
    subtopics: [
      {
        title: "Current, Voltage & Resistance",
        formulas: [
          {
            name: "Electric Current",
            expression: "I = Q / t",
            explanation:
              "Rate of flow of electric charge passing a cross-section of a conductor.",
            variables: [
              { symbol: "I", meaning: "Electric current", unit: "A (ampere)" },
              { symbol: "Q", meaning: "Charge transferred", unit: "C (coulomb)" },
              { symbol: "t", meaning: "Time taken", unit: "s" }
            ],
            note: "Total charge Q = n · e, where e = 1.6 × 10⁻¹⁹ C."
          },
          {
            name: "Potential Difference (Voltage)",
            expression: "V = W / Q",
            explanation:
              "Work done per unit positive charge moved between two points in a circuit.",
            variables: [
              { symbol: "V", meaning: "Potential difference", unit: "V (volt)" },
              { symbol: "W", meaning: "Work / electrical energy", unit: "J" },
              { symbol: "Q", meaning: "Electric charge", unit: "C" }
            ]
          },
          {
            name: "Ohm's Law",
            expression: "V = I · R",
            explanation:
              "At constant temperature, voltage across an ohmic conductor is directly proportional to current.",
            variables: [
              { symbol: "V", meaning: "Voltage across component", unit: "V" },
              { symbol: "I", meaning: "Current through component", unit: "A" },
              { symbol: "R", meaning: "Electrical resistance", unit: "Ω (ohm)" }
            ]
          },
          {
            name: "Resistivity Formula",
            expression: "R = ρ · (L / A)",
            explanation:
              "Relates a uniform wire's resistance to its material resistivity, length, and cross-sectional area.",
            variables: [
              { symbol: "ρ", meaning: "Material resistivity", unit: "Ω·m" },
              { symbol: "L", meaning: "Length of wire", unit: "m" },
              { symbol: "A", meaning: "Cross-sectional area", unit: "m²" }
            ]
          }
        ]
      },
      {
        title: "Resistor Combinations & Power",
        formulas: [
          {
            name: "Resistors in Series",
            expression: "R_eq = R₁ + R₂ + R₃ + …",
            explanation:
              "Equivalent resistance adds directly; the same current flows through every resistor.",
            variables: [
              { symbol: "R_eq", meaning: "Total equivalent resistance", unit: "Ω" }
            ]
          },
          {
            name: "Resistors in Parallel",
            expression: "1 / R_eq = 1/R₁ + 1/R₂ + 1/R₃ + …",
            explanation:
              "Same voltage across each branch; R_eq is always smaller than the smallest individual resistor.",
            variables: [
              { symbol: "R_eq", meaning: "Total equivalent resistance", unit: "Ω" }
            ],
            note: "Shortcut for two resistors: R_eq = (R₁ · R₂) / (R₁ + R₂)."
          },
          {
            name: "Electrical Power & Joule Heating",
            expression: "P = V·I = I²R = V² / R   |   H = I²Rt",
            explanation:
              "Rate of electrical energy consumption and total heat dissipated in a resistor.",
            variables: [
              { symbol: "P", meaning: "Electrical power", unit: "W" },
              { symbol: "H", meaning: "Heat energy produced", unit: "J" },
              { symbol: "t", meaning: "Time duration", unit: "s" }
            ],
            note: "Commercial unit: 1 kWh (unit) = 3.6 × 10⁶ J."
          }
        ]
      }
    ]
  },

  {
    id: "phy-optics",
    subject: "Physics",
    chapter: "Optics (Mirror & Lens Formula)",
    aliases: ["optics", "mirror", "lens", "refraction", "snell", "focal", "magnification", "light"],
    summary:
      "Geometric optics formulas for spherical mirrors, thin lenses, magnification, refraction (Snell's law), and lens power.",
    subtopics: [
      {
        title: "Spherical Mirrors & Thin Lenses",
        formulas: [
          {
            name: "Focal Length–Radius Relation",
            expression: "f = R / 2",
            explanation:
              "Links the focal length of a spherical mirror to its radius of curvature.",
            variables: [
              { symbol: "f", meaning: "Focal length", unit: "m or cm" },
              { symbol: "R", meaning: "Radius of curvature", unit: "m or cm" }
            ]
          },
          {
            name: "Mirror Formula",
            expression: "1 / f = 1 / v + 1 / u",
            explanation:
              "Relates object distance, image distance, and focal length for concave and convex mirrors.",
            variables: [
              { symbol: "f", meaning: "Focal length", unit: "m or cm" },
              { symbol: "v", meaning: "Image distance from pole", unit: "m or cm" },
              { symbol: "u", meaning: "Object distance from pole", unit: "m or cm" }
            ],
            note: "Cartesian sign convention: u is negative; concave f < 0, convex f > 0."
          },
          {
            name: "Thin Lens Formula",
            expression: "1 / f = 1 / v − 1 / u",
            explanation:
              "Relates object distance, image distance, and focal length for thin converging and diverging lenses.",
            variables: [
              { symbol: "f", meaning: "Focal length of lens", unit: "m or cm" },
              { symbol: "v", meaning: "Image distance from optical center", unit: "m or cm" },
              { symbol: "u", meaning: "Object distance from optical center", unit: "m or cm" }
            ],
            note: "Convex (converging) lens: f > 0 • Concave (diverging) lens: f < 0."
          },
          {
            name: "Magnification (Mirror & Lens)",
            expression: "m = hᵢ / hₒ   |   Mirror: m = −v/u   |   Lens: m = +v/u",
            explanation:
              "Gives image size relative to object size and reveals whether the image is upright or inverted.",
            variables: [
              { symbol: "m", meaning: "Linear magnification", unit: "unitless" },
              { symbol: "hᵢ, hₒ", meaning: "Image height and object height", unit: "m or cm" }
            ],
            note: "Negative m means inverted (real) image; positive m means erect (virtual) image."
          }
        ]
      },
      {
        title: "Refraction & Lens Power",
        formulas: [
          {
            name: "Refractive Index & Snell's Law",
            expression: "n = c / v   |   n₁ sin θ₁ = n₂ sin θ₂",
            explanation:
              "Describes how light slows down and bends when passing between two optical media.",
            variables: [
              { symbol: "n, n₁, n₂", meaning: "Refractive indices of media", unit: "unitless" },
              { symbol: "c", meaning: "Speed of light in vacuum (≈ 3 × 10⁸)", unit: "m/s" },
              { symbol: "v", meaning: "Speed of light in medium", unit: "m/s" },
              { symbol: "θ₁, θ₂", meaning: "Angles of incidence and refraction (from normal)", unit: "deg" }
            ]
          },
          {
            name: "Power of a Lens",
            expression: "P = 1 / f (in meters)",
            explanation:
              "Measures how strongly a lens converges or diverges light rays.",
            variables: [
              { symbol: "P", meaning: "Optical power", unit: "D (diopter = m⁻¹)" },
              { symbol: "f", meaning: "Focal length converted to meters", unit: "m" }
            ],
            note: "Convert f from cm to m before calculating: P = 100 / f(cm)."
          }
        ]
      }
    ]
  }
];
