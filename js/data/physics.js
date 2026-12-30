/**
 * 100 unique higher-education questions for Physics.
 * Style: Bilingual English-Nepali mix with natural English physics terms.
 */
export const questions = [
  {
    id: "phy-001",
    question: "Conservative force field ma (jasta ki uniform gravity ya electrostatic field) closed loop ma work done kati hunchha?",
    options: [
      "Zero (0), because work done between two points is path-independent",
      "Always positive and equal to 2 * m * g * h",
      "Equal to kinetic energy multiplied by speed squared",
      "Infinite for any closed trajectory"
    ],
    answerIndex: 0,
    explanation: "For a conservative force, the line integral around any closed path is zero and work is independent of the path taken."
  },
  {
    id: "phy-002",
    question: "Projectile motion ma air resistance ignore garda, horizontal velocity component vx ko time evolution kasto hunchha?",
    options: [
      "Remains constant throughout the flight because horizontal acceleration ax is zero",
      "Increases linearly with g * t",
      "Decreases to zero at the highest point of the trajectory",
      "Reverses sign at every instant"
    ],
    answerIndex: 0,
    explanation: "With no horizontal force acting in ideal projectile motion, ax = 0 and vx stays constant while vy changes under -g."
  },
  {
    id: "phy-003",
    question: "Solid cylinder (mass m, radius R) vs solid sphere (same mass m, radius R) ko moment of inertia about their central symmetry axis ma kun ko larger hunchha?",
    options: [
      "Solid cylinder (I = 1/2 mR^2 > 2/5 mR^2 for a solid sphere), so the sphere accelerates faster down an incline without slipping",
      "Solid sphere (I = 2/5 mR^2 > 1/2 mR^2)",
      "Both have identical moment of inertia (1/2 mR^2)",
      "Both have zero moment of inertia"
    ],
    answerIndex: 0,
    explanation: "A solid cylinder distributes more mass farther from the symmetry axis than a solid sphere of equal mass and radius, giving higher rotational inertia."
  },
  {
    id: "phy-004",
    question: "Isolated system ma external torque net zero bhaye ('net tau_ext = 0'), kun physical quantity conserve hunchha?",
    options: [
      "Angular momentum (L = I * omega)",
      "Linear acceleration (a)",
      "Static friction coefficient",
      "Electric charge density"
    ],
    answerIndex: 0,
    explanation: "By rotational dynamics, dL/dt = net tau_ext; when net external torque is zero, total angular momentum is conserved."
  },
  {
    id: "phy-005",
    question: "Simple harmonic oscillator (mass-spring system with angular frequency omega) ko total mechanical energy amplitude A sanga kasari scale garchha?",
    options: [
      "Proportional to A^2 (E_total = 1/2 k A^2 = 1/2 m omega^2 A^2)",
      "Proportional to A directly",
      "Inversely proportional to A^2",
      "Independent of amplitude A"
    ],
    answerIndex: 0,
    explanation: "Maximum potential energy occurs at x = ±A and equals 1/2 k A^2, which equals total mechanical energy in an undamped oscillator."
  },
  {
    id: "phy-006",
    question: "Simple pendulum ko small-angle oscillation period T = 2 * pi * sqrt(L / g) ma bob ko mass m double garda period ma k effect parchha?",
    options: [
      "No change—period is independent of bob mass m for small angles",
      "Period increases by a factor of sqrt(2)",
      "Period decreases by a factor of 2",
      "Period becomes zero"
    ],
    answerIndex: 0,
    explanation: "In a simple pendulum under gravity, gravitational acceleration g cancels out mass m in the small-angle equation of motion."
  },
  {
    id: "phy-007",
    question: "Escape velocity from a spherical planet of mass M and radius R (neglecting air drag) ko expression k ho?",
    options: [
      "v_esc = sqrt(2GM / R) = sqrt(2 g R)",
      "v_esc = sqrt(GM / R)",
      "v_esc = 2GM / R^2",
      "v_esc = g * R"
    ],
    answerIndex: 0,
    explanation: "Setting kinetic energy 1/2 m v^2 equal in magnitude to gravitational potential energy GMm/R yields v_esc = sqrt(2GM/R)."
  },
  {
    id: "phy-008",
    question: "Kepler's second law ('equal areas in equal times' for a planet orbiting the Sun) physics ma kun law ko direct consequence ho?",
    options: [
      "Conservation of angular momentum under a central gravitational force",
      "Conservation of electric charge",
      "Zeroth law of thermodynamics",
      "Snell's law of refraction"
    ],
    answerIndex: 0,
    explanation: "Because gravitational force on an orbiting body is central (pointing along r), torque r x F is zero and angular momentum is conserved."
  },
  {
    id: "phy-009",
    question: "First law of thermodynamics ('dU = delta Q - delta W' under IUPAC/standard physics sign convention where W is work done by the system) le k statement dinchha?",
    options: [
      "Internal energy change equals heat added to the system minus work done by the system (conservation of energy)",
      "Heat always flows spontaneously from cold to hot without work",
      "Entropy of an isolated system always decreases",
      "Work done in any cycle is always positive"
    ],
    answerIndex: 0,
    explanation: "The first law is energy conservation applied to thermodynamic heat transfer and work."
  },
  {
    id: "phy-010",
    question: "Carnot heat engine operating between hot reservoir T_H and cold reservoir T_C (in Kelvin) ko maximum theoretical thermal efficiency k ho?",
    options: [
      "eta_max = 1 - (T_C / T_H)",
      "eta_max = (T_C / T_H) - 1",
      "eta_max = 1 + (T_H / T_C)",
      "eta_max = T_H * T_C"
    ],
    answerIndex: 0,
    explanation: "No engine operating between two thermal reservoirs can exceed Carnot efficiency 1 - T_C/T_H (with temperatures in Kelvin)."
  },
  {
    id: "phy-011",
    question: "Adiabatic reversible expansion of an ideal gas ('delta Q = 0') ma temperature kasari change hunchha?",
    options: [
      "Temperature decreases as the gas expands and does work against external pressure",
      "Temperature remains strictly constant (like an isotherm)",
      "Temperature always increases by 100 K per liter",
      "Pressure stays constant while volume triples"
    ],
    answerIndex: 0,
    explanation: "Without heat input, doing expansion work lowers internal energy and therefore lowers temperature for an ideal gas."
  },
  {
    id: "phy-012",
    question: "Isothermal expansion of an ideal gas at constant temperature T ma internal energy change 'Delta U' kati hunchha?",
    options: [
      "Zero (Delta U = 0), because ideal gas internal energy depends only on temperature",
      "Equal to n * R * T^2",
      "Equal to C_p * Delta T (non-zero)",
      "Always negative"
    ],
    answerIndex: 0,
    explanation: "An ideal gas has no intermolecular potential energy terms, so internal energy is a function of temperature alone."
  },
  {
    id: "phy-013",
    question: "Ideal gas law ('PV = nRT') ma root-mean-square speed 'v_rms' of gas molecules molar mass M ra temperature T sanga kasari relate hunchha?",
    options: [
      "v_rms = sqrt(3RT / M)",
      "v_rms = 3RT / M",
      "v_rms = sqrt(M / 3RT)",
      "v_rms = R * T * M"
    ],
    answerIndex: 0,
    explanation: "From kinetic theory, average translational kinetic energy is 3/2 k_B T per molecule, giving v_rms = sqrt(3RT / M)."
  },
  {
    id: "phy-014",
    question: "Second law of thermodynamics ko Clausius statement le k bhanchha?",
    options: [
      "No process is possible whose sole result is the transfer of heat from a colder body to a hotter body without external work/input",
      "Energy cannot be created or destroyed",
      "Absolute zero is reached at 0°C",
      "Pressure equals force times area"
    ],
    answerIndex: 0,
    explanation: "Spontaneous heat transfer runs from higher to lower temperature; moving heat uphill requires work input (as in refrigerators/heat pumps)."
  },
  {
    id: "phy-015",
    question: "Electrostatics ma Coulomb's law force between two point charges distance r apart ma r double garda force kati hunchha?",
    options: [
      "One-fourth (1/4) of the original magnitude, because F is proportional to 1 / r^2",
      "Double (2x) the original magnitude",
      "Half (1/2) the original magnitude",
      "Four times (4x) the original magnitude"
    ],
    answerIndex: 0,
    explanation: "Coulomb's inverse-square law scales force as 1/r^2, so doubling r reduces force to 1/4."
  },
  {
    id: "phy-016",
    question: "Gauss's law in electrostatics ('closed surface integral of E · dA = Q_enclosed / epsilon_0') le k relate garchha?",
    options: [
      "Total electric flux through a closed surface equals enclosed charge divided by permittivity epsilon_0",
      "Magnetic monopole flux through any closed surface equals mu_0 * I",
      "Electric field is always zero inside every dielectric",
      "Voltage equals current times resistance"
    ],
    answerIndex: 0,
    explanation: "Gauss's law links electric flux through a closed Gaussian surface to the net charge enclosed within it."
  },
  {
    id: "phy-017",
    question: "Parallel-plate capacitor ko capacitance 'C = epsilon * A / d' ma plate spacing d half garda (same area and dielectric) capacitance kati hunchha?",
    options: [
      "Doubles (2C), because capacitance is inversely proportional to plate separation d",
      "Halves (C/2)",
      "Becomes zero",
      "Quadruples (4C)"
    ],
    answerIndex: 0,
    explanation: "Bringing plates closer increases electric field/charge storage for a given potential difference, doubling C when d is halved."
  },
  {
    id: "phy-018",
    question: "Capacitors in series vs in parallel ma equivalent capacitance ko formula kasto hunchha?",
    options: [
      "Series: 1/C_eq = sum(1/C_i); Parallel: C_eq = sum(C_i)",
      "Series: C_eq = sum(C_i); Parallel: 1/C_eq = sum(1/C_i)",
      "Both use C_eq = sum(C_i)",
      "Both use product over sum for any number of capacitors"
    ],
    answerIndex: 0,
    explanation: "Capacitor combination rules are dual to resistors: parallel capacitances add directly, while series reciprocals add."
  },
  {
    id: "phy-019",
    question: "Magnetic force on a moving charge q with velocity v in magnetic field B ('F = q (v x B)') ma F ko direction v ra B sanga kasto hunchha?",
    options: [
      "Perpendicular to both v and B (so magnetic force alone does zero work on a moving point charge)",
      "Parallel to B always",
      "Opposite to v always",
      "Along the line joining two charges"
    ],
    answerIndex: 0,
    explanation: "Because v x B is perpendicular to v, magnetic Lorentz force is always perpendicular to instantaneous displacement and does no work."
  },
  {
    id: "phy-020",
    question: "Faraday's law of electromagnetic induction ra Lenz's law ko minus sign ('emf = - dPhi_B / dt') le k indicate garchha?",
    options: [
      "Induced emf/current opposes the change in magnetic flux that produces it (conservation of energy)",
      "Magnetic field is always zero inside a solenoid",
      "Current flows only in DC circuits",
      "Resistance becomes negative in every wire"
    ],
    answerIndex: 0,
    explanation: "Lenz's law captures the opposition to flux change, ensuring induced currents don't create free energy."
  },
  {
    id: "phy-021",
    question: "Ideal transformer ma primary turns N_p ra secondary turns N_s bhaye, voltage ratio V_s / V_p kati hunchha?",
    options: [
      "N_s / N_p (while ideal current ratio I_s / I_p = N_p / N_s)",
      "(N_s / N_p)^2",
      "sqrt(N_s / N_p)",
      "Always 1 regardless of turns"
    ],
    answerIndex: 0,
    explanation: "With equal flux per turn in an ideal transformer, voltage scales directly with turns ratio N_s/N_p."
  },
  {
    id: "phy-022",
    question: "AC circuit ma inductor ko inductive reactance 'X_L' frequency f sanga kasari badhchha?",
    options: [
      "X_L = 2 * pi * f * L (increases linearly with frequency f)",
      "X_L = 1 / (2 * pi * f * L) (decreases with f)",
      "Independent of frequency f",
      "Proportional to f^2"
    ],
    answerIndex: 0,
    explanation: "Faster alternating currents cause faster dI/dt changes, increasing inductive opposition X_L = omega L."
  },
  {
    id: "phy-023",
    question: "AC circuit ma capacitor ko capacitive reactance 'X_C' frequency f badhda k hunchha?",
    options: [
      "X_C = 1 / (2 * pi * f * C) (decreases as frequency f increases)",
      "Increases linearly with f",
      "Stays constant at all frequencies",
      "Becomes infinite at high frequency"
    ],
    answerIndex: 0,
    explanation: "At higher frequencies, plates charge and discharge more rapidly for a given voltage, lowering capacitive reactance 1/(omega C)."
  },
  {
    id: "phy-024",
    question: "Electromagnetic waves in vacuum ma speed of light 'c' ko permittivity epsilon_0 ra permeability mu_0 sanga relation k ho?",
    options: [
      "c = 1 / sqrt(mu_0 * epsilon_0)",
      "c = sqrt(mu_0 * epsilon_0)",
      "c = mu_0 / epsilon_0",
      "c = epsilon_0 / mu_0"
    ],
    answerIndex: 0,
    explanation: "Maxwell's equations yield electromagnetic wave speed in vacuum c = 1 / sqrt(mu_0 * epsilon_0) ≈ 3.00 × 10^8 m/s."
  },
  {
    id: "phy-025",
    question: "Snell's law of refraction ('n_1 * sin(theta_1) = n_2 * sin(theta_2)') ma light denser medium (higher n) bata rarer medium (lower n) ma jada k hunchha?",
    options: [
      "Bends away from the normal (theta_2 > theta_1), and can undergo total internal reflection above the critical angle",
      "Bends toward the normal always",
      "Stops moving completely at the boundary",
      "Never changes angle for any incidence angle"
    ],
    answerIndex: 0,
    explanation: "Entering a lower-refractive-index medium increases phase speed and bends the ray away from the normal."
  },
  {
    id: "phy-026",
    question: "Total internal reflection (TIR) occur huna kun duita conditions necessary chhan?",
    options: [
      "Light travels from optically denser medium to optically rarer medium (n_1 > n_2) AND angle of incidence exceeds critical angle theta_c",
      "Light travels from rarer to denser medium at 0° incidence",
      "Refractive index of both media is 1.000",
      "Wavelength is longer than 10 meters in vacuum"
    ],
    answerIndex: 0,
    explanation: "TIR requires n_1 > n_2 with sin(theta_c) = n_2 / n_1 and incidence angle greater than theta_c."
  },
  {
    id: "phy-027",
    question: "Wave speed v, frequency f, ra wavelength lambda bich ko fundamental wave relation k ho?",
    options: [
      "v = f * lambda",
      "v = f / lambda",
      "v = lambda - f",
      "v = 1 / (f * lambda)"
    ],
    answerIndex: 0,
    explanation: "In one wave period T = 1/f, the wave advances one wavelength lambda, so v = lambda / T = f * lambda."
  },
  {
    id: "phy-028",
    question: "Standing wave on a string fixed at both ends ma fundamental (first harmonic) wavelength 'lambda_1' string length L sanga kati hunchha?",
    options: [
      "lambda_1 = 2L (with nodes at both fixed ends and one antinode at the center)",
      "lambda_1 = L",
      "lambda_1 = L / 2",
      "lambda_1 = 4L"
    ],
    answerIndex: 0,
    explanation: "Half a wavelength fits along length L for the fundamental mode (L = lambda_1 / 2 => lambda_1 = 2L)."
  },
  {
    id: "phy-029",
    question: "Doppler effect in sound ma source observer tira speed sanga najeek aaudaa observer le sunne frequency ma k shift dekhinchha?",
    options: [
      "Apparent frequency increases (higher pitch as wavefronts are compressed ahead of the moving source)",
      "Apparent frequency drops to zero",
      "Frequency always doubles regardless of speed",
      "Sound stops traveling in air"
    ],
    answerIndex: 0,
    explanation: "Relative approach shortens observed wavelength/period between wavefronts, raising detected frequency."
  },
  {
    id: "phy-030",
    question: "Constructive interference between two coherent in-phase waves occurs when path difference 'Delta x' equals k?",
    options: [
      "Integer multiples of wavelength: Delta x = m * lambda (where m = 0, ±1, ±2, ...)",
      "Half-integer multiples: Delta x = (m + 1/2) * lambda",
      "Always pi / 4 regardless of wavelength",
      "Zero only when waves are out of phase by 180°"
    ],
    answerIndex: 0,
    explanation: "In-phase waves reinforce constructively when path difference is an integer number of wavelengths."
  },
  {
    id: "phy-031",
    question: "Photoelectric effect ma incident light ko frequency threshold frequency 'f_0' bhanda kam bhaye, intensity jati badhaye pani k hunchha?",
    options: [
      "No photoelectrons are emitted (for single-photon emission), because each photon's energy h*f is less than the work function phi",
      "Photoelectrons shoot out at speed of light",
      "Work function automatically drops to zero",
      "Metal turns into a superconductor"
    ],
    answerIndex: 0,
    explanation: "In the single-photon photoelectric picture, K_max = h*f - phi requires h*f > phi (f > f_0)."
  },
  {
    id: "phy-032",
    question: "de Broglie wavelength 'lambda' of a particle with momentum p ('p = m*v') ko formula k ho?",
    options: [
      "lambda = h / p",
      "lambda = h * p",
      "lambda = p / h",
      "lambda = h / (p^2)"
    ],
    answerIndex: 0,
    explanation: "Louis de Broglie proposed wave-particle wavelength lambda = h / p, where h is Planck's constant."
  },
  {
    id: "phy-033",
    question: "Heisenberg uncertainty principle ('Delta x * Delta p >= hbar / 2') ko fundamental meaning k ho?",
    options: [
      "It sets a fundamental limit on how simultaneously precise position and momentum of a quantum state can be—not merely sloppy rulers",
      "Position can be measured with infinite precision while momentum stays infinite",
      "It applies only to cars and trains",
      "It means energy is never conserved"
    ],
    answerIndex: 0,
    explanation: "Uncertainty reflects wave-packet Fourier/quantum properties of state preparation and measurement, not just classical instrument error."
  },
  {
    id: "phy-034",
    question: "Special relativity ma time dilation formula 'Delta t = gamma * Delta t_0' ma Lorentz factor 'gamma' k ho?",
    options: [
      "gamma = 1 / sqrt(1 - v^2 / c^2)",
      "gamma = sqrt(1 - v^2 / c^2)",
      "gamma = 1 - v^2 / c^2",
      "gamma = v / c"
    ],
    answerIndex: 0,
    explanation: "For speed v < c, gamma = 1 / sqrt(1 - v^2/c^2) >= 1, stretching proper time interval Delta t_0 into dilated interval Delta t."
  },
  {
    id: "phy-035",
    question: "Mass–energy equivalence equation 'E = m * c^2' ma 'm' ko energy equivalent kati huge hunchha because c^2 is large?",
    options: [
      "Even a small mass defect/conversion yields a large energy release (as in nuclear fission/fusion), with c ≈ 3×10^8 m/s so c^2 ≈ 9×10^16 m^2/s^2",
      "c^2 equals roughly 9.8 m^2/s^2",
      "Mass and energy are unrelated in relativity",
      "E equals m times speed of sound in air"
    ],
    answerIndex: 0,
    explanation: "Because c^2 is large (~9×10^16 J/kg), nuclear binding-energy changes release large energy per unit mass."
  },
  {
    id: "phy-036",
    question: "Radioactive decay law 'N(t) = N_0 * e^(-lambda * t)' ma half-life 'T_(1/2)' decay constant 'lambda' sanga kasari relate hunchha?",
    options: [
      "T_(1/2) = ln(2) / lambda ≈ 0.693 / lambda",
      "T_(1/2) = lambda / ln(2)",
      "T_(1/2) = lambda^2",
      "T_(1/2) = 1 / lambda^3"
    ],
    answerIndex: 0,
    explanation: "Setting N(T_1/2) = N_0 / 2 gives e^(-lambda T_1/2) = 1/2, so T_1/2 = ln(2) / lambda."
  },
  {
    id: "phy-037",
    question: "Nuclear fission vs nuclear fusion ko core difference k ho?",
    options: [
      "Fission splits a heavy nucleus (like uranium-235) into lighter nuclei; fusion joins light nuclei (like hydrogen isotopes) into a heavier nucleus",
      "Both only split iron-56 nuclei",
      "Fusion breaks heavy nuclei using cold water; fission joins photons",
      "Neither involves nuclear binding energy"
    ],
    answerIndex: 0,
    explanation: "Fission divides heavy nuclei, while fusion combines light nuclei (powering stars like the Sun)."
  },
  {
    id: "phy-038",
    question: "Semiconductor physics ma intrinsic semiconductor ma temperature badhda electrical conductivity kin badhchha (unlike typical metals)?",
    options: [
      "Thermal excitation promotes more electrons across the band gap into the conduction band and creates more holes, boosting carrier density strongly",
      "Resistance becomes zero at room temperature in all silicon",
      "Electrons stop moving completely above 0°C",
      "Band gap shrinks to negative infinity"
    ],
    answerIndex: 0,
    explanation: "Exponentially growing thermally generated electron–hole pairs dominate over increased scattering in intrinsic semiconductors."
  },
  {
    id: "phy-039",
    question: "p-n junction diode forward bias ma (p-side positive relative to n-side) depletion region width ma k hunchha?",
    options: [
      "Narrows (decreases), allowing majority carriers to cross the junction and conduct current more readily",
      "Widens to infinity and blocks all current",
      "Remains unchanged at all voltages",
      "Turns into a permanent magnet"
    ],
    answerIndex: 0,
    explanation: "Forward bias opposes the built-in barrier potential, shrinking the depletion zone and increasing forward current."
  },
  {
    id: "phy-040",
    question: "Fluid dynamics ma Bernoulli's equation ('P + 1/2 rho v^2 + rho g h = constant' along an ideal streamline) ma horizontal pipe ma fluid speed v badhda static pressure P ma k hunchha?",
    options: [
      "Static pressure P decreases as flow speed v increases (for steady, incompressible, inviscid flow at constant height h)",
      "Static pressure P increases with v^2",
      "Density rho drops to zero",
      "Gravity g changes sign"
    ],
    answerIndex: 0,
    explanation: "Along a horizontal streamline, higher kinetic energy density 1/2 rho v^2 corresponds to lower static pressure P."
  },
  {
    id: "phy-041",
    question: "Viscosity in Newtonian fluids le k property represent garchha?",
    options: [
      "Internal fluid friction / resistance to shear deformation or flow between adjacent fluid layers",
      "Surface tension of a solid steel block",
      "Magnetic permeability of vacuum",
      "Speed of light in glass"
    ],
    answerIndex: 0,
    explanation: "Dynamic viscosity relates shear stress to velocity gradient (tau = mu * du/dy) in Newtonian fluids."
  },
  {
    id: "phy-042",
    question: "Surface tension ma liquid droplet spherical shape kin linchha (in absence of strong external forces like gravity)?",
    options: [
      "A sphere minimizes surface area for a given volume, minimizing surface potential energy",
      "A sphere maximizes surface area to infinity",
      "Surface tension pushes molecules outward into sharp spikes",
      "Liquids have zero intermolecular attraction"
    ],
    answerIndex: 0,
    explanation: "Surface tension favors configurations with lower surface area, and a sphere has the smallest surface-to-volume ratio."
  },
  {
    id: "phy-043",
    question: "Young's modulus 'Y = stress / strain' (in linear elastic region) ko physical meaning k ho?",
    options: [
      "Measure of a material's tensile/compressive stiffness—ratio of axial stress (F/A) to axial strain (Delta L / L)",
      "Ratio of mass to volume",
      "Electrical resistance per meter",
      "Thermal conductivity of water"
    ],
    answerIndex: 0,
    explanation: "Higher Young's modulus means a stiffer material that experiences smaller elastic strain for a given stress."
  },
  {
    id: "phy-044",
    question: "Hooke's law for an ideal spring ('F_s = -k * x') ma negative sign le k darshauchha?",
    options: [
      "Restoring force points opposite to displacement x from equilibrium",
      "Spring constant k is always negative",
      "Force is always perpendicular to x",
      "Energy is never stored in the spring"
    ],
    answerIndex: 0,
    explanation: "Pulling or compressing a spring creates a restoring force directed back toward its equilibrium position."
  },
  {
    id: "phy-045",
    question: "Impulse-momentum theorem ('J = integral F dt = Delta p') ko practical significance k ho (e.g., airbags or crumple zones)?",
    options: [
      "For a given change in momentum Delta p, increasing collision time Delta t reduces average impact force F_avg",
      "Increasing collision time makes impact force infinite",
      "Impulse equals kinetic energy times time",
      "Momentum is zero for every moving object"
    ],
    answerIndex: 0,
    explanation: "Because F_avg * Delta t = Delta p, extending stopping time lowers peak/average deceleration forces."
  },
  {
    id: "phy-046",
    question: "Elastic collision vs inelastic collision between two objects ma momentum ra kinetic energy ko status k hunchha?",
    options: [
      "Momentum is conserved in both (in an isolated system); total kinetic energy is conserved in elastic collisions, while part converts to other forms (heat/sound/deformation) in inelastic collisions",
      "Kinetic energy is conserved in inelastic collisions, while momentum is lost",
      "Neither momentum nor kinetic energy is conserved in elastic collisions",
      "Both conserve kinetic energy identically"
    ],
    answerIndex: 0,
    explanation: "Internal collision forces preserve total momentum of an isolated system, whereas kinetic energy conservation defines elastic collisions."
  },
  {
    id: "phy-047",
    question: "Center of mass ('r_cm = sum(m_i r_i) / sum(m_i)') ko motion external forces ma kasari behave garchha?",
    options: [
      "Moves as if the entire mass were concentrated there and acted upon by the net external force (M * a_cm = F_net_ext)",
      "Always stays at the geometric center of empty space outside the object",
      "Depends on internal forces between particles of the system",
      "Moves at speed c"
    ],
    answerIndex: 0,
    explanation: "Internal action–reaction pairs cancel out in Newton's second law for the center of mass."
  },
  {
    id: "phy-048",
    question: "Angular speed 'omega', tangential linear speed 'v', ra radius 'r' in circular motion bich ko relation k ho?",
    options: [
      "v = omega * r (for speed magnitude; in vector form v = omega x r)",
      "v = omega / r",
      "omega = v * r",
      "v = omega^2 * r^2"
    ],
    answerIndex: 0,
    explanation: "Tangential speed increases linearly with radius r for a given angular velocity omega."
  },
  {
    id: "phy-049",
    question: "Centripetal acceleration 'a_c' of an object moving at speed v on a circle of radius r kati hunchha, ra kun tira point garchha?",
    options: [
      "a_c = v^2 / r = omega^2 * r, directed radially inward toward the center of the circle",
      "a_c = v^2 / r, directed tangentially forward",
      "a_c = r / v^2, directed radially outward",
      "Zero for uniform circular motion"
    ],
    answerIndex: 0,
    explanation: "Even at constant speed, continuous direction change requires inward centripetal acceleration v^2/r."
  },
  {
    id: "phy-050",
    question: "Black-body radiation ma Stefan–Boltzmann law ('j = sigma * T^4') le k dekhaunchha?",
    options: [
      "Total radiated power per unit area from an ideal black body scales with the fourth power of absolute temperature T (in Kelvin)",
      "Radiated power decreases as T drops",
      "Black bodies reflect 100% of incident light",
      "Radiation depends only on color paint"
    ],
    answerIndex: 0,
    explanation: "Doubling absolute temperature T increases black-body emissive power by 2^4 = 16 times."
  },
  {
    id: "phy-051",
    question: "Wien's displacement law ('lambda_max * T = b') le black-body spectrum ma k bhanchha?",
    options: [
      "Peak emission wavelength lambda_max shifts to shorter wavelengths (bluer/higher energy) as absolute temperature T increases",
      "Peak wavelength shifts to longer wavelengths as temperature rises",
      "Peak wavelength is independent of temperature",
      "All stars peak at radio wavelengths"
    ],
    answerIndex: 0,
    explanation: "Hotter black bodies peak at shorter wavelengths (lambda_max proportional to 1/T)."
  },
  {
    id: "phy-052",
    question: "Conduction, convection, ra radiation heat transfer modes ma vacuum ma kun mode matra possible hunchha?",
    options: [
      "Thermal radiation (electromagnetic waves), because conduction and convection require a material medium",
      "Conduction through empty vacuum",
      "Convection currents in empty space",
      "None—heat cannot travel at all"
    ],
    answerIndex: 0,
    explanation: "Solar energy reaches Earth across space via thermal radiation rather than conduction or convection."
  },
  {
    id: "phy-053",
    question: "Specific heat capacity 'c' ko physical meaning k ho?",
    options: [
      "Amount of heat required to raise the temperature of unit mass (1 kg) of a substance by 1 K (or 1°C) without phase change",
      "Heat required to melt 1 kg of ice at 0°C",
      "Total kinetic energy of a gas",
      "Electrical resistance of a wire"
    ],
    answerIndex: 0,
    explanation: "Q = m * c * Delta T relates sensible heat transfer to mass, specific heat capacity, and temperature change."
  },
  {
    id: "phy-054",
    question: "Latent heat of fusion / vaporization ma phase transition huda temperature ma k hunchha?",
    options: [
      "Temperature remains constant during the phase change (at equilibrium pressure) while added/removed heat goes into changing intermolecular potential energy / phase state",
      "Temperature jumps by 500°C instantaneously",
      "Temperature drops to absolute zero",
      "No heat is absorbed or released during melting or boiling"
    ],
    answerIndex: 0,
    explanation: "During pure phase change at constant pressure, heat Q = m * L alters phase rather than raising kinetic temperature."
  },
  {
    id: "phy-055",
    question: "Electrical resistivity 'rho' in 'R = rho * L / A' wire ko length L double ra cross-sectional area A double gare resistance R ma k hunchha?",
    options: [
      "Remains unchanged (R_new = rho * (2L) / (2A) = R)",
      "Quadruples (4R)",
      "Drops to zero",
      "Becomes infinite"
    ],
    answerIndex: 0,
    explanation: "Doubling L doubles R, while doubling A halves R—leaving net resistance R unchanged for uniform resistivity."
  },
  {
    id: "phy-056",
    question: "Kirchhoff's current law (KCL / junction rule) physics ma kun conservation principle ma base hunchha?",
    options: [
      "Conservation of electric charge",
      "Conservation of angular momentum",
      "Conservation of mass of photons",
      "Carnot's theorem"
    ],
    answerIndex: 0,
    explanation: "In steady currents without charge accumulation at a node, total current entering a junction equals total current leaving it."
  },
  {
    id: "phy-057",
    question: "Kirchhoff's voltage law (KVL / loop rule) around any closed circuit loop kun principle sanga jorinchha?",
    options: [
      "Conservation of energy (sum of potential differences / emfs around a closed loop is zero)",
      "Conservation of linear momentum",
      "Boyle's gas law",
      "Doppler effect"
    ],
    answerIndex: 0,
    explanation: "Because electrostatic potential is single-valued (conservative electric field in electrostatics), net potential change around a closed loop is zero."
  },
  {
    id: "phy-058",
    question: "RLC series AC circuit ma resonance occurs when inductive reactance equals capacitive reactance ('X_L = X_C'), yielding resonant frequency f_0 equal to k?",
    options: [
      "f_0 = 1 / (2 * pi * sqrt(L * C))",
      "f_0 = 2 * pi * sqrt(L * C)",
      "f_0 = R / (2 * pi * L)",
      "f_0 = L * C"
    ],
    answerIndex: 0,
    explanation: "Setting omega_0 L = 1 / (omega_0 C) gives omega_0 = 1 / sqrt(LC) and f_0 = 1 / (2 pi sqrt(LC))."
  },
  {
    id: "phy-059",
    question: "Power factor 'cos(phi)' in an AC circuit ma purely resistive load vs purely reactive (ideal inductor/capacitor) load ko power factor kati hunchha?",
    options: [
      "Purely resistive: cos(0°) = 1; purely reactive: cos(±90°) = 0 (zero average real power)",
      "Purely resistive: 0; purely reactive: 1",
      "Both are always 0.5",
      "Both are always -1"
    ],
    answerIndex: 0,
    explanation: "Average real power in AC is P_avg = V_rms * I_rms * cos(phi); a 90° phase shift gives zero net average power over a cycle."
  },
  {
    id: "phy-060",
    question: "Polarization of transverse waves (like electromagnetic light waves) le k property show garchha?",
    options: [
      "Orientation of oscillation in the plane perpendicular to wave propagation (longitudinal sound waves in fluids cannot be linearly polarized in the same transverse way)",
      "Speed of light is slower than sound",
      "Wavelength is always zero",
      "Light cannot reflect off glass"
    ],
    answerIndex: 0,
    explanation: "Polarization applies to transverse oscillations perpendicular to propagation direction."
  },
  {
    id: "phy-061",
    question: "Diffraction of a wave through a narrow slit ko angular spread k sanga badhchha?",
    options: [
      "Larger wavelength lambda or narrower slit width a increases diffraction spreading (sin(theta) ~ lambda / a)",
      "Much larger slit width than wavelength gives maximum wide spreading",
      "Wavelength has zero effect on diffraction",
      "Diffraction happens only in vacuum with no aperture"
    ],
    answerIndex: 0,
    explanation: "Diffraction is most pronounced when aperture size is comparable to or smaller than the wavelength."
  },
  {
    id: "phy-062",
    question: "Thin-lens formula '1/f = 1/v - 1/u' (using standard sign convention) ma converging (convex) lens ko focal length f kasto hunchha?",
    options: [
      "Positive (f > 0) for a biconvex lens in air",
      "Negative (f < 0) always",
      "Always infinite",
      "Equal to zero"
    ],
    answerIndex: 0,
    explanation: "A converging lens in air brings parallel incident rays to a real focus on the far side, giving positive focal length."
  },
  {
    id: "phy-063",
    question: "Magnifying glass / simple magnifier ma angular magnification 'M' near point distance D (~25 cm) ra focal length f sanga kati hunchha (relaxed eye vs near point)?",
    options: [
      "Around D / f (or 1 + D / f when image is formed at near point D)",
      "Always f / D",
      "Always 0.01",
      "Independent of focal length f"
    ],
    answerIndex: 0,
    explanation: "Shorter focal length f gives larger angular magnification for a given near-point reference distance D."
  },
  {
    id: "phy-064",
    question: "Bohr model of hydrogen atom ma electron energy levels 'E_n' principal quantum number n sanga kasari scale garchhan?",
    options: [
      "Proportional to -1 / n^2 (E_n ≈ -13.6 eV / n^2 for hydrogen)",
      "Proportional to +n^2",
      "Independent of n",
      "Always positive and increasing with n"
    ],
    answerIndex: 0,
    explanation: "Bound hydrogen energy levels are negative and scale as -1/n^2, approaching 0 eV as n -> infinity (ionization)."
  },
  {
    id: "phy-065",
    question: "Pauli exclusion principle in quantum mechanics le identical fermions (like electrons) bare k bhanchha?",
    options: [
      "No two identical fermions can occupy the same quantum state simultaneously (giving rise to atomic shell structure and degeneracy pressure)",
      "All electrons must have identical quantum numbers",
      "Photons obey Pauli exclusion strictly",
      "Electrons have zero spin"
    ],
    answerIndex: 0,
    explanation: "Fermions have antisymmetric multi-particle wavefunctions and cannot share identical quantum states."
  },
  {
    id: "phy-066",
    question: "Superconductivity ma critical temperature 'T_c' tala cooled certain materials ma k dramatic property dekhinchha?",
    options: [
      "Zero DC electrical resistance below T_c and expulsion of magnetic flux from the interior (Meissner effect)",
      "Resistance increases to infinity",
      "Material turns into liquid mercury at room temperature",
      "Gravity disappears above the sample"
    ],
    answerIndex: 0,
    explanation: "Superconductors exhibit zero electrical resistance and diamagnetic flux expulsion (Meissner effect) below critical thresholds."
  },
  {
    id: "phy-067",
    question: "Hall effect ma current-carrying conductor perpendicular magnetic field ma rakhe k transverse voltage ('Hall voltage') develop hunchha?",
    options: [
      "Lorentz magnetic force deflects charge carriers transversely, building a measurable transverse potential difference whose sign helps identify dominant carrier type",
      "Voltage appears only if current is zero",
      "Magnetic field cancels current to zero",
      "Hall voltage is always zero in semiconductors"
    ],
    answerIndex: 0,
    explanation: "The Hall effect is a classic diagnostic for charge-carrier sign and density in conductors and semiconductors."
  },
  {
    id: "phy-068",
    question: "Torque 'tau' on a planar current loop of area A carrying current I in uniform magnetic field B kati hunchha?",
    options: [
      "tau = N * I * A * B * sin(theta) (or in vector form tau = mu x B where magnetic moment mu = N I A)",
      "tau = N * I * A / B",
      "Always zero for every orientation",
      "Independent of current I"
    ],
    answerIndex: 0,
    explanation: "Magnetic torque aligns magnetic dipole moment mu toward magnetic field B, reaching maximum when mu is perpendicular to B."
  },
  {
    id: "phy-069",
    question: "Self-inductance 'L' of an inductor ma current change rate 'dI/dt' sanga induced back-emf ko relation k ho?",
    options: [
      "emf_L = - L * (dI / dt)",
      "emf_L = - L * I^2",
      "emf_L = L / (dI / dt)",
      "emf_L = 0 for changing current"
    ],
    answerIndex: 0,
    explanation: "Inductance measures how strongly a coil opposes changes in its own current via self-induced emf."
  },
  {
    id: "phy-070",
    question: "Energy stored in a magnetic field of an inductor carrying current I kati hunchha?",
    options: [
      "U_B = 1/2 * L * I^2",
      "U_B = L * I",
      "U_B = 1/2 * L / I^2",
      "U_B = L^2 * I"
    ],
    answerIndex: 0,
    explanation: "Building current from 0 to I against back-emf stores magnetic potential energy 1/2 L I^2."
  },
  {
    id: "phy-071",
    question: "Energy stored in a charged capacitor of capacitance C and potential difference V kati hunchha?",
    options: [
      "U_E = 1/2 * C * V^2 = Q^2 / (2C) = 1/2 * Q * V",
      "U_E = C * V",
      "U_E = 2 * C * V^2",
      "U_E = V / C"
    ],
    answerIndex: 0,
    explanation: "Electrostatic energy stored in a capacitor equals 1/2 C V^2."
  },
  {
    id: "phy-072",
    question: "SI base units ma length, mass, time, electric current, temperature, amount of substance, ra luminous intensity ko unit name k ho?",
    options: [
      "Meter (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd)",
      "Foot, pound, minute, volt, Celsius, gram, lumen",
      "Centimeter, dyne, hour, ohm, Fahrenheit, liter, lux",
      "Kilometer, newton, day, watt, rankine, bar, tesla"
    ],
    answerIndex: 0,
    explanation: "Those seven are the official SI base units."
  },
  {
    id: "phy-073",
    question: "SI derived unit 'Newton (N)' ko base-unit equivalent k ho?",
    options: [
      "kg · m / s^2",
      "kg · m^2 / s^3",
      "kg / (m · s^2)",
      "m / s^2"
    ],
    answerIndex: 0,
    explanation: "By F = m * a, 1 N = 1 kg · m · s^-2."
  },
  {
    id: "phy-074",
    question: "SI derived unit 'Joule (J)' ko base-unit equivalent k ho?",
    options: [
      "kg · m^2 / s^2 (which equals N · m)",
      "kg · m / s^2",
      "kg · m^2 / s^3",
      "A · s"
    ],
    answerIndex: 0,
    explanation: "Work/energy equals force times distance (N · m = kg · m^2 · s^-2)."
  },
  {
    id: "phy-075",
    question: "SI derived unit 'Watt (W)' ko base-unit equivalent k ho?",
    options: [
      "J / s = kg · m^2 / s^3",
      "J · s",
      "N / m",
      "C / V"
    ],
    answerIndex: 0,
    explanation: "Power is energy per unit time: 1 W = 1 J/s = 1 kg · m^2 · s^-3."
  },
  {
    id: "phy-076",
    question: "SI derived unit 'Pascal (Pa)' ko base-unit equivalent k ho?",
    options: [
      "N / m^2 = kg / (m · s^2)",
      "N · m^2",
      "J · s",
      "W / A"
    ],
    answerIndex: 0,
    explanation: "Pressure or stress is force per unit area: 1 Pa = 1 N/m^2."
  },
  {
    id: "phy-077",
    question: "Dimensional analysis ma 'force', 'work/energy', ra 'torque' ko dimensions kasto hunchhan?",
    options: [
      "Force: [M L T^-2]; both work/energy and torque have dimensions [M L^2 T^-2] (though torque is a vector cross product r x F, while energy is scalar)",
      "All three have identical vector properties",
      "Torque has dimensions [M L T^-3]",
      "Energy is dimensionless"
    ],
    answerIndex: 0,
    explanation: "Torque and energy share dimensions [M L^2 T^-2], yet differ physically because torque is a pseudovector moment of force while energy is scalar."
  },
  {
    id: "phy-078",
    question: "Gravitation ma geostationary orbit (around Earth) ko key orbital characteristic k ho?",
    options: [
      "Orbital period matches Earth's sidereal rotation period (~23h 56m), placed near the equator so a satellite appears nearly stationary over a fixed longitude",
      "Passes directly over North and South Poles every 45 minutes",
      "Orbits at 10 km altitude inside the lower troposphere",
      "Moves backward opposite to Earth's rotation at 0.01 m/s"
    ],
    answerIndex: 0,
    explanation: "Matching Earth's rotation period in an equatorial orbit keeps a geostationary satellite over roughly the same equatorial longitude."
  },
  {
    id: "phy-079",
    question: "Orbital speed 'v_orb' of a circular satellite at radius r around mass M kati hunchha?",
    options: [
      "v_orb = sqrt(GM / r) (which equals v_esc / sqrt(2))",
      "v_orb = sqrt(2GM / r)",
      "v_orb = GM * r",
      "v_orb = r / (GM)"
    ],
    answerIndex: 0,
    explanation: "Equating gravitational pull GMm/r^2 to centripetal force mv^2/r gives v_orb = sqrt(GM/r)."
  },
  {
    id: "phy-080",
    question: "Sound speed in an ideal gas 'c_s = sqrt(gamma * R * T / M)' ma adiabatic index 'gamma = C_p / C_v' monoatomic vs diatomic gas ma k hunchha?",
    options: [
      "Monoatomic ideal gas has gamma ≈ 5/3 (~1.67); diatomic ideal gas (at room temp) has gamma ≈ 7/5 (1.40)",
      "Monoatomic has gamma = 1.0; diatomic has gamma = 5.0",
      "Both have identical gamma = 0.5",
      "Sound cannot travel in any gas"
    ],
    answerIndex: 0,
    explanation: "Degrees of freedom determine heat capacities and adiabatic index gamma = C_p / C_v."
  },
  {
    id: "phy-081",
    question: "Equipartition theorem in classical statistical mechanics ma each quadratic degree of freedom contributes how much average thermal energy per molecule?",
    options: [
      "1/2 * k_B * T",
      "3 * k_B * T",
      "k_B * T^2",
      "Zero at all temperatures above 0 K"
    ],
    answerIndex: 0,
    explanation: "Classical equipartition assigns average energy 1/2 k_B T to each quadratic degree of freedom in thermal equilibrium."
  },
  {
    id: "phy-082",
    question: "Entropy 'Delta S' in a reversible isothermal process at temperature T with heat transfer Q_rev kati hunchha?",
    options: [
      "Delta S = Q_rev / T",
      "Delta S = Q_rev * T",
      "Delta S = T / Q_rev",
      "Delta S = Q_rev^2"
    ],
    answerIndex: 0,
    explanation: "Thermodynamic entropy change for a reversible process is defined by dS = delta Q_rev / T."
  },
  {
    id: "phy-083",
    question: "Electric field 'E' inside a hollow spherical conductor carrying charge Q on its outer surface (with no enclosed cavity charge) kati hunchha?",
    options: [
      "Zero (E = 0) inside the hollow cavity/conductor wall at electrostatic equilibrium",
      "Infinite at the center",
      "Equal to k * Q / r^2 inside the cavity",
      "Always points radially inward"
    ],
    answerIndex: 0,
    explanation: "By Gauss's law and electrostatic equilibrium, net electric field inside a charge-free conducting shell is zero."
  },
  {
    id: "phy-084",
    question: "Electric potential 'V' inside that same hollow spherical conductor (where E = 0 inside) kasto hunchha?",
    options: [
      "Constant throughout the interior and equal to the potential on the conductor's surface",
      "Zero at every point even if surface potential is non-zero",
      "Increasing to infinity at the center",
      "Alternating sign every microsecond"
    ],
    answerIndex: 0,
    explanation: "Since E = -grad(V) = 0 inside, spatial gradient of V vanishes, making V constant inside."
  },
  {
    id: "phy-085",
    question: "Long straight current-carrying wire (carrying steady current I) bata perpendicular distance r ma magnetic field magnitude 'B' kati hunchha?",
    options: [
      "B = (mu_0 * I) / (2 * pi * r)",
      "B = (mu_0 * I) / (2 * pi * r^2)",
      "B = mu_0 * I * r",
      "B = 2 * pi * r / (mu_0 * I)"
    ],
    answerIndex: 0,
    explanation: "Ampere's law around a circular loop of radius r gives B = mu_0 I / (2 pi r) for a long straight wire."
  },
  {
    id: "phy-086",
    question: "Long solenoid carrying steady current I with n turns per unit length bhaye, interior axial magnetic field magnitude kati hunchha?",
    options: [
      "B = mu_0 * n * I",
      "B = mu_0 / (n * I)",
      "B = n^2 * I",
      "Zero everywhere inside"
    ],
    answerIndex: 0,
    explanation: "Inside a long ideal solenoid, magnetic field is nearly uniform along the axis with magnitude mu_0 n I."
  },
  {
    id: "phy-087",
    question: "Chromatic aberration in a simple single lens occur hunu ko main reason k ho?",
    options: [
      "Dispersion—refractive index n of glass varies slightly with wavelength (color), so different wavelengths focus at slightly different distances",
      "Lens is made of opaque rubber",
      "Speed of light is identical in every medium",
      "Focal length is infinite for red light only"
    ],
    answerIndex: 0,
    explanation: "Because n(lambda) varies across wavelengths, a single lens bends violet and red light by slightly different angles."
  },
  {
    id: "phy-088",
    question: "Spherical aberration in a spherical mirror or lens occur hunu ko main reason k ho?",
    options: [
      "Marginal (off-axis/outer) rays focus at a different point along the axis than paraxial (near-axis) rays due to spherical geometry",
      "Light cannot reflect off curved surfaces",
      "Frequency of light changes during reflection",
      "Air pressure is zero"
    ],
    answerIndex: 0,
    explanation: "Parabolic surfaces focus parallel axial rays to a single point, whereas spherical surfaces show longitudinal/transverse spherical aberration."
  },
  {
    id: "phy-089",
    question: "Compton scattering (X-ray/gamma photon scattering off a loosely bound/free electron) ma scattered photon wavelength ma shift ('Delta lambda') k sanga depend garchha?",
    options: [
      "Scattering angle theta: Delta lambda = (h / (m_e c)) * (1 - cos(theta)) (independent of incident photon wavelength)",
      "Independent of scattering angle theta",
      "Depends only on the color of the room",
      "Always equals zero"
    ],
    answerIndex: 0,
    explanation: "Energy and momentum conservation between photon and electron gives Compton shift proportional to (1 - cos theta)."
  },
  {
    id: "phy-090",
    question: "Laser ('LASER') acronym ko full form k ho?",
    options: [
      "Light Amplification by Stimulated Emission of Radiation",
      "Linear Acoustic Sound Emission Receiver",
      "Laser Accelerated Solar Energy Reactor",
      "Light Absorption by Solid Electronic Rods"
    ],
    answerIndex: 0,
    explanation: "LASER stands for Light Amplification by Stimulated Emission of Radiation."
  },
  {
    id: "phy-091",
    question: "Radar ('RADAR') acronym ko full form k ho?",
    options: [
      "Radio Detection and Ranging",
      "Radiation Depth and Altitude Recorder",
      "Rapid Acoustic Doppler Array",
      "Radioactive Decay and Radiation"
    ],
    answerIndex: 0,
    explanation: "RADAR stands for Radio Detection and Ranging, using radio/microwave echoes to detect range, angle, or velocity."
  },
  {
    id: "phy-092",
    question: "Sonar ('SONAR') acronym ko full form k ho?",
    options: [
      "Sound Navigation and Ranging",
      "Solar Neutron and Radiation",
      "Surface Ocean Navigation Array",
      "Suborbital Nuclear Acoustic Relay"
    ],
    answerIndex: 0,
    explanation: "SONAR stands for Sound Navigation and Ranging, widely used underwater where radio attenuates rapidly."
  },
  {
    id: "phy-093",
    question: "Free-fall ma (air resistance negligible) object drop gare pachi first 1 second ma kati distance fall garchha (g ≈ 9.8 m/s^2)?",
    options: [
      "Around 4.9 meters (from s = 1/2 g t^2 = 0.5 * 9.8 * 1^2)",
      "Around 9.8 meters",
      "Around 19.6 meters",
      "Around 0.98 meters"
    ],
    answerIndex: 0,
    explanation: "Starting from rest, s = 1/2 g t^2 gives ~4.9 m after 1 second (and speed reaches ~9.8 m/s)."
  },
  {
    id: "phy-094",
    question: "Work done by centripetal force on a particle moving in a uniform circle at constant speed kati hunchha?",
    options: [
      "Zero, because force F_c is perpendicular to displacement dr at every point (F · dr = 0)",
      "Equal to m * v^2 * 2 * pi * r",
      "Equal to m * g * h",
      "Negative infinity"
    ],
    answerIndex: 0,
    explanation: "Since centripetal force is perpendicular to velocity/displacement, dW = F · dr = 0 and kinetic energy stays constant."
  },
  {
    id: "phy-095",
    question: "Moment of inertia of a thin circular ring (hoop) of mass M and radius R about an axis perpendicular to its plane through its center kati hunchha?",
    options: [
      "I = M * R^2",
      "I = 1/2 M * R^2",
      "I = 2/5 M * R^2",
      "I = 1/12 M * R^2"
    ],
    answerIndex: 0,
    explanation: "All mass elements of a thin hoop lie at distance R from that central axis, giving I = integral r^2 dm = M R^2."
  },
  {
    id: "phy-096",
    question: "Parallel-axis theorem ('I = I_cm + M d^2') ma 'I_cm' ra 'd' le k represent garchhan?",
    options: [
      "I_cm is moment of inertia about a parallel axis through the center of mass, and d is perpendicular distance between the two parallel axes",
      "d is total mass of the object",
      "I_cm is angular velocity squared",
      "Theorem applies only to non-parallel axes"
    ],
    answerIndex: 0,
    explanation: "The parallel-axis theorem shifts moment of inertia to a parallel axis at distance d from the center of mass."
  },
  {
    id: "phy-097",
    question: "Standing wave ma 'node' vs 'antinode' ko wave-amplitude characteristic k ho?",
    options: [
      "Nodes are points of zero (or minimal) displacement/amplitude; antinodes are points of maximum oscillation amplitude",
      "Nodes have maximum amplitude; antinodes have zero amplitude",
      "Both have identical zero amplitude everywhere",
      "Nodes move at speed of light while antinodes stay still"
    ],
    answerIndex: 0,
    explanation: "Destructive superposition creates stationary nodes, while constructive superposition creates antinodes."
  },
  {
    id: "phy-098",
    question: "Brewster's angle ('tan(theta_B) = n_2 / n_1') ma unpolarized light dielectric interface ma incident bhaye reflected light ma k hunchha?",
    options: [
      "Reflected ray is linearly polarized perpendicular to the plane of incidence (and reflected and refracted rays are 90° apart)",
      "Reflected ray is completely unpolarized at all angles",
      "No light is transmitted into the second medium",
      "Refractive index becomes zero"
    ],
    answerIndex: 0,
    explanation: "At Brewster's angle, reflected light is completely linearly polarized (s-polarized / perpendicular to plane of incidence)."
  },
  {
    id: "phy-099",
    question: "Gravitational field inside a uniform solid sphere (at radius r < R from center) ma 'g(r)' r sanga kasari vary garchha?",
    options: [
      "Directly proportional to r (g(r) = G M_enc / r^2 with M_enc proportional to r^3 => g proportional to r, reaching zero at r = 0)",
      "Increases as r^2 toward the center",
      "Becomes infinite at r = 0",
      "Remains constant for all r > R only"
    ],
    answerIndex: 0,
    explanation: "Inside a uniform density sphere, enclosed mass scales as r^3, so GM_enc/r^2 scales linearly with r from 0 at the center to GM/R^2 at the surface."
  },
  {
    id: "phy-100",
    question: "Thermodynamic 'zero-th law' (zeroth law of thermodynamics) le kun fundamental concept define garchha?",
    options: [
      "Thermal equilibrium and temperature (if A is in thermal equilibrium with B, and B with C, then A and C are in thermal equilibrium with each other)",
      "Conservation of mass in chemical reactions",
      "Inverse-square law of gravity",
      "Wave-particle duality of electrons"
    ],
    answerIndex: 0,
    explanation: "The zeroth law establishes transitivity of thermal equilibrium, underpinning thermometry and temperature measurement."
  },

  {
    id: "phy-101",
    question: "एकसमान वृत्तीय गति (uniform circular motion) मा वेगको परिमाण स्थिर रहे पनि कुन कुरा निरन्तर परिवर्तन हुन्छ?",
    options: ["वेगको दिशा (direction)", "द्रव्यमान (mass)", "गतिज ऊर्जा", "कक्षीय व्यासार्ध"],
    answerIndex: 0,
    explanation: "Uniform circular motion मा speed स्थिर रहन्छ तर velocity को दिशा हरेक क्षण परिवर्तन हुने भएकाले centripetal acceleration हुन्छ।"
  },
  {
    id: "phy-102",
    question: "अभिकेन्द्री बल (centripetal force) को दिशा सामान्यतः कतातिर हुन्छ?",
    options: ["वृत्तको केन्द्रतिर", "स्पर्शरेखा (tangent) तिर", "बाहिरतिर", "तलतिर मात्र"],
    answerIndex: 0,
    explanation: "Centripetal force (F_c = mv^2 / r) सधैँ वृत्तीय पथको केन्द्रतर्फ निर्देशित हुन्छ।"
  },
  {
    id: "phy-103",
    question: "सरल आवर्ती गति (Simple Harmonic Motion — SHM) मा प्रत्यानयन बल (restoring force) विस्थापनसँग कस्तो सम्बन्ध राख्छ?",
    options: ["विस्थापनको समानुपातिक र विपरीत दिशामा (F = -kx)", "विस्थापनको वर्गसँग", "सधैँ शून्य", "द्रव्यमानको व्युत्क्रमानुपातिक"],
    answerIndex: 0,
    explanation: "SHM मा restoring force equilibrium बिन्दुतिर फर्काउन विस्थापन (x) को समानुपातिक र विपरीत दिशामा लाग्छ।"
  },
  {
    id: "phy-104",
    question: "सरल लोलक (simple pendulum) को आवर्तकाल (time period) को सूत्र T = 2π√(L/g) अनुसार लम्बाइ ४ गुणाले बढाए आवर्तकाल कति हुन्छ?",
    options: ["२ गुणाले बढ्छ", "४ गुणाले बढ्छ", "आधा हुन्छ", "अपरिवर्तित रहन्छ"],
    answerIndex: 0,
    explanation: "T ∝ √L भएकाले L लाई ४ गुणाले बढाउँदा √4 = 2 ले समय अवधि २ गुणाले बढ्छ।"
  },
  {
    id: "phy-105",
    question: "अनुनाद (resonance) तब हुन्छ जब बाह्य आवृत्ति (driving frequency) केसँग बराबर हुन्छ?",
    options: ["प्रणालीको प्राकृतिक आवृत्ति (natural frequency)", "शून्य आवृत्ति", "प्रकाशको वेग", "ध्वनिको तरङ्गदैर्ध्य"],
    answerIndex: 0,
    explanation: "Driving frequency प्रणालीको natural frequency सँग मिल्दा आयाम (amplitude) उच्चतम बन्न सक्छ।"
  },
  {
    id: "phy-106",
    question: "ध्वनि तरङ्ग (sound wave) हावामा कस्तो प्रकारको तरङ्ग हो?",
    options: ["अनुदैर्ध्य तरङ्ग (longitudinal wave)", "अनुप्रस्थ तरङ्ग (transverse wave)", "विद्युतचुम्बकीय तरङ्ग", "स्थिर तरङ्ग मात्र"],
    answerIndex: 0,
    explanation: "हावामा ध्वनि तरङ्ग प्रसारण हुँदा माध्यमका कणहरू तरङ्ग प्रसारण दिशाकै समानान्तर कम्पित हुन्छन्।"
  },
  {
    id: "phy-107",
    question: "ध्वनिको वेग (speed of sound) ठोस, तरल र ग्यासमध्ये सामान्यतः कहाँ सबैभन्दा बढी हुन्छ?",
    options: ["ठोस (solid) मा", "ग्यास (gas) मा", "निर्वात (vacuum) मा", "सबैमा बराबर"],
    answerIndex: 0,
    explanation: "ठोसमा अन्तर-आणविक बन्धन बलियो र elastic modulus बढी हुने भएकाले ध्वनिको वेग सामान्यतः तरल र ग्यासभन्दा बढी हुन्छ।"
  },
  {
    id: "phy-108",
    question: "ध्वनि निर्वात (vacuum) मा किन प्रसारित हुँदैन?",
    options: ["कम्पन सार्ने भौतिक माध्यम (medium) नहुने भएकाले", "तापक्रम शून्य भएकाले", "गुरुत्वाकर्षण नहुने भएकाले", "प्रकाश छिटो हुने भएकाले"],
    answerIndex: 0,
    explanation: "यान्त्रिक ध्वनि तरङ्ग प्रसारित हुन कणहरू भएको भौतिक माध्यम आवश्यक पर्छ।"
  },
  {
    id: "phy-109",
    question: "डप्लर प्रभाव (Doppler effect) मा ध्वनि स्रोत पर्यवेक्षकतिर तीव्र गतिमा आउँदा सुन्ने आवृत्ति कस्तो देखिन्छ?",
    options: ["बढेको / उच्च (higher)", "घटेको / न्यून", "शून्य", "अदृश्य"],
    answerIndex: 0,
    explanation: "स्रोत नजिक आउँदा तरङ्ग शिखरहरू नजिकिई apparent frequency बढ्छ।"
  },
  {
    id: "phy-110",
    question: "तरङ्गको चाल (v), आवृत्ति (f) र तरङ्गदैर्ध्य (λ) बीचको सही सम्बन्ध कुन हो?",
    options: ["v = fλ", "v = f / λ", "v = λ / f", "v = f + λ"],
    answerIndex: 0,
    explanation: "एक आवर्तमा तरङ्गले एक तरङ्गदैर्ध्य (λ) दूरी तय गर्ने भएकाले तरङ्ग वेग v = fλ हुन्छ।"
  },
  {
    id: "phy-111",
    question: "प्रकाशको अपवर्तन (refraction) हुँदा माध्यम परिवर्तन भए पनि कुन भौतिक राशि सामान्यतः अपरिवर्तित रहन्छ?",
    options: ["आवृत्ति (frequency)", "तरङ्गदैर्ध्य (wavelength)", "वेग (speed)", "अपवर्तन कोण"],
    answerIndex: 0,
    explanation: "तरङ्ग स्रोतले तय गर्ने frequency माध्यम बदलिँदा पनि स्थिर रहन्छ, जबकि wavelength र speed परिवर्तन हुन्छन्।"
  },
  {
    id: "phy-112",
    question: "स्नेलको नियम (Snell's law) अनुसार n₁ sin θ₁ = n₂ sin θ₂ मा n के जनाउँछ?",
    options: ["अपवर्तनाङ्क (refractive index)", "बल (force)", "द्रव्यमान", "तापक्रम"],
    answerIndex: 0,
    explanation: "n ले माध्यमको optical density / refractive index जनाउँछ।"
  },
  {
    id: "phy-113",
    question: "पूर्ण आन्तरिक परावर्तन (Total Internal Reflection — TIR) हुन प्रकाश कुन दिशामा जानुपर्छ?",
    options: ["सघन माध्यम (optically denser) बाट विरल माध्यमतिर", "विरल माध्यमबाट सघनतिर", "शून्य कोणमा मात्र", "दर्पणबाट मात्र"],
    answerIndex: 0,
    explanation: "Denser बाट rarer माध्यमतिर जाँदा आपतन कोण (angle of incidence) क्रान्तिक कोण (critical angle) भन्दा बढी भए TIR हुन्छ।"
  },
  {
    id: "phy-114",
    question: "समतल दर्पण (plane mirror) ले बनाउने प्रतिबिम्ब (image) को सामान्य गुण कुन हो?",
    options: ["भर्चुअल (virtual), सीधा र वस्तुको आकार बराबर", "उल्टो र सानो मात्र", "वास्तविक र अति ठूलो", "रङहीन बिन्दु मात्र"],
    answerIndex: 0,
    explanation: "Plane mirror ले virtual, erect र वस्तुसँगै बराबर आकारको प्रतिबिम्ब बनाउँछ।"
  },
  {
    id: "phy-115",
    question: "उत्तल लेन्स (convex lens) को क्षमता (power) को एकाइ के हो?",
    options: ["डायोप्टर (Dioptre / m⁻¹)", "वाट (Watt)", "ओम (Ohm)", "टेस्ला (Tesla)"],
    answerIndex: 0,
    explanation: "लेन्सको क्षमता P = 1/f (मिटरमा f) हुन्छ, जसको SI एकाइ dioptre (D) हो।"
  },
  {
    id: "phy-116",
    question: "मानव आँखाको निकट दृष्टि दोष (myopia / nearsightedness) सच्याउन सामान्यतः कस्तो लेन्स प्रयोग गरिन्छ?",
    options: ["अवतल लेन्स (concave lens)", "उत्तल लेन्स", "बेलनाकार मात्र", "प्रिज्म मात्र"],
    answerIndex: 0,
    explanation: "Myopia मा टाढाको वस्तुको प्रतिबिम्ब रेटिनाअगाडि बन्ने भएकाले किरण फैलाउन diverging (concave) लेन्स प्रयोग गरिन्छ।"
  },
  {
    id: "phy-117",
    question: "मानव आँखाको दूर दृष्टि दोष (hypermetropia / farsightedness) सच्याउन कुन लेन्स उपयोगी हुन्छ?",
    options: ["उत्तल लेन्स (convex lens)", "अवतल लेन्स", "समतल काँच", "कालो फिल्टर"],
    answerIndex: 0,
    explanation: "Hypermetropia मा नजिकको वस्तुको प्रतिबिम्ब रेटिनापछाडि बन्ने भएकाले किरण केन्द्रित गर्न converging (convex) लेन्स प्रयोग गरिन्छ।"
  },
  {
    id: "phy-118",
    question: "सेतो प्रकाश प्रिज्मबाट गुज्रँदा कुन रङको प्रकाश सबैभन्दा बढी झुकिन्छ (विचलित हुन्छ)?",
    options: ["बैजनी (violet)", "रातो (red)", "पहेँलो", "सुन्तला"],
    answerIndex: 0,
    explanation: "बैजनी प्रकाशको तरङ्गदैर्ध्य कम र अपवर्तनाङ्क बढी हुने भएकाले रातोभन्दा बढी झुकिन्छ।"
  },
  {
    id: "phy-119",
    question: "प्रकाशको व्यतिकरण (interference) र विवर्तन (diffraction) ले प्रकाशको कुन प्रकृति समर्थन गर्छन्?",
    options: ["तरङ्ग प्रकृति (wave nature)", "चुम्बकीय मात्र", "ताप मात्र", "द्रव्यमान मात्र"],
    answerIndex: 0,
    explanation: "Interference र diffraction प्रकाशका तरङ्ग गुणहरू हुन्।"
  },
  {
    id: "phy-120",
    question: "प्रकाशको ध्रुवीकरण (polarization) कुन प्रकारका तरङ्गमा मात्र सम्भव हुन्छ?",
    options: ["अनुप्रस्थ तरङ्ग (transverse wave)", "अनुदैर्ध्य ध्वनि तरङ्ग", "ताप प्रवाह", "गुरुत्व तरङ्ग मात्र"],
    answerIndex: 0,
    explanation: "कम्पन दिशा निश्चित दिशामा सीमित गर्न सकिने हुनाले polarization अनुप्रस्थ तरङ्ग (जस्तै प्रकाश) मा देखिन्छ।"
  },
  {
    id: "phy-121",
    question: "कुलम्बको नियम (Coulomb's law) अनुसार दुई बिन्दु आवेश (charges) बीचको दूरी दोब्बर गर्दा स्थिरवैद्युत बल कति हुन्छ?",
    options: ["एक-चौथाइ (1/4) हुन्छ", "दोब्बर हुन्छ", "चार गुणाले बढ्छ", "शून्य हुन्छ"],
    answerIndex: 0,
    explanation: "F ∝ 1/r² भएकाले दूरी (r) दोब्बर गर्दा बल 1/2² = 1/4 हुन्छ।"
  },
  {
    id: "phy-122",
    question: "विद्युत क्षेत्रको तीव्रता (electric field intensity E) को SI एकाइ के हो?",
    options: ["न्यूटन प्रति कुलम्ब (N/C) वा भोल्ट प्रति मिटर (V/m)", "ओम (Ω)", "हेनरी (H)", "वेबर (Wb)"],
    answerIndex: 0,
    explanation: "E = F/q भएकाले एकाइ N/C (वा V/m) हुन्छ।"
  },
  {
    id: "phy-123",
    question: "समान्तर प्लेट संधारित्र (parallel-plate capacitor) को धारिता (capacitance C) प्लेटहरूको क्षेत्रफल A सँग कस्तो सम्बन्ध राख्छ?",
    options: ["समानुपातिक (C ∝ A)", "व्युत्क्रमानुपातिक", "वर्गमूलमा", "शून्य"],
    answerIndex: 0,
    explanation: "C = εA/d सूत्रअनुसार क्षेत्रफल (A) बढ्दा capacitance बढ्छ।"
  },
  {
    id: "phy-124",
    question: "संधारित्रमा संचित स्थिरवैद्युत ऊर्जाको सूत्र कुन हो?",
    options: ["U = (1/2)CV²", "U = CV", "U = V/C", "U = C/V²"],
    answerIndex: 0,
    explanation: "Capacitance C र विभवान्तर V भएको संधारित्रमा संचित ऊर्जा U = (1/2)CV² = Q²/(2C) हुन्छ।"
  },
  {
    id: "phy-125",
    question: "ओमको नियम (Ohm's law) अनुसार स्थिर तापक्रममा चालकको प्रतिरोध R के को अनुपात हो?",
    options: ["विभवान्तर V र विद्युत धारा I को (R = V/I)", "धारा र समयको", "शक्ति र भोल्टेजको", "आवेश र समयको"],
    answerIndex: 0,
    explanation: "Ohm's law अनुसार V = IR, जसबाट R = V/I प्राप्त हुन्छ।"
  },
  {
    id: "phy-126",
    question: "प्रतिरोधकता (resistivity ρ) को SI एकाइ के हो?",
    options: ["ओम-मिटर (Ω·m)", "भोल्ट (V)", "एम्पियर (A)", "फ्याराड (F)"],
    answerIndex: 0,
    explanation: "R = ρL/A बाट ρ = RA/L हुन्छ, जसको SI एकाइ Ω·m हो।"
  },
  {
    id: "phy-127",
    question: "दुई समान प्रतिरोध R लाई श्रेणीक्रम (series) मा जोड्दा कुल प्रतिरोध कति हुन्छ?",
    options: ["2R", "R/2", "R", "R²"],
    answerIndex: 0,
    explanation: "Series संयोजनमा प्रतिरोधहरू जोडिन्छन्: R_total = R + R = 2R।"
  },
  {
    id: "phy-128",
    question: "दुई समान प्रतिरोध R लाई समान्तरक्रम (parallel) मा जोड्दा समतुल्य प्रतिरोध कति हुन्छ?",
    options: ["R/2", "2R", "4R", "0"],
    answerIndex: 0,
    explanation: "Parallel संयोजनमा 1/R_eq = 1/R + 1/R = 2/R भएकाले R_eq = R/2 हुन्छ।"
  },
  {
    id: "phy-129",
    question: "विद्युतीय शक्तिको सूत्र P = VI लाई प्रतिरोध R र धारा I को रूपमा कसरी लेखिन्छ?",
    options: ["P = I²R", "P = I/R", "P = R/I²", "P = I + R"],
    answerIndex: 0,
    explanation: "V = IR प्रतिस्थापन गर्दा P = (IR)I = I²R प्राप्त हुन्छ।"
  },
  {
    id: "phy-130",
    question: "व्यावसायिक विद्युत खपत नाप्ने '१ किलोवाट-घण्टा' (1 kWh) कति जुल (Joules) बराबर हुन्छ?",
    options: ["3.6 × 10⁶ J", "1000 J", "3600 J", "1 J"],
    answerIndex: 0,
    explanation: "1 kWh = 1000 W × 3600 s = 3,600,000 J = 3.6 × 10⁶ J।"
  },
  {
    id: "phy-131",
    question: "किर्चहोफको जंक्शन नियम (Kirchhoff's Current Law — KCL) मुख्यतः कुन संरक्षण सिद्धान्तमा आधारित छ?",
    options: ["आवेश संरक्षण (conservation of charge)", "द्रव्यमान संरक्षण", "ताप संरक्षण", "कोणीय संवेग"],
    answerIndex: 0,
    explanation: "कुनै जंक्शनमा आवेश जम्मा वा सिर्जना नहुने भएकाले भित्रिने र बाहिरिने धाराको योग शून्य (∑I = 0) हुन्छ।"
  },
  {
    id: "phy-132",
    question: "चुम्बकीय क्षेत्रको तीव्रता (magnetic flux density B) को SI एकाइ के हो?",
    options: ["टेस्ला (Tesla / T)", "कुलम्ब (C)", "ओम (Ω)", "लक्स (lx)"],
    answerIndex: 0,
    explanation: "Magnetic flux density को SI एकाइ Tesla (1 T = 1 Wb/m²) हो।"
  },
  {
    id: "phy-133",
    question: "चुम्बकीय फ्लक्स (magnetic flux Φ) को SI एकाइ के हो?",
    options: ["वेबर (Weber / Wb)", "एम्पियर", "भोल्ट", "जुल"],
    answerIndex: 0,
    explanation: "Φ = B·A cosθ को SI एकाइ Weber (Wb) हो।"
  },
  {
    id: "phy-134",
    question: "फ्याराडेको विद्युतचुम्बकीय प्रेरण नियमअनुसार प्रेरित EMF केको समानुपातिक हुन्छ?",
    options: ["चुम्बकीय फ्लक्स परिवर्तन हुने दर (dΦ/dt)", "स्थिर फ्लक्सको मान", "तारको रङ", "चुम्बकको आकार"],
    answerIndex: 0,
    explanation: "Faraday's law अनुसार ε = -N (dΦ/dt) हुन्छ।"
  },
  {
    id: "phy-135",
    question: "लेन्जको नियम (Lenz's law) ले प्रेरित धाराको दिशाबारे के बताउँछ?",
    options: ["जुन कारणले उत्पन्न भयो, त्यसैको विरोध गर्ने दिशामा", "सधैँ घडीको दिशामा", "सधैँ शून्य", "तापक्रमअनुसार मात्र"],
    answerIndex: 0,
    explanation: "Lenz's law ऊर्जा संरक्षणसँग जोडिन्छ र induced current ले flux परिवर्तनको विरोध गर्छ।"
  },
  {
    id: "phy-136",
    question: "स्व-प्रेरण गुणांक (self-inductance L) को SI एकाइ के हो?",
    options: ["हेनरी (Henry / H)", "फ्याराड (F)", "ओम (Ω)", "हर्ज (Hz)"],
    answerIndex: 0,
    explanation: "Inductance को SI एकाइ Henry (H) हो।"
  },
  {
    id: "phy-137",
    question: "ट्रान्सफर्मर (transformer) कुन सिद्धान्तमा काम गर्छ?",
    options: ["पारस्परिक प्रेरण (mutual induction)", "स्थिर विद्युत", "फोटोइलेक्ट्रिक प्रभाव", "रेडियोकार्बन क्षय"],
    answerIndex: 0,
    explanation: "Primary coil मा परिवर्तनशील AC धारा प्रवाह हुँदा secondary coil मा mutual induction बाट EMF प्रेरित हुन्छ।"
  },
  {
    id: "phy-138",
    question: "आदर्श स्टेप-अप ट्रान्सफर्मरमा secondary coil मा फन्का (turns) प्राथमिकभन्दा बढी भए के बढ्छ?",
    options: ["भोल्टेज (voltage)", "आवृत्ति (frequency)", "शक्ति (power)", "तापक्रम सधैँ"],
    answerIndex: 0,
    explanation: "Step-up transformer ले भोल्टेज बढाउँछ (आदर्श अवस्थामा power स्थिर रहन्छ)।"
  },
  {
    id: "phy-139",
    question: "प्रत्यावर्ती धारा (Alternating Current — AC) को औसत मान पूर्ण चक्रमा कति हुन्छ?",
    options: ["शून्य (zero)", "अधिकतम मान", "वर्गमूल मान", "सधैँ धनात्मक"],
    answerIndex: 0,
    explanation: "धनात्मक र ऋणात्मक अर्ध-चक्र बराबर हुने भएकाले pure sinusoidal AC को पूर्ण चक्रको औसत शून्य हुन्छ।"
  },
  {
    id: "phy-140",
    question: "AC परिपथमा RMS (Root Mean Square) धारा I_rms र शिखर धारा I₀ बीचको सम्बन्ध के हो?",
    options: ["I_rms = I₀ / √2", "I_rms = √2 I₀", "I_rms = I₀²", "I_rms = 2I₀"],
    answerIndex: 0,
    explanation: "Sinusoidal धाराका लागि I_rms = I₀ / √2 ≈ 0.707 I₀ हुन्छ।"
  },
  {
    id: "phy-141",
    question: "विद्युतचुम्बकीय स्पेक्ट्रम (electromagnetic spectrum) मा कुन तरङ्गको तरङ्गदैर्ध्य सबैभन्दा छोटो हुन्छ?",
    options: ["गामा किरण (Gamma rays)", "रेडियो तरङ्ग (Radio waves)", "इन्फ्रारेड", "माइक्रोवेभ"],
    answerIndex: 0,
    explanation: "Gamma rays को wavelength अत्यन्त छोटो र frequency/photon ऊर्जा सबैभन्दा बढी हुन्छ।"
  },
  {
    id: "phy-142",
    question: "विद्युतचुम्बकीय स्पेक्ट्रममा कुन तरङ्गको तरङ्गदैर्ध्य सामान्यतः सबैभन्दा लामो हुन्छ?",
    options: ["रेडियो तरङ्ग (Radio waves)", "एक्स-रे", "पराबैजनी (UV)", "गामा किरण"],
    answerIndex: 0,
    explanation: "Radio waves को wavelength सबैभन्दा लामो र आवृत्ति तुलनात्मक रूपमा कम हुन्छ।"
  },
  {
    id: "phy-143",
    question: "फोटोन (photon) को ऊर्जा E को सूत्र कुन हो?",
    options: ["E = hf = hc/λ", "E = mc", "E = V/I", "E = 1/2 mv"],
    answerIndex: 0,
    explanation: "Planck's relation अनुसार photon ऊर्जा E = hf = hc/λ हुन्छ, जहाँ h Planck's constant हो।"
  },
  {
    id: "phy-144",
    question: "फोटोइलेक्ट्रिक प्रभावमा आपतित प्रकाशको आवृत्ति threshold frequency (f₀) भन्दा कम भए के हुन्छ?",
    options: ["कुनै फोटोइलेक्ट्रोन उत्सर्जित हुँदैन", "धारा अनन्त हुन्छ", "इलेक्ट्रोनको गति प्रकाशको वेग पुग्छ", "आवेश उल्टिन्छ"],
    answerIndex: 0,
    explanation: "धातुको work function (hf₀) भन्दा कम ऊर्जा भएका photon ले electron बाहिर निकाल्न सक्दैनन्।"
  },
  {
    id: "phy-145",
    question: "डी ब्रोइ तरङ्गदैर्ध्य (de Broglie wavelength) को सूत्र कुन हो?",
    options: ["λ = h / p = h / (mv)", "λ = h · p", "λ = p / h", "λ = mv / h"],
    answerIndex: 0,
    explanation: "संवेग p भएको कणको de Broglie wavelength λ = h/p हुन्छ।"
  },
  {
    id: "phy-146",
    question: "हाइड्रोजन परमाणुको बोर मोडेलमा इलेक्ट्रोन तल्लो कक्षबाट माथिल्लो कक्षमा जाँदा के हुन्छ?",
    options: ["ऊर्जा सोस्छ (absorbs energy)", "ऊर्जा गुमाउँछ", "द्रव्यमान घट्छ", "प्रोटोन बन्छ"],
    answerIndex: 0,
    explanation: "Lower energy level बाट higher level मा जान इलेक्ट्रोनले ऊर्जा स्तरको अन्तर बराबर ऊर्जा शोषण गर्छ।"
  },
  {
    id: "phy-147",
    question: "रेडियोधर्मी क्षय (radioactive decay) मा अर्ध-आयु (half-life T₁/₂) भनेको के हो?",
    options: ["अवशिष्ट रेडियोधर्मी नाभिक आधा हुन लाग्ने समय", "पूर्ण क्षय हुने समय", "तापमान बढ्ने समय", "कक्ष घुम्ने समय"],
    answerIndex: 0,
    explanation: "Half-life (T₁/₂ = ln2 / λ) त्यो समय हो जसमा सुरुवाती रेडियोधर्मी परमाणुको आधा संख्या क्षय हुन्छ।"
  },
  {
    id: "phy-148",
    question: "कुन रेडियोधर्मी कणमा सबैभन्दा बढी भेदन क्षमता (penetrating power) हुन्छ?",
    options: ["गामा किरण (γ)", "अल्फा कण (α)", "बिटा कण (β)", "सबैमा समान"],
    answerIndex: 0,
    explanation: "चार्ज नहुने उच्च-ऊर्जा electromagnetic गामा किरणमा α र β कणभन्दा बढी penetrating power हुन्छ।"
  },
  {
    id: "phy-149",
    question: "नाभिकीय विखण्डन (nuclear fission) मा के हुन्छ?",
    options: ["भारी नाभिक विभाजित भई हलुका नाभिक र ऊर्जा निस्कने", "हलुका नाभिक जोडिई भारी बन्ने", "प्रकाश हराउने", "चुम्बक बन्ने"],
    answerIndex: 0,
    explanation: "Fission मा भारी नाभिक (जस्तै U-235) फुटेर साना नाभिक, न्युट्रोन र ऊर्जा मुक्त हुन्छ।"
  },
  {
    id: "phy-150",
    question: "सूर्यमा ऊर्जा उत्पादनको प्रमुख प्रक्रिया कुन मानिन्छ?",
    options: ["नाभिकीय संलयन (nuclear fusion)", "रासायनिक दहन", "घर्षण मात्र", "चुम्बकीय प्रेरण"],
    answerIndex: 0,
    explanation: "सूर्यको केन्द्रमा उच्च ताप र चापमा हाइड्रोजन नाभिकहरू जोडिएर हिलियम बन्ने nuclear fusion बाट ऊर्जा उत्पन्न हुन्छ।"
  },
  {
    id: "phy-151",
    question: "अर्धचालक (semiconductor) मा तापक्रम बढाउँदा सामान्यतः के हुन्छ?",
    options: ["विद्युतीय चालकता बढ्छ (प्रतिरोध घट्छ)", "चालकता शून्य हुन्छ", "प्रतिरोध अनन्त हुन्छ", "रङ हराउँछ"],
    answerIndex: 0,
    explanation: "Intrinsic semiconductor मा तापक्रम बढ्दा thermally generated charge carriers बढ्ने भएकाले चालकता बढ्छ।"
  },
  {
    id: "phy-152",
    question: "n-type अर्धचालक बनाउन शुद्ध अर्धचालकमा कस्तो अशुद्धता (doping) मिलाइन्छ?",
    options: ["पेन्टाभ्यालेन्ट (५ संयोजी, जस्तै phosphorus)", "ट्राइभ्यालेन्ट (३ संयोजी, जस्तै boron)", "निष्क्रिय ग्यास", "नुन"],
    answerIndex: 0,
    explanation: "Group 15 donor तत्व मिलाउँदा अतिरिक्त इलेक्ट्रोन उपलब्ध भई n-type semiconductor बन्छ।"
  },
  {
    id: "phy-153",
    question: "p-type अर्धचालकमा मुख्य बहुसंख्यक आवेश वाहक (majority carriers) कुन हुन्?",
    options: ["होल (holes)", "इलेक्ट्रोन", "न्युट्रोन", "अल्फा कण"],
    answerIndex: 0,
    explanation: "Trivalent acceptor doping बाट p-type मा holes majority charge carriers बन्छन्।"
  },
  {
    id: "phy-154",
    question: "p-n जंक्शन डायोडलाई forward bias मा जोड्दा depletion layer को चौडाइ के हुन्छ?",
    options: ["घट्छ (narrows)", "बढ्छ", "असीमित हुन्छ", "रङ फेरिन्छ"],
    answerIndex: 0,
    explanation: "Forward bias मा बाह्य भोल्टेजले potential barrier घटाई depletion region साँघुरो बनाउँछ।"
  },
  {
    id: "phy-155",
    question: "Rectifier को मुख्य कार्य के हो?",
    options: ["AC लाई DC मा रूपान्तरण गर्ने", "DC लाई AC मा बनाउने", "भोल्टेज शून्य पार्ने", "आवृत्ति बढाउने"],
    answerIndex: 0,
    explanation: "Diode rectifier ले alternating current (AC) लाई unidirectional / direct current (DC) मा रूपान्तरण गर्छ।"
  },
  {
    id: "phy-156",
    question: "लजिक गेटमा 'AND' गेटको आउटपुट १ (HIGH) कहिले हुन्छ?",
    options: ["सबै इनपुट १ (HIGH) हुँदा मात्र", "कुनै एक इनपुट १ भए पुग्ने", "सबै इनपुट ० हुँदा", "घडी चलेको बेला मात्र"],
    answerIndex: 0,
    explanation: "AND gate को boolean expression Y = A · B हो, जुन दुवै इनपुट A=1 र B=1 हुँदा मात्र 1 हुन्छ।"
  },
  {
    id: "phy-157",
    question: "लजिक गेटमा 'OR' गेटको आउटपुट १ (HIGH) कहिले हुन्छ?",
    options: ["कम्तीमा एक इनपुट १ हुँदा", "सबै इनपुट ० हुँदा मात्र", "दुवै ० भए मात्र", "कहिल्यै हुँदैन"],
    answerIndex: 0,
    explanation: "OR gate (Y = A + B) मा कुनै एक वा दुवै इनपुट 1 भए आउटपुट 1 हुन्छ।"
  },
  {
    id: "phy-158",
    question: "NOT gate लाई के पनि भनिन्छ?",
    options: ["इन्भर्टर (Inverter)", "रेक्टिफायर", "एम्प्लिफायर", "ट्रान्सड्युसर"],
    answerIndex: 0,
    explanation: "NOT gate ले इनपुट ० भए १ र १ भए ० उल्ट्याउने भएकाले inverter भनिन्छ।"
  },
  {
    id: "phy-159",
    question: "तापीय प्रसार (thermal expansion) मा र रेखीय प्रसार गुणांक (coefficient of linear expansion α) को एकाइ के हो?",
    options: ["प्रति केल्भिन (K⁻¹) वा °C⁻¹", "जुल (J)", "वाट (W)", "ओम (Ω)"],
    answerIndex: 0,
    explanation: "ΔL = αLΔT बाट α को एकाइ K⁻¹ (वा °C⁻¹) हुन्छ।"
  },
  {
    id: "phy-160",
    question: "पानीको असामान्य व्यवहार (anomalous expansion of water) कुन तापक्रम दायरामा विशेष देखिन्छ?",
    options: ["0°C देखि 4°C सम्म", "80°C देखि 100°C सम्म", "-50°C देखि -20°C सम्म", "500°C देखि 1000°C सम्म"],
    answerIndex: 0,
    explanation: "0°C बाट 4°C सम्म तताउँदा पानीको आयतन घट्दै 4°C मा अधिकतम घनत्व (≈1000 kg/m³) पुग्छ।"
  },
  {
    id: "phy-161",
    question: "विशिष्ट ताप क्षमता (specific heat capacity c) को SI एकाइ के हो?",
    options: ["J / (kg·K)", "N / m", "W / m²", "C / V"],
    answerIndex: 0,
    explanation: "Q = mcΔT बाट c = Q / (mΔT) को एकाइ J/(kg·K) हुन्छ।"
  },
  {
    id: "phy-162",
    question: "गुप्त ताप (latent heat) मा अवस्था परिवर्तन (जस्तै पग्लने वा उम्लिने) हुँदा तापक्रम के हुन्छ?",
    options: ["स्थिर रहन्छ (अवस्था परिवर्तन अवधिभर)", "निरन्तर बढ्छ", "शून्य हुन्छ", "ऋणात्मक हुन्छ"],
    answerIndex: 0,
    explanation: "Phase change का क्रममा दिइएको ताप अन्तर-आणविक बन्धन/ऊर्जा अवस्था बदल्न खर्च हुन्छ र तापक्रम स्थिर रहन्छ।"
  },
  {
    id: "phy-163",
    question: "ताप स्थानान्तरणका तीन विधिमध्ये कुन विधिमा भौतिक माध्यम आवश्यक पर्दैन?",
    options: ["विकिरण (Radiation)", "चालन (Conduction)", "संवहन (Convection)", "सबैमा चाहिन्छ"],
    answerIndex: 0,
    explanation: "Thermal radiation विद्युतचुम्बकीय तरङ्गबाट हुने भएकाले vacuum बाट पनि प्रसारित हुन सक्छ।"
  },
  {
    id: "phy-164",
    question: "सौर विकिरण पृथ्वीसम्म कसरी आइपुग्छ?",
    options: ["विकिरण (radiation) मार्फत", "चालन मात्र", "संवहन मात्र", "ध्वनि तरङ्गबाट"],
    answerIndex: 0,
    explanation: "सूर्य र पृथ्वीबीचको अन्तरिक्षको धेरै भागमा माध्यम नहुने भएकाले सौर्य ऊर्जा radiation बाट आइपुग्छ।"
  },
  {
    id: "phy-165",
    question: "आदर्श ग्यास नियम (Ideal gas law) को मानक समीकरण कुन हो?",
    options: ["PV = nRT", "P + V = RT", "V / T = kP", "P = nRT²"],
    answerIndex: 0,
    explanation: "Ideal gas equation अनुसार PV = nRT (वा PV = Nk_BT) हुन्छ।"
  },
  {
    id: "phy-166",
    question: "अवस्था परिवर्तन बिना हुने समतापीय प्रक्रिया (isothermal process) मा कुन राशि स्थिर रहन्छ?",
    options: ["तापक्रम (Temperature)", "दाब सधैँ", "आयतन सधैँ", "कार्य शून्य"],
    answerIndex: 0,
    explanation: "Isothermal process मा प्रणालीको temperature स्थिर रहन्छ।"
  },
  {
    id: "phy-167",
    question: "रुद्धोष्म प्रक्रिया (adiabatic process) को मुख्य विशेषता के हो?",
    options: ["प्रणाली र परिवेशबीच ताप आदानप्रदान नहुने (Q = 0)", "तापक्रम सधैँ स्थिर", "दाब शून्य", "आयतन स्थिर"],
    answerIndex: 0,
    explanation: "Adiabatic प्रक्रियामा बाहिरी ताप भित्र/बाहिर प्रवाह हुँदैन (Q = 0)।"
  },
  {
    id: "phy-168",
    question: "थर्मोडाइनामिक्सको पहिलो नियम (First law of thermodynamics) केसँग सम्बन्धित छ?",
    options: ["ऊर्जा संरक्षण (ΔU = Q - W)", "एन्ट्रोपी सधैँ घट्ने", "प्रकाशको गति", "आवेश क्वान्टाइजेसन"],
    answerIndex: 0,
    explanation: "First law ले ताप (Q), आन्तरिक ऊर्जा परिवर्तन (ΔU) र कार्य (W) बीच ऊर्जा संरक्षण सम्बन्ध व्यक्त गर्छ।"
  },
  {
    id: "phy-169",
    question: "पास्कलको नियम (Pascal's principle) मुख्यतः कुन क्षेत्रमा उपयोगी हुन्छ?",
    options: ["हाइड्रोलिक प्रेस / ब्रेक जस्ता तरल प्रणाली", "रेडियो प्रसारण", "प्रकाश अपवर्तन", "अर्धचालक"],
    answerIndex: 0,
    explanation: "बन्द तरलमा लगाइएको दाब तरलभरि समान रूपमा प्रसारित हुने सिद्धान्त hydraulic प्रणालीमा प्रयोग हुन्छ।"
  },
  {
    id: "phy-170",
    question: "आर्किमिडिजको सिद्धान्तअनुसार डुबेको वस्तुमा लाग्ने उत्प्लावन बल (buoyant force) के बराबर हुन्छ?",
    options: ["वस्तुले विस्थापित गरेको तरलको तौल बराबर", "वस्तुको घनत्व बराबर", "वायुमण्डलीय चाप बराबर", "शून्य"],
    answerIndex: 0,
    explanation: "Buoyant force = विस्थापित तरलको वजन (ρ_fluid · V_submerged · g) हुन्छ।"
  },
  {
    id: "phy-171",
    question: "बर्नौलीको सिद्धान्त (Bernoulli's principle) तरलको कुन गुणसँग सम्बन्धित छ?",
    options: ["प्रवाहको गति बढ्दा स्थैतिक दाब घट्ने ऊर्जा सन्तुलन", "घनत्व सधैँ अनन्त", "तापक्रम शून्य", "चुम्बकीय क्षेत्र"],
    answerIndex: 0,
    explanation: "Streamline flow मा चाल बढ्दा static pressure घट्ने सम्बन्ध Bernoulli's equation ले दिन्छ।"
  },
  {
    id: "phy-172",
    question: "पृष्ठ तनाव (surface tension) को SI एकाइ के हो?",
    options: ["न्यूटन प्रति मिटर (N/m)", "जुल (J)", "वाट (W)", "पास्कल (Pa)"],
    answerIndex: 0,
    explanation: "Surface tension प्रति एकाइ लम्बाइ बल (N/m) वा प्रति एकाइ क्षेत्रफल ऊर्जा (J/m²) हुन्छ।"
  },
  {
    id: "phy-173",
    question: "सानो पानीको थोपा गोलाकार (spherical) हुनुको एक मुख्य कारण के हो?",
    options: ["पृष्ठ तनावले न्यूनतम सतह क्षेत्रफल खोज्ने प्रवृत्ति", "गुरुत्वाकर्षण शून्य हुने", "विद्युत आवेश", "वाष्पीकरण"],
    answerIndex: 0,
    explanation: "दिएको आयतनका लागि गोलाकार आकृतिको surface area सबैभन्दा कम हुने भएकाले surface tension ले गोलाकार बनाउँछ।"
  },
  {
    id: "phy-174",
    question: "सान्द्रता / चिपचिपापन (viscosity) ले तरलको प्रवाहमा के असर गर्छ?",
    options: ["तहहरूबीचको आन्तरिक घर्षण प्रतिरोध जनाउँछ", "प्रवाह अनन्त बनाउँछ", "घनत्व मेटाउँछ", "तापक्रम रोक्छ"],
    answerIndex: 0,
    explanation: "Viscosity तरलको आन्तरिक घर्षण/प्रवाह प्रतिरोधको माप हो।"
  },
  {
    id: "phy-175",
    question: "केशिकात्व (capillarity) मा पानी साँघुरो नलीमा माथि चढ्न कुन बलको भूमिका हुन्छ?",
    options: ["आसंजन (adhesion), ससंजन (cohesion) र पृष्ठ तनाव", "केवल गुरुत्वाकर्षण", "केवल चुम्बकत्व", "केवल घर्षण"],
    answerIndex: 0,
    explanation: "काँच/नलीसँग पानीको adhesion, पानी-पानीको cohesion र surface tension मिलेर capillary rise हुन्छ।"
  },
  {
    id: "phy-176",
    question: "दाब (pressure) को SI एकाइ के हो?",
    options: ["पास्कल (Pascal / Pa = N/m²)", "जुल (J)", "एम्पियर (A)", "केल्भिन (K)"],
    answerIndex: 0,
    explanation: "Pressure P = F/A को SI एकाइ Pascal (1 Pa = 1 N/m²) हो।"
  },
  {
    id: "phy-177",
    question: "वायुमण्डलीय चाप (atmospheric pressure) नाप्ने यन्त्र कुन हो?",
    options: ["ब्यारोमिटर (Barometer)", "हाइग्रोमिटर", "एनिमोमिटर", "सिस्मोग्राफ"],
    answerIndex: 0,
    explanation: "Barometer ले वायुमण्डलीय चाप नाप्छ।"
  },
  {
    id: "phy-178",
    question: "उचाइ बढ्दै जाँदा वायुमण्डलीय चाप सामान्यतः के हुन्छ?",
    options: ["घट्छ (decreases)", "बढ्छ", "असीमित हुन्छ", "सधैँ एकै रहन्छ"],
    answerIndex: 0,
    explanation: "माथि जाँदा माथिको वायु स्तम्भको तौल र घनत्व कम हुने भएकाले atmospheric pressure घट्छ।"
  },
  {
    id: "phy-179",
    question: "कोणीय संवेग (angular momentum L) को सूत्र कुन हो?",
    options: ["L = Iω (वा r × p)", "L = mv²", "L = F/d", "L = V/R"],
    answerIndex: 0,
    explanation: "Moment of inertia I र angular velocity ω भएको पिण्डको angular momentum L = Iω हुन्छ।"
  },
  {
    id: "phy-180",
    question: "बाह्य टर्क (net external torque) शून्य भए प्रणालीको कुन राशि संरक्षित रहन्छ?",
    options: ["कोणीय संवेग (angular momentum)", "तापक्रम", "विद्युत प्रतिरोध", "तरङ्गदैर्ध्य"],
    answerIndex: 0,
    explanation: "τ_ext = dL/dt = 0 हुँदा angular momentum संरक्षित रहन्छ।"
  },
  {
    id: "phy-181",
    question: "जडत्व आघूर्ण (moment of inertia I) कुन कुरामा निर्भर गर्छ?",
    options: ["पिण्ड, पिण्ड वितरण र घूर्णन अक्ष (axis of rotation)", "सूर्यको दूरी", "हावाको रङ", "ध्वनि आवृत्ति"],
    answerIndex: 0,
    explanation: "I = ∑m_i r_i² भएकाले पिण्ड र अक्षबाटको दूरी/वितरणले moment of inertia तय गर्छ।"
  },
  {
    id: "phy-182",
    question: "समान पिण्ड र समान बाह्य त्रिज्या भएको ठोस सिलिन्डर र खोक्रो सिलिन्डरमध्ये कसको moment of inertia बढी हुन्छ?",
    options: ["खोक्रो सिलिन्डर (hollow cylinder)", "ठोस सिलिन्डर", "दुवैको शून्य", "समान"],
    answerIndex: 0,
    explanation: "खोक्रो सिलिन्डरमा धेरै पिण्ड अक्षबाट अधिकतम दूरी (R) मा रहने भएकाले I = mR² बढी हुन्छ (ठोसको ½mR²)।"
  },
  {
    id: "phy-183",
    question: "गुरुत्वाकर्षण नियताङ्क (gravitational constant G) को SI एकाइ के हो?",
    options: ["N·m²/kg²", "m/s²", "J·s", "C²/(N·m²)"],
    answerIndex: 0,
    explanation: "F = Gm₁m₂/r² बाट G को SI एकाइ N·m²/kg² हो।"
  },
  {
    id: "phy-184",
    question: "पृथ्वीको सतहमा गुरुत्वीय त्वरण (g) को औसत मान कति लिइन्छ?",
    options: ["लगभग 9.8 m/s²", "1.6 m/s²", "3 × 10⁸ m/s", "100 m/s²"],
    answerIndex: 0,
    explanation: "पृथ्वीको सतहमा g ≈ 9.8 m/s² (कहिलेकाहीँ गणना सहजताका लागि 10 m/s² मानिन्छ)।"
  },
  {
    id: "phy-185",
    question: "पृथ्वीको सतहबाट उचाइ बढ्दै जाँदा गुरुत्वीय त्वरण (g) सामान्यतः के हुन्छ?",
    options: ["घट्छ", "बढ्छ", "सधैँ उस्तै", "शून्य नै हुन्छ"],
    answerIndex: 0,
    explanation: "उचाइ (h) बढ्दा केन्द्रबाट दूरी (R + h) बढ्ने भएकाले g = GM/(R+h)² घट्छ।"
  },
  {
    id: "phy-186",
    question: "मुक्ति वेग (escape velocity) भन्नाले के बुझिन्छ?",
    options: ["गुरुत्वाकर्षण पार गरी अन्तरिक्षमा जान चाहिने न्यूनतम वेग", "ध्वनि वेग", "प्रकाश वेग", "घर्षण वेग"],
    answerIndex: 0,
    explanation: "पृथ्वीको गुरुत्वाकर्षण क्षेत्रबाट बाहिर निस्कन चाहिने न्यूनतम वेग v_e = √(2gR) ≈ 11.2 km/s हुन्छ।"
  },
  {
    id: "phy-187",
    question: "भू-स्थिर उपग्रह (geostationary satellite) को परिक्रमा अवधि लगभग कति हुन्छ?",
    options: ["२४ घण्टा (पृथ्वीको घूर्णनसँग मेल खाने)", "१ घण्टा", "३६५ दिन", "१ सेकेन्ड"],
    answerIndex: 0,
    explanation: "Geostationary satellite पृथ्वीको घूर्णन अवधि (लगभग २४ घण्टा) सँगै भूमध्यरेखामाथि परिक्रमा गर्छ।"
  },
  {
    id: "phy-188",
    question: "प्रक्षेप्य गति (projectile motion) मा क्षैतिज वेग घटक (horizontal velocity component) हावाको प्रतिरोध नगण्य हुँदा के रहन्छ?",
    options: ["स्थिर (constant)", "निरन्तर बढ्ने", "शून्य सधैँ", "विपरीत दिशामा"],
    answerIndex: 0,
    explanation: "क्षैतिज दिशामा गुरुत्वाकर्षण वा अन्य बल नलागे v_x = v₀ cosθ स्थिर रहन्छ।"
  },
  {
    id: "phy-189",
    question: "प्रक्षेप्य गतिमा उच्चतम बिन्दु (highest point) मा ऊर्ध्वाधर वेग (vertical velocity) कति हुन्छ?",
    options: ["शून्य (0)", "अधिकतम", "प्रकाशको वेग", "आधा"],
    answerIndex: 0,
    explanation: "माथि जाँदै गरेको ऊर्ध्वाधर वेग घटेर उच्चतम बिन्दुमा क्षणिक रूपमा शून्य हुन्छ।"
  },
  {
    id: "phy-190",
    question: "आवेग (impulse J) के बराबर हुन्छ?",
    options: ["बल × समय (F·Δt) र संवेग परिवर्तन (Δp)", "द्रव्यमान × वेग", "बल / क्षेत्रफल", "शक्ति × समय"],
    answerIndex: 0,
    explanation: "Impulse-momentum theorem अनुसार J = F·Δt = Δp हुन्छ।"
  },
  {
    id: "phy-191",
    question: "प्रत्यास्थ टक्कर (elastic collision) मा कुन कुरा संरक्षित रहन्छ?",
    options: ["कुल संवेग र कुल गतिज ऊर्जा (kinetic energy)", "केवल रङ", "केवल ताप", "केही पनि होइन"],
    answerIndex: 0,
    explanation: "Ideal elastic collision मा प्रणालीको कुल momentum र कुल kinetic energy दुवै संरक्षित रहन्छन्।"
  },
  {
    id: "phy-192",
    question: "अप्रत्यास्थ टक्कर (inelastic collision) मा कुन कुरा सधैँ संरक्षित रहन्छ (बाह्य बल नलागेमा)?",
    options: ["कुल संवेग (total momentum)", "गतिज ऊर्जा सधैँ", "तापक्रम सधैँ", "घर्षण बल"],
    answerIndex: 0,
    explanation: "Net external force शून्य हुँदा inelastic collision मा पनि momentum संरक्षित हुन्छ, तर केही kinetic energy अन्य रूप (ताप, ध्वनि, विकृति) मा बदलिन्छ।"
  },
  {
    id: "phy-193",
    question: "स्थैतिक घर्षण (static friction) को अधिकतम मान (limiting friction) अभिलम्ब प्रतिक्रिया (normal force N) सँग कसरी जोडिन्छ?",
    options: ["f_max = μ_s N", "f_max = μ_s / N", "f_max = N²", "f_max = 0"],
    answerIndex: 0,
    explanation: "Limiting static friction अभिलम्ब प्रतिक्रिया N र घर्षण गुणांक μ_s को गुणनफल f_max = μ_s N हुन्छ।"
  },
  {
    id: "phy-194",
    question: "हुकको नियम (Hooke's law) प्रत्यास्थ सीमाभित्र तनाव (stress) र विकृति (strain) बीच के सम्बन्ध देखाउँछ?",
    options: ["समानुपातिक सम्बन्ध (Stress ∝ Strain)", "वर्ग सम्बन्ध", "व्युत्क्रमानुपातिक", "कुनै सम्बन्ध छैन"],
    answerIndex: 0,
    explanation: "Elastic limit भित्र stress, strain को समानुपातिक हुन्छ (Stress = E × Strain)।"
  },
  {
    id: "phy-195",
    question: "यङ्गको प्रत्यास्थता मापाङ्क (Young's modulus Y) को SI एकाइ के हो?",
    options: ["पास्कल (Pa = N/m²)", "जुल (J)", "वाट (W)", "ओम (Ω)"],
    answerIndex: 0,
    explanation: "Strain एकाइविहीन अनुपात भएकाले Young's modulus को SI एकाइ stress सरह Pascal (N/m²) हुन्छ।"
  },
  {
    id: "phy-196",
    question: "सुपरकन्डक्टिभिटी (superconductivity) मा पदार्थको विद्युतीय प्रतिरोध के हुन्छ?",
    options: ["क्रान्तिक तापक्रम (critical temperature) भन्दा तल लगभग शून्य हुन्छ", "अनन्त हुन्छ", "१०० गुणाले बढ्छ", "आवृत्ति बढ्छ"],
    answerIndex: 0,
    explanation: "Superconductor लाई critical temperature भन्दा चिसो पार्दा विद्युतीय प्रतिरोध शून्य तहमा झर्छ।"
  },
  {
    id: "phy-197",
    question: "लेजर (LASER) प्रकाशको एक प्रमुख गुण कुन हो?",
    options: ["एकवर्णी (monochromatic), कलाबद्ध (coherent) र दिशात्मक किरण", "अव्यवस्थित सेतो किरण", "ध्वनि तरङ्ग", "चुम्बकीय कण"],
    answerIndex: 0,
    explanation: "Laser प्रकाश सामान्यतः coherent, monochromatic र उच्च directional हुन्छ।"
  },
  {
    id: "phy-198",
    question: "एक्स-रे (X-rays) मुख्यतः कसरी उत्पन्न गरिन्छ?",
    options: ["तीव्र गतिमा आएका इलेक्ट्रोनलाई धातुको लक्ष्यमा ठोक्काएर", "सूर्यको प्रकाश तानेर", "पानी उमाल्दा", "चन्द्रमाबाट"],
    answerIndex: 0,
    explanation: "X-ray tube मा उच्च गतिमा त्वरित इलेक्ट्रोन target धातुमा रोकिँदा bremsstrahlung र characteristic X-rays उत्पन्न हुन्छन्।"
  },
  {
    id: "phy-199",
    question: "गुरुत्वाकर्षण तरङ्ग (gravitational waves) को अस्तित्व पहिलो पटक कुन सिद्धान्तले भविष्यवाणी गरेको थियो?",
    options: ["सामान्य सापेक्षतावाद (General Relativity)", "ओमको नियम", "पास्कलको नियम", "हुकको नियम"],
    answerIndex: 0,
    explanation: "अल्बर्ट आइन्स्टाइनले सन् १९१६ मा General Relativity बाट spacetime मा फैलिने gravitational waves को भविष्यवाणी गरे।"
  },
  {
    id: "phy-200",
    question: "भौतिकशास्त्रमा 'मापन' (measurement) को आधारभूत आवश्यकता के हो?",
    options: ["मानक एकाइ (standard unit) र तुलनात्मक पद्धति", "अनुमान मात्र", "रङ परिवर्तन", "तापक्रम शून्य"],
    answerIndex: 0,
    explanation: "भौतिक राशिको परिमाण व्यक्त गर्न परिभाषित standard unit सँग तुलना गर्नु आवश्यक हुन्छ।"
  }
];
