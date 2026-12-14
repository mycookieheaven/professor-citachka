/**
 * Cited readings for Chemistry and Statistics.
 *
 * The two newest departments reason from established science rather than from studies,
 * so their readings are textbook chapters and standards documents instead of journal
 * articles. Every URL below was fetched and confirmed to return 200 before it was
 * written here, and each note says which part to read and why it strengthens the lesson.
 *
 * Kept in this file rather than in each lesson so a broken link can be repaired in one
 * place, and so the lesson files stay readable.
 */
export type CitedReading = { title: string; url: string; note: string };

export const courseReadings: Record<string, CitedReading[]> = {
 "chemistry/01": [
  {title: "OpenStax Chemistry 2e, 2.1: Early Ideas in Atomic Theory", url: "https://openstax.org/books/chemistry-2e/pages/2-1-early-ideas-in-atomic-theory", note: "Read the atomic theory section for how the proton count became the defining property of an element, then compare with section 2.5 on the periodic table."},
  {title: "OpenStax Chemistry 2e, 2.5: The Periodic Table", url: "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table", note: "Use the groups and periods diagrams to see which column fixes the outer electron count, the basis of this lesson's prediction."},
 ],
 "chemistry/02": [
  {title: "OpenStax Chemistry 2e, 2.3: Atomic Structure and Symbolism", url: "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism", note: "Read the discussion of isotopes and mass number, then the worked examples converting isotope abundances into an average atomic mass."},
  {title: "NIST, Weights and Measures: the SI base units", url: "https://www.nist.gov/pml/owm", note: "The kilogram and the mole paragraphs show how mass and amount of substance became defined quantities rather than laboratory conventions."},
 ],
 "chemistry/03": [
  {title: "OpenStax Chemistry 2e, 7.1: Ionic Bonding", url: "https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding", note: "Read the electron transfer account and the worked formulas, where the requirement of electrical neutrality produces the subscripts."},
  {title: "OpenStax Chemistry 2e, 2.6: Ionic and Molecular Compounds", url: "https://openstax.org/books/chemistry-2e/pages/2-6-molecular-and-ionic-compounds", note: "The section distinguishes ionic from molecular compounds and shows why a formula unit for an ionic solid is a ratio, not a molecule."},
 ],
 "chemistry/04": [
  {title: "OpenStax Chemistry 2e, 7.2: Covalent Bonding", url: "https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding", note: "Read the account of shared electron pairs and bond polarity, including the electronegativity values used to judge an unequal share."},
  {title: "OpenStax Chemistry 2e, 7.6: Molecular Structure and Polarity", url: "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity", note: "The geometry section explains why water is bent and carbon dioxide is linear, which is the whole of this lesson's polarity argument."},
 ],
 "chemistry/05": [
  {title: "OpenStax Chemistry 2e, 3.1: Formula Mass and the Mole Concept", url: "https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept", note: "Read the definition of the mole and the worked conversions between mass, moles and number of particles."},
  {title: "OpenStax Chemistry 2e, 1.4: Measurements", url: "https://openstax.org/books/chemistry-2e/pages/1-4-measurements", note: "The measurement section shows how a laboratory quantity is reported with units and precision, which is what a mole calculation depends on."},
 ],
 "chemistry/06": [
  {title: "OpenStax Chemistry 2e, 3.1: Formula Mass and the Mole Concept", url: "https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept", note: "Work through the examples that sum atomic masses over a formula, including the ones with bracketed groups."},
  {title: "OpenStax Chemistry 2e, 1.5: Measurement Uncertainty, Accuracy, and Precision", url: "https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision", note: "The section on significant figures explains why a molar mass is quoted to the precision its inputs allow."},
 ],
 "chemistry/07": [
  {title: "OpenStax Chemistry 2e, 4.1: Writing and Balancing Chemical Equations", url: "https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations", note: "Read the balancing worked examples and note that only coefficients change, never a subscript inside a formula."},
  {title: "OpenStax Chemistry 2e, 4.2: Classifying Chemical Reactions", url: "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions", note: "The reaction classes give context for why a particular equation balances the way it does."},
 ],
 "chemistry/08": [
  {title: "OpenStax Chemistry 2e, 4.3: Reaction Stoichiometry", url: "https://openstax.org/books/chemistry-2e/pages/4-3-reaction-stoichiometry", note: "Read the mole ratio method and the worked problems that convert between reactants and products through the coefficients."},
  {title: "OpenStax Chemistry 2e, 4.4: Reaction Yields", url: "https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields", note: "The limiting reagent and percentage yield sections are the practical form of this lesson's calculation."},
 ],
 "chemistry/09": [
  {title: "OpenStax Chemistry 2e, 3.3: Molarity", url: "https://openstax.org/books/chemistry-2e/pages/3-3-molarity", note: "Read the definition and the worked dilution examples, where concentration times volume is held constant."},
  {title: "OpenStax Chemistry 2e, 11.1: The Dissolution Process", url: "https://openstax.org/books/chemistry-2e/pages/11-1-the-dissolution-process", note: "The dissolution section explains why making the volume up matters rather than adding a volume of solvent."},
 ],
 "chemistry/10": [
  {title: "OpenStax Chemistry 2e, 14.1: Bronsted-Lowry Acids and Bases", url: "https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases", note: "Read the proton transfer definitions and the distinction between strong and weak dissociation."},
  {title: "OpenStax Chemistry 2e, 14.2: pH and pOH", url: "https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh", note: "The logarithmic definition and the worked conversions show why one pH unit is a tenfold change in concentration."},
 ],
 "chemistry/11": [
  {title: "OpenStax Chemistry 2e, 20.1: Hydrocarbons", url: "https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons", note: "Read the skeletal structure conventions and count the implied hydrogens at each line end and junction."},
  {title: "OpenStax Chemistry 2e, 8.2: Hybrid Atomic Orbitals", url: "https://openstax.org/books/chemistry-2e/pages/8-2-hybrid-atomic-orbitals", note: "The hybridisation section explains why carbon accommodates four bonds in a tetrahedral arrangement."},
 ],
 "chemistry/12": [
  {title: "OpenStax Chemistry 2e, 20.1: Hydrocarbons", url: "https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons", note: "The alkane and alkene naming rules and the position numbering examples are the direct source for this lesson."},
  {title: "OpenStax Chemistry 2e, 2.7: Chemical Nomenclature", url: "https://openstax.org/books/chemistry-2e/pages/2-7-chemical-nomenclature", note: "Read the systematic naming conventions for organic compounds and how a suffix records the bond type."},
 ],
 "chemistry/13": [
  {title: "OpenStax Chemistry 2e, 20.2: Alcohols and Ethers", url: "https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers", note: "Read the hydroxyl group discussion and the naming examples that end in ol."},
  {title: "OpenStax Chemistry 2e, 20.3: Aldehydes, Ketones, Carboxylic Acids, and Esters", url: "https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters", note: "The carbonyl and carboxyl sections show why position and neighbouring atoms change a molecule's acidity."},
 ],
 "chemistry/14": [
  {title: "OpenStax Chemistry 2e, 8.2: Hybrid Atomic Orbitals", url: "https://openstax.org/books/chemistry-2e/pages/8-2-hybrid-atomic-orbitals", note: "The geometry section explains how four different groups around one carbon produce two mirror image arrangements."},
  {title: "OpenStax Chemistry 2e, 20.1: Hydrocarbons", url: "https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons", note: "Read the isomer examples, where the same formula describes a straight chain and a branched molecule."},
 ],
 "chemistry/15": [
  {title: "OpenStax Chemistry 2e, 10.1: Intermolecular Forces", url: "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces", note: "Read the dispersion, dipole and hydrogen bonding sections, which explain why polar and nonpolar substances separate."},
  {title: "OpenStax Chemistry 2e, 11.3: Solubility", url: "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", note: "The solubility section gives the like dissolves like rule with worked predictions you can check against this lesson."},
 ],
 "chemistry/16": [
  {title: "OpenStax Chemistry 2e, 12.2: Factors Affecting Reaction Rates", url: "https://openstax.org/books/chemistry-2e/pages/12-2-factors-affecting-reaction-rates", note: "Read the concentration, temperature and surface area sections, each of which changes the frequency of successful collisions."},
  {title: "OpenStax Chemistry 2e, 12.7: Catalysis", url: "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis", note: "The catalysis section covers homogeneous, heterogeneous and enzyme catalysis with the barrier lowering made explicit."},
 ],
 "chemistry/17": [
  {title: "OpenStax Chemistry 2e, 13.1: Chemical Equilibria", url: "https://openstax.org/books/chemistry-2e/pages/13-1-chemical-equilibria", note: "Read the dynamic equilibrium account and the demonstration that both directions continue at equal rates."},
  {title: "OpenStax Chemistry 2e, 13.2: Equilibrium Constants", url: "https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants", note: "The constant section shows why the ratio is fixed at a given temperature while the amounts are not."},
 ],
 "chemistry/18": [
  {title: "OpenStax Chemistry 2e, 14.6: Buffers", url: "https://openstax.org/books/chemistry-2e/pages/14-6-buffers", note: "Read the buffer composition and the worked pH calculations for a weak acid with its conjugate base."},
  {title: "OpenStax Anatomy and Physiology 2e, 26.4: Acid-Base Balance", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/26-4-acid-base-balance", note: "The physiological section applies the same buffer pair to blood, including respiratory and renal compensation."},
 ],
 "chemistry/19": [
  {title: "OpenStax Chemistry 2e, 20.3: Aldehydes, Ketones, Carboxylic Acids, and Esters", url: "https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters", note: "Read the section on structure and isomerism, where the same formula appears as different molecules."},
  {title: "OpenStax Chemistry 2e, 8.2: Hybrid Atomic Orbitals", url: "https://openstax.org/books/chemistry-2e/pages/8-2-hybrid-atomic-orbitals", note: "The tetrahedral geometry section is the basis for a carbon with four different groups having two mirror forms."},
 ],
 "chemistry/20": [
  {title: "OpenStax Chemistry 2e, 1.4: Measurements", url: "https://openstax.org/books/chemistry-2e/pages/1-4-measurements", note: "Read the laboratory measurement and handling sections, then use section 1.5 for the precision language a safety sheet relies on."},
  {title: "NIST, Weights and Measures: the SI base units", url: "https://www.nist.gov/pml/owm", note: "The units page is the reference behind every quantity a procedure states, including concentration and mass."},
 ],
 "chemistry/21": [
  {title: "OpenStax Chemistry 2e, 5.1: Energy Basics", url: "https://openstax.org/books/chemistry-2e/pages/5-1-energy-basics", note: "Read the definitions of system, surroundings and enthalpy change, and the sign convention examples."},
  {title: "OpenStax Chemistry 2e, 5.3: Enthalpy", url: "https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy", note: "The enthalpy section works through exothermic and endothermic examples with thermochemical equations."},
 ],
 "chemistry/22": [
  {title: "OpenStax Chemistry 2e, 5.2: Calorimetry", url: "https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry", note: "Read the worked calorimetry problems, including the one where the mass heated is the solution rather than the solute."},
  {title: "OpenStax Chemistry 2e, 5.3: Enthalpy", url: "https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy", note: "The section on Hess's law and standard enthalpies of formation is the basis for combining known values."},
 ],
 "chemistry/23": [
  {title: "OpenStax Chemistry 2e, 16.2: Entropy", url: "https://openstax.org/books/chemistry-2e/pages/16-2-entropy", note: "Read the entropy definitions and the examples where a system becomes more disordered yet the surroundings pay for it."},
  {title: "OpenStax Chemistry 2e, 10.3: Phase Transitions", url: "https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions", note: "Melting and vaporisation are the clearest cases of an entropy increase with a heat cost, at a temperature threshold."},
 ],
 "chemistry/24": [
  {title: "OpenStax Chemistry 2e, 16.1: Spontaneity", url: "https://openstax.org/books/chemistry-2e/pages/16-1-spontaneity", note: "Read the spontaneity criterion and the temperature dependence of a process with opposing enthalpy and entropy terms."},
  {title: "OpenStax Chemistry 2e, 16.4: Free Energy", url: "https://openstax.org/books/chemistry-2e/pages/16-4-free-energy", note: "The free energy section derives the sign rule and works through all four combinations of enthalpy and entropy signs."},
 ],
 "chemistry/25": [
  {title: "OpenStax Chemistry 2e, 12.1: Chemical Reaction Rates", url: "https://openstax.org/books/chemistry-2e/pages/12-1-chemical-reaction-rates", note: "Read how rate is measured and expressed, then note that the exponents come from experiment rather than the equation."},
  {title: "OpenStax Chemistry 2e, 12.3: Rate Laws", url: "https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws", note: "The rate law section works through determining orders from initial rate data, which is exactly the skill in this lesson."},
 ],
 "chemistry/26": [
  {title: "OpenStax Chemistry 2e, 12.5: Collision Theory", url: "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory", note: "Read the energy distribution argument and the activation energy diagrams, where a small barrier change has a large rate effect."},
  {title: "OpenStax Chemistry 2e, 12.7: Catalysis", url: "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis", note: "The catalysis section shows the barrier lowering that enzymes achieve, and why a catalyst is not consumed."},
 ],
 "chemistry/27": [
  {title: "OpenStax Chemistry 2e, 13.2: Equilibrium Constants", url: "https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants", note: "Read the constant expressions and the comparison of large and small constants, plus the note that only temperature changes it."},
  {title: "OpenStax Chemistry 2e, 13.1: Chemical Equilibria", url: "https://openstax.org/books/chemistry-2e/pages/13-1-chemical-equilibria", note: "The introductory section establishes that equilibrium is a balance of rates rather than a stopped reaction."},
 ],
 "chemistry/28": [
  {title: "OpenStax Chemistry 2e, 13.4: Equilibrium Calculations", url: "https://openstax.org/books/chemistry-2e/pages/13-4-equilibrium-calculations", note: "Read the ICE table method and the worked problems where a small change allows the quadratic to be simplified."},
  {title: "OpenStax Chemistry 2e, 14.3: Relative Strengths of Acids and Bases", url: "https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases", note: "The acid dissociation examples apply the same table method with a hydrogen ion concentration as the unknown."},
 ],
 "chemistry/29": [
  {title: "OpenStax Chemistry 2e, 15.1: Precipitation and Dissolution", url: "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution", note: "Read the solubility product definition and the worked problems, including the common ion effect."},
  {title: "OpenStax Chemistry 2e, 11.3: Solubility", url: "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", note: "The solubility section gives the qualitative version, and the constants here make it quantitative."},
 ],
 "chemistry/30": [
  {title: "OpenStax Chemistry 2e, 14.3: Relative Strengths of Acids and Bases", url: "https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases", note: "Read the acid strength table and the explanation that half dissociation occurs at the acid's own dissociation constant."},
  {title: "OpenStax Chemistry 2e, 14.6: Buffers", url: "https://openstax.org/books/chemistry-2e/pages/14-6-buffers", note: "The buffer section shows how a buffer is designed around a chosen acid strength, and the titration curves show the resulting plateau."},
 ],
 "chemistry/31": [
  {title: "OpenStax Chemistry 2e, 17.1: Review of Redox Chemistry", url: "https://openstax.org/books/chemistry-2e/pages/17-1-review-of-redox-chemistry", note: "Read the oxidation state rules and the worked examples assigning states in compounds with no oxygen present."},
  {title: "OpenStax Chemistry 2e, 4.2: Classifying Chemical Reactions", url: "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions", note: "The classification section places redox alongside precipitation and acid base, which sharpens what makes it different."},
 ],
 "chemistry/32": [
  {title: "OpenStax Chemistry 2e, 17.2: Galvanic Cells", url: "https://openstax.org/books/chemistry-2e/pages/17-2-galvanic-cells", note: "Read the cell diagram conventions and the identification of anode and cathode by the reaction that occurs there."},
  {title: "OpenStax Chemistry 2e, 17.4: Potential, Free Energy, and Equilibrium", url: "https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium", note: "The potential section connects cell voltage to free energy, which is why a cell has a measurable driving force."},
 ],
 "chemistry/33": [
  {title: "OpenStax Chemistry 2e, 17.7: Electrolysis", url: "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis", note: "Read the electrolysis section, where electrical work drives a non-spontaneous reaction, the mirror of a battery."},
  {title: "OpenStax Chemistry 2e, 17.2: Galvanic Cells", url: "https://openstax.org/books/chemistry-2e/pages/17-2-galvanic-cells", note: "The galvanic cell section is the reference case for the anode and cathode definitions used in both kinds of cell."},
 ],
 "chemistry/34": [
  {title: "OpenStax Chemistry 2e, 4.5: Quantitative Chemical Analysis", url: "https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis", note: "Read the titration worked examples and the reasoning that combines a measured volume with a molar ratio."},
  {title: "OpenStax Chemistry 2e, 4.3: Reaction Stoichiometry", url: "https://openstax.org/books/chemistry-2e/pages/4-3-reaction-stoichiometry", note: "The stoichiometry section is where the mole ratio that a titration relies on is established."},
 ],
 "chemistry/35": [
  {title: "OpenStax Chemistry 2e, 4.5: Quantitative Chemical Analysis", url: "https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis", note: "The titration and gravimetric analysis sections show how a measured quantity becomes a concentration, the same logic as a calibration."},
  {title: "OpenStax Chemistry 2e, 1.5: Measurement Uncertainty, Accuracy, and Precision", url: "https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision", note: "The section on precision explains why a reading outside a calibrated range cannot be trusted."},
 ],
 "chemistry/36": [
  {title: "OpenStax Chemistry 2e, 11.3: Solubility", url: "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", note: "Read how solutes distribute between phases, the partitioning idea that chromatography uses."},
  {title: "OpenStax Chemistry 2e, 10.1: Intermolecular Forces", url: "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces", note: "The forces section explains why one compound clings to a stationary phase while another travels with the solvent."},
 ],
 "chemistry/37": [
  {title: "OpenStax Chemistry 2e, 1.5: Measurement Uncertainty, Accuracy, and Precision", url: "https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision", note: "Read the accuracy and precision distinction and the significant figure rules, then the worked rounding examples."},
  {title: "OpenStax Chemistry 2e, 1.4: Measurements", url: "https://openstax.org/books/chemistry-2e/pages/1-4-measurements", note: "The measurement section establishes how a value is expressed with units and an uncertainty, which is what a method comparison assumes."},
 ],
 "chemistry/38": [
  {title: "NIST, Weights and Measures: the SI base units", url: "https://www.nist.gov/pml/owm", note: "The units reference defines the mole, the kilogram and the litre, which are the factors behind every clinical calculation here."},
  {title: "OpenStax Chemistry 2e, 1.4: Measurements", url: "https://openstax.org/books/chemistry-2e/pages/1-4-measurements", note: "The section on unit conversion and dimensional reasoning is the method this lesson asks you to trust."},
 ],
 "chemistry/39": [
  {title: "OpenStax Chemistry 2e, 11.2: Electrolytes", url: "https://openstax.org/books/chemistry-2e/pages/11-2-electrolytes", note: "Read the electrolyte section for what dissolved ions do, which is the chemistry behind purified water grades."},
  {title: "OpenStax Chemistry 2e, 12.5: Collision Theory", url: "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory", note: "The collision section explains why moist heat and chemical agents work by disrupting protein structure rather than by pressure."},
 ],
 "chemistry/40": [
  {title: "OpenStax Chemistry 2e, 1.4: Measurements", url: "https://openstax.org/books/chemistry-2e/pages/1-4-measurements", note: "Read the laboratory measurement section as a model of a written procedure: what is measured, with what, and to what precision."},
  {title: "OpenStax Chemistry 2e, 4.5: Quantitative Chemical Analysis", url: "https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis", note: "The analysis section shows how an acceptance criterion is built into a method rather than added afterwards."},
 ],
 "chemistry/41": [
  {title: "OpenStax Anatomy and Physiology 2e, 2.5: Organic Compounds Essential to Human Functioning", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-5-organic-compounds-essential-to-human-functioning", note: "Read the carbohydrate section for the glycosidic linkage and how chain branching changes digestibility."},
  {title: "OpenStax Chemistry 2e, 20.2: Alcohols and Ethers", url: "https://openstax.org/books/chemistry-2e/pages/20-2-alcohols-and-ethers", note: "The alcohol and ether chemistry shows the hydroxyl groups that condensation reactions use to join sugar units."},
 ],
 "chemistry/42": [
  {title: "OpenStax Anatomy and Physiology 2e, 2.5: Organic Compounds Essential to Human Functioning", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-5-organic-compounds-essential-to-human-functioning", note: "Read the protein section on amino acid structure and the peptide bond, including the charge at body pH."},
  {title: "OpenStax Chemistry 2e, 20.4: Amines and Amides", url: "https://openstax.org/books/chemistry-2e/pages/20-4-amines-and-amides", note: "The amide section is the chemistry of the peptide bond itself, including why the bond is planar."},
 ],
 "chemistry/43": [
  {title: "OpenStax Anatomy and Physiology 2e, 2.5: Organic Compounds Essential to Human Functioning", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-5-organic-compounds-essential-to-human-functioning", note: "Read the levels of protein structure and the denaturation discussion, which is the physiological version of this lesson."},
  {title: "OpenStax Chemistry 2e, 10.1: Intermolecular Forces", url: "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces", note: "The forces section supplies the weak interactions that hold a folded protein together and fail on heating."},
 ],
 "chemistry/44": [
  {title: "OpenStax Chemistry 2e, 12.7: Catalysis", url: "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis", note: "Read the enzyme catalysis part for the active site and the specificity that makes an inhibitor possible."},
  {title: "OpenStax Chemistry 2e, 12.3: Rate Laws", url: "https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws", note: "The rate law section explains the saturation behaviour behind a maximum rate and the constant at half maximum."},
 ],
 "chemistry/45": [
  {title: "OpenStax Anatomy and Physiology 2e, 2.5: Organic Compounds Essential to Human Functioning", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-5-organic-compounds-essential-to-human-functioning", note: "Read the lipid section on phospholipids and the plasma membrane, the biological form of the bilayer argument."},
  {title: "OpenStax Chemistry 2e, 10.1: Intermolecular Forces", url: "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces", note: "The hydrophobic effect is an entropy effect in water, which the forces section sets up."},
 ],
 "chemistry/46": [
  {title: "OpenStax Anatomy and Physiology 2e, 2.5: Organic Compounds Essential to Human Functioning", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-5-organic-compounds-essential-to-human-functioning", note: "Read the nucleic acid section on nucleotides, base pairing and the sugar phosphate backbone."},
  {title: "OpenStax Chemistry 2e, 20.4: Amines and Amides", url: "https://openstax.org/books/chemistry-2e/pages/20-4-amines-and-amides", note: "The nitrogen chemistry here explains the hydrogen bonding patterns that make base pairing specific."},
 ],
 "chemistry/47": [
  {title: "OpenStax Chemistry 2e, 16.4: Free Energy", url: "https://openstax.org/books/chemistry-2e/pages/16-4-free-energy", note: "Read the coupling discussion, where a favourable step pays for an unfavourable one through a shared intermediate."},
  {title: "OpenStax Chemistry 2e, 5.3: Enthalpy", url: "https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy", note: "The enthalpy section establishes what a phosphate transfer releases, which is the currency this lesson describes."},
 ],
 "chemistry/48": [
  {title: "OpenStax Anatomy and Physiology 2e, 2.5: Organic Compounds Essential to Human Functioning", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-5-organic-compounds-essential-to-human-functioning", note: "Read the carbohydrate metabolism section for where glycolysis sits and what it yields without oxygen."},
  {title: "OpenStax Chemistry 2e, 16.4: Free Energy", url: "https://openstax.org/books/chemistry-2e/pages/16-4-free-energy", note: "The free energy section explains why a pathway runs in instalments rather than in one release."},
 ],
 "chemistry/49": [
  {title: "OpenStax Chemistry 2e, 16.4: Free Energy", url: "https://openstax.org/books/chemistry-2e/pages/16-4-free-energy", note: "Read the section on energy capture in steps, which is the thermodynamic argument for a chain of small reactions."},
  {title: "OpenStax Chemistry 2e, 17.4: Potential, Free Energy, and Equilibrium", url: "https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium", note: "The electron transfer and potential section is the chemistry behind a chain of electron carriers."},
 ],
 "chemistry/50": [
  {title: "OpenStax Anatomy and Physiology 2e, 2.4: Inorganic Compounds Essential to Human Functioning", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-4-inorganic-compounds-essential-to-human-functioning", note: "Read the section on minerals and their roles as cofactors, which is this lesson applied to a body."},
  {title: "OpenStax Chemistry 2e, 12.7: Catalysis", url: "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis", note: "The catalysis section explains why a small quantity of a recycled cofactor can support a large amount of reaction."},
 ],
 "chemistry/51": [
  {title: "OpenStax Anatomy and Physiology 2e, 26.4: Acid-Base Balance", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/26-4-acid-base-balance", note: "Read the blood gas and compensation sections, which turn the three numbers of a gas report into a pattern."},
  {title: "OpenStax Chemistry 2e, 14.6: Buffers", url: "https://openstax.org/books/chemistry-2e/pages/14-6-buffers", note: "The buffer chemistry is the mechanism behind a gas report, including why the ratio rather than the amount sets pH."},
 ],
 "chemistry/52": [
  {title: "OpenStax Anatomy and Physiology 2e, 2.4: Inorganic Compounds Essential to Human Functioning", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-4-inorganic-compounds-essential-to-human-functioning", note: "Read the electrolyte sections on sodium, potassium and water distribution between compartments."},
  {title: "OpenStax Chemistry 2e, 11.4: Colligative Properties", url: "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties", note: "The colligative section explains osmolality as a count of particles rather than a mass, which is the clinical point."},
 ],
 "chemistry/53": [
  {title: "OpenStax Chemistry 2e, 14.2: pH and pOH", url: "https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh", note: "Read the pH definition and the worked calculations, then apply the same reasoning to a drug's charged fraction."},
  {title: "OpenStax Chemistry 2e, 11.3: Solubility", url: "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", note: "The solubility section explains why the uncharged form crosses a membrane while the charged form does not."},
 ],
 "chemistry/54": [
  {title: "OpenStax Chemistry 2e, 20.3: Aldehydes, Ketones, Carboxylic Acids, and Esters", url: "https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters", note: "Read the section on forming and breaking these groups, the chemistry a phase one oxidation uses."},
  {title: "OpenStax Chemistry 2e, 12.7: Catalysis", url: "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis", note: "The enzyme catalysis section explains why a shared metabolic enzyme makes two drugs compete."},
 ],
 "chemistry/55": [
  {title: "OpenStax Chemistry 2e, 11.4: Colligative Properties", url: "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties", note: "Read the section on particles and water movement, then apply it to what the kidney reabsorbs."},
  {title: "OpenStax Chemistry 2e, 14.3: Relative Strengths of Acids and Bases", url: "https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases", note: "The acid strength table is what decides how much of a drug is charged at a given urine pH."},
 ],
 "chemistry/56": [
  {title: "OpenStax Chemistry 2e, 15.2: Lewis Acids and Bases", url: "https://openstax.org/books/chemistry-2e/pages/15-2-lewis-acids-and-bases", note: "Read the Lewis section for how electron pair acceptance binds a metal or a molecule, the basis of an antidote."},
  {title: "OpenStax Chemistry 2e, 17.1: Review of Redox Chemistry", url: "https://openstax.org/books/chemistry-2e/pages/17-1-review-of-redox-chemistry", note: "The redox section explains why a poison that interrupts electron transfer acts within minutes."},
 ],
 "chemistry/57": [
  {title: "OpenStax Chemistry 2e, 12.5: Collision Theory", url: "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory", note: "Read the protein denaturation and temperature sections, the mechanism behind alcohols and moist heat."},
  {title: "OpenStax Chemistry 2e, 20.3: Aldehydes, Ketones, Carboxylic Acids, and Esters", url: "https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters", note: "The functional group chemistry shows which groups an oxidising disinfectant attacks."},
 ],
 "chemistry/58": [
  {title: "OpenStax Chemistry 2e, 20.4: Amines and Amides", url: "https://openstax.org/books/chemistry-2e/pages/20-4-amines-and-amides", note: "Read the nitrogen chemistry, which is the part of a cell wall and ribosome that many antibiotics target."},
  {title: "OpenStax Chemistry 2e, 12.7: Catalysis", url: "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis", note: "The enzyme section explains why an antibiotic that blocks one bacterial enzyme can spare the host's version."},
 ],
 "chemistry/59": [
  {title: "OpenStax Chemistry 2e, 1.5: Measurement Uncertainty, Accuracy, and Precision", url: "https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision", note: "Read the accuracy and precision section and the control logic that a reference interval depends on."},
  {title: "OpenStax Chemistry 2e, 1.4: Measurements", url: "https://openstax.org/books/chemistry-2e/pages/1-4-measurements", note: "The measurement section shows how a method states what it measures, which is what makes a control meaningful."},
 ],
 "chemistry/60": [
  {title: "OpenStax Chemistry 2e, 1.4: Measurements", url: "https://openstax.org/books/chemistry-2e/pages/1-4-measurements", note: "Read the measurement section as the standard a written procedure must meet: units, precision and a stated method."},
  {title: "OpenStax Chemistry 2e, 4.5: Quantitative Chemical Analysis", url: "https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis", note: "The analysis section shows the acceptance criteria that an audited procedure should already contain."},
 ],
 "statistics/01": [
  {title: "OpenStax Introductory Statistics 2e, 1.1: Definitions of Statistics, Probability, and Key Terms", url: "https://openstax.org/books/introductory-statistics-2e/pages/1-1-definitions-of-statistics-probability-and-key-terms", note: "Read the definitions of population, sample, variable and data type, which is where this lesson's scale distinctions begin."},
  {title: "OpenStax Introductory Statistics 2e, 1.2: Data, Sampling, and Variation in Data and Sampling", url: "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling", note: "The section on data types and sampling variation shows why a count and an average are not interchangeable summaries."},
 ],
 "statistics/02": [
  {title: "OpenStax Introductory Statistics 2e, 2.3: Measures of the Location of the Data", url: "https://openstax.org/books/introductory-statistics-2e/pages/2-3-measures-of-the-location-of-the-data", note: "Read the median and percentile definitions, then the worked examples locating the middle value in an ordered list."},
  {title: "NIST/SEMATECH e-Handbook, Measures of Location", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm", note: "The handbook entry defines mean, median and trimmed alternatives, and shows how a single extreme value moves each."},
 ],
 "statistics/03": [
  {title: "OpenStax Introductory Statistics 2e, 2.7: Measures of the Spread of the Data", url: "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data", note: "Read the standard deviation and variance definitions with the worked calculation of squared deviations."},
  {title: "NIST/SEMATECH e-Handbook, Measures of Scale", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm", note: "The handbook compares standard deviation, interquartile range and other scale measures, including their sensitivity to outliers."},
 ],
 "statistics/04": [
  {title: "OpenStax Introductory Statistics 2e, 2.6: Skewness and the Mean, Median, and Mode", url: "https://openstax.org/books/introductory-statistics-2e/pages/2-6-skewness-and-the-mean-median-and-mode", note: "Read the skewness section, which shows how a long tail separates the mean from the median and which way each moves."},
  {title: "NIST/SEMATECH e-Handbook, Measures of Skewness and Kurtosis", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm", note: "The handbook entry gives the formal measures of asymmetry and explains what a heavy tail does to a summary."},
 ],
 "statistics/05": [
  {title: "NIST/SEMATECH e-Handbook, Histogram", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda33.htm", note: "Read the histogram entry on bin width, which is the interpretive choice this lesson warns about."},
  {title: "OpenStax Introductory Statistics 2e, 12.2: Scatter Plots", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-2-scatter-plots", note: "The scatter plot section shows how to read the axes and what a linear or curved band of points implies."},
 ],
 "statistics/06": [
  {title: "OpenStax Introductory Statistics 2e, 12.4: Testing the Significance of the Correlation Coefficient", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-4-testing-the-significance-of-the-correlation-coefficient", note: "Read the correlation coefficient interpretation and the warning that a strong association is not a causal claim."},
  {title: "OpenStax Introductory Statistics 2e, 12.2: Scatter Plots", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-2-scatter-plots", note: "The scatter plot section is where a confounder would show up as structure that a single coefficient hides."},
 ],
 "statistics/07": [
  {title: "OpenStax Introductory Statistics 2e, 1.2: Data, Sampling, and Variation in Data and Sampling", url: "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling", note: "Read the sampling methods section, including the bias examples for convenience and voluntary response samples."},
  {title: "NIST/SEMATECH e-Handbook, Design of Experiments", url: "https://www.itl.nist.gov/div898/handbook/pri/section1/pri1.htm", note: "The design entry explains why the process that assigns units to conditions determines what a comparison can show."},
 ],
 "statistics/08": [
  {title: "OpenStax Introductory Statistics 2e, 3.1: Terminology", url: "https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology", note: "Read the probability terminology, then the experiment and outcome examples that make a denominator explicit."},
  {title: "OpenStax Introductory Statistics 2e, 3.3: Two Basic Rules of Probability", url: "https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability", note: "The basic rules show how probabilities combine, which is the arithmetic behind a rate with a stated base."},
 ],
 "statistics/09": [
  {title: "OpenStax Introductory Statistics 2e, 6.1: The Standard Normal Distribution", url: "https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution", note: "Read the standard normal section for the meaning of a z score and why the same table serves every standardised variable."},
  {title: "OpenStax Introductory Statistics 2e, 6.2: Using the Normal Distribution", url: "https://openstax.org/books/introductory-statistics-2e/pages/6-2-using-the-normal-distribution", note: "The worked examples convert a standardised score into a proportion, which is how a z score becomes a percentile."},
 ],
 "statistics/10": [
  {title: "OpenStax Introductory Statistics 2e, 1.2: Data, Sampling, and Variation in Data and Sampling", url: "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling", note: "Read the section on aggregating and stratifying data, where a summary of a combined group can mislead about its parts."},
  {title: "NIST/SEMATECH e-Handbook, Measures of Location", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm", note: "The weighted average discussion is the arithmetic behind a pooled summary that reverses when the group is split."},
 ],
 "statistics/11": [
  {title: "OpenStax Introductory Statistics 2e, 3.3: Two Basic Rules of Probability", url: "https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability", note: "Read the addition and multiplication rules with the worked examples, noting the independence condition for multiplication."},
  {title: "Seeing Theory, chapter on basic probability", url: "https://seeing-theory.brown.edu/", note: "The interactive chapter visualises the rules, which is useful for checking your intuition about combined events."},
 ],
 "statistics/12": [
  {title: "OpenStax Introductory Statistics 2e, 3.2: Independent and Mutually Exclusive Events", url: "https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events", note: "Read the independence section, which is the condition that makes the two conditional directions diverge."},
  {title: "Seeing Theory, chapter on conditional probability", url: "https://seeing-theory.brown.edu/", note: "The visualisation of conditioning shows why the denominator changes the answer, the core of the diagnostic reversal."},
 ],
 "statistics/13": [
  {title: "OpenStax Introductory Statistics 2e, 6.1: The Standard Normal Distribution", url: "https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution", note: "Read the normal distribution section and the fixed proportions within one, two and three standard deviations."},
  {title: "OpenStax Introductory Statistics 2e, 6.2: Using the Normal Distribution", url: "https://openstax.org/books/introductory-statistics-2e/pages/6-2-using-the-normal-distribution", note: "The worked problems convert a stated distance into a proportion, which is how a percentile is read from a bell."},
 ],
 "statistics/14": [
  {title: "OpenStax Introductory Statistics 2e, 7.3: Using the Central Limit Theorem", url: "https://openstax.org/books/introductory-statistics-2e/pages/7-3-using-the-central-limit-theorem", note: "Read the sampling distribution of the mean and the worked standard error calculations that shrink with sample size."},
  {title: "OpenStax Introductory Statistics 2e, 5.1: Continuous Probability Functions", url: "https://openstax.org/books/introductory-statistics-2e/pages/5-1-continuous-probability-functions", note: "The continuous distributions section shows what a distribution over many possible sample means actually is."},
 ],
 "statistics/15": [
  {title: "OpenStax Introductory Statistics 2e, 8.1: A Single Population Mean using the Normal Distribution", url: "https://openstax.org/books/introductory-statistics-2e/pages/8-1-a-single-population-mean-using-the-normal-distribution", note: "Read the confidence interval construction and the interpretation of what the stated level covers."},
  {title: "OpenStax Introductory Statistics 2e, 8.2: A Single Population Mean using the Student t Distribution", url: "https://openstax.org/books/introductory-statistics-2e/pages/8-2-a-single-population-mean-using-the-student-t-distribution", note: "The t distribution section shows why a small sample widens an interval for the same estimate."},
 ],
 "statistics/16": [
  {title: "OpenStax Introductory Statistics 2e, 9.1: Null and Alternative Hypotheses", url: "https://openstax.org/books/introductory-statistics-2e/pages/9-1-null-and-alternative-hypotheses", note: "Read the hypothesis setup and the explanation of what the p value is computed under."},
  {title: "OpenStax Introductory Statistics 2e, 9.5: Additional Information and Full Hypothesis Test Examples", url: "https://openstax.org/books/introductory-statistics-2e/pages/9-5-additional-information-and-full-hypothesis-test-examples", note: "The full examples compare p values across different sample sizes and outcomes, which is this lesson's central point."},
 ],
 "statistics/17": [
  {title: "OpenStax Introductory Statistics 2e, 9.2: Outcomes and the Type I and Type II Errors", url: "https://openstax.org/books/introductory-statistics-2e/pages/9-2-outcomes-and-the-type-i-and-type-ii-errors", note: "Read the two error types and the table of decisions, then note that power is the complement of the second."},
  {title: "NIST/SEMATECH e-Handbook, Sample Size and Power", url: "https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm", note: "The handbook entry relates effect size, variability, sample size and power in the arithmetic this lesson describes."},
 ],
 "statistics/18": [
  {title: "OpenStax Introductory Statistics 2e, 9.5: Additional Information and Full Hypothesis Test Examples", url: "https://openstax.org/books/introductory-statistics-2e/pages/9-5-additional-information-and-full-hypothesis-test-examples", note: "Read the examples that distinguish a significant result from an important one by comparing effect sizes."},
  {title: "GRADE handbook, working group home", url: "https://www.gradeworkinggroup.org/", note: "The GRADE approach formalises how the size and certainty of an effect feed a recommendation, which is applied effect size reasoning."},
 ],
 "statistics/19": [
  {title: "OpenStax Introductory Statistics 2e, 10.1: Two Population Means with Unknown Standard Deviations", url: "https://openstax.org/books/introductory-statistics-2e/pages/10-1-two-population-means-with-unknown-standard-deviations", note: "Read the two sample comparison and the worked test statistic, where the difference is divided by its standard error."},
  {title: "OpenStax Introductory Statistics 2e, 10.4: Matched or Paired Samples", url: "https://openstax.org/books/introductory-statistics-2e/pages/10-4-matched-or-paired-samples", note: "The paired section shows why measuring the same unit twice changes the analysis and the precision."},
 ],
 "statistics/20": [
  {title: "OpenStax Introductory Statistics 2e, 12.6: Outliers", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-6-outliers", note: "Read the outlier discussion and the guidance on examining a value before deciding what it represents."},
  {title: "NIST/SEMATECH e-Handbook, Measures of Scale", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm", note: "The handbook entry contrasts resistant and non-resistant measures, which is the practical answer to skew and outliers."},
 ],
 "statistics/21": [
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "Read the reporting checklist for randomised trials, especially the items on sequence generation and allocation concealment."},
  {title: "NIST/SEMATECH e-Handbook, Design of Experiments", url: "https://www.itl.nist.gov/div898/handbook/pri/section1/pri1.htm", note: "The design entry explains how assignment by chance makes groups comparable, the structural basis of a trial's causal claim."},
 ],
 "statistics/22": [
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "The blinding items in the checklist specify who must be blinded and for what, which is the standard this lesson applies."},
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The bias chapters explain how knowledge of allocation changes behaviour, and why placebo controls separate expectation from effect."},
 ],
 "statistics/23": [
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "Read the cohort study reporting items, particularly those on how the cohort was selected and how follow up was completed."},
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The chapters on observational studies describe the confounding that a cohort design inherits and how analyses try to address it."},
 ],
 "statistics/24": [
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "The case control reporting items cover how cases and controls were selected and how exposure was ascertained."},
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The handbook discusses recall and selection bias in retrospective exposure measurement, which is this design's characteristic weakness."},
 ],
 "statistics/25": [
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "The cross sectional reporting items show what such a study can and cannot claim, including its single measurement in time."},
  {title: "OpenStax Introductory Statistics 2e, 1.2: Data, Sampling, and Variation in Data and Sampling", url: "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling", note: "The sampling section explains why a survey describes its respondents rather than the population it appears to describe."},
 ],
 "statistics/26": [
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "Read the items on participant flow and missing data, the two places where bias most often enters an observational report."},
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The bias chapters catalogue selection, measurement, detection and attrition bias with the design feature that prevents each."},
 ],
 "statistics/27": [
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "The reporting items on confounding variables and statistical methods show what an adjusted estimate is expected to disclose."},
  {title: "NIST/SEMATECH e-Handbook, Design of Experiments", url: "https://www.itl.nist.gov/div898/handbook/pri/section1/pri1.htm", note: "The design entry explains why randomisation handles unmeasured factors while adjustment cannot."},
 ],
 "statistics/28": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "Read the chapters on missing data and on intention to treat, including why analysing completers changes the population."},
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "The checklist items on losses and exclusions are the minimum reporting that makes attrition assessable."},
 ],
 "statistics/29": [
  {title: "PRISMA statement, official site", url: "https://www.prisma-statement.org/", note: "Read the checklist and flow diagram items, which require the search strategy and every excluded study to be accounted for."},
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The chapters on heterogeneity and on combining studies are the method behind a pooled estimate and its warning label."},
 ],
 "statistics/30": [
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The library indexes the diagnostic accuracy and other reporting standards that define what a test study must disclose."},
  {title: "OpenStax Introductory Statistics 2e, 8.3: A Population Proportion", url: "https://openstax.org/books/introductory-statistics-2e/pages/8-3-a-population-proportion", note: "The proportion section gives the arithmetic of a rate with a denominator, which is what sensitivity and specificity are."},
 ],
 "statistics/31": [
  {title: "Ioannidis, Why Most Published Research Findings Are False", url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124", note: "Read the section on multiple testing and small studies, where the arithmetic of repeated comparisons is worked through."},
  {title: "OpenStax Introductory Statistics 2e, 9.5: Additional Information and Full Hypothesis Test Examples", url: "https://openstax.org/books/introductory-statistics-2e/pages/9-5-additional-information-and-full-hypothesis-test-examples", note: "The worked examples show how a small change of outcome or cut off changes the p value, which is the forking path in miniature."},
 ],
 "statistics/32": [
  {title: "Ioannidis, Why Most Published Research Findings Are False", url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124", note: "The paper's argument about pre specification and reported outcomes is the reason registration exists."},
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The guideline collection shows what a report must state for a reader to check what was planned against what was done."},
 ],
 "statistics/33": [
  {title: "NIST/SEMATECH e-Handbook, Sample Size and Power", url: "https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm", note: "Read the power and sample size entry for the relationship between effect, variability, sample and detection probability."},
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "The checklist asks for sample size determination, which is where a defensible study states its target effect."},
 ],
 "statistics/34": [
  {title: "OpenStax Introductory Statistics 2e, 12.3: The Regression Equation", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation", note: "Read the regression equation section and note that the slope describes an association within a fitted model."},
  {title: "OpenStax Introductory Statistics 2e, 12.4: Testing the Significance of the Correlation Coefficient", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-4-testing-the-significance-of-the-correlation-coefficient", note: "The correlation section explains why association strength and causal direction are separate questions."},
 ],
 "statistics/35": [
  {title: "GRADE handbook, working group home", url: "https://www.gradeworkinggroup.org/", note: "The GRADE material explains how relative and absolute effects are presented for a recommendation, and why both are needed."},
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The chapters on dichotomous outcomes define risk ratio, odds ratio and risk difference with worked examples."},
 ],
 "statistics/36": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The chapter on time to event data explains censoring and why survival curves, not means, carry the information."},
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "The reporting items on follow up time and losses show what a reader needs in order to judge a survival estimate."},
 ],
 "statistics/37": [
  {title: "PRISMA statement, official site", url: "https://www.prisma-statement.org/", note: "The checklist items on presenting results across studies are the standard for the plot this lesson teaches you to read."},
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The chapters on presenting and interpreting pooled effects explain what the diamond and its width represent."},
 ],
 "statistics/38": [
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The library's reporting standards define the elements an abstract and a report must contain for a reader to check them."},
  {title: "ICMJE, Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work", url: "https://www.icmje.org/recommendations/", note: "The recommendations state what a structured abstract must report, which is the checklist this lesson applies."},
 ],
 "statistics/39": [
  {title: "GRADE handbook, working group home", url: "https://www.gradeworkinggroup.org/", note: "The GRADE material on absolute effects is the framework for presenting benefit and harm on the same denominator."},
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The chapters on summary of findings tables show how benefit and harm are presented together rather than separately."},
 ],
 "statistics/40": [
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "Use the library to find the guideline that matches the design you are reading, which is the first step of the routine."},
  {title: "ICMJE, Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work", url: "https://www.icmje.org/recommendations/", note: "The recommendations describe what a reader can legitimately expect a published report to contain."},
 ],
 "statistics/41": [
  {title: "NIST/SEMATECH e-Handbook, Measurement Process Characterization", url: "https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm", note: "The handbook entry treats repeatability, reproducibility and bias as separate quantities to be estimated, which is this lesson's structure."},
  {title: "NIST/SEMATECH e-Handbook, Measures of Scale", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm", note: "The scale measures entry explains why a method's error must be compared with the variation it is meant to detect."},
 ],
 "statistics/42": [
  {title: "NIST/SEMATECH e-Handbook, Measurement Process Characterization", url: "https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm", note: "Read the sections on bias and on comparing measurement methods, including the use of difference rather than correlation."},
  {title: "NIST/SEMATECH e-Handbook, Measures of Scale", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm", note: "The scale measures entry supplies the spread against which a difference between methods must be judged."},
 ],
 "statistics/43": [
  {title: "NIST/SEMATECH e-Handbook, What is a Control Chart", url: "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm", note: "Read the definition and the examples of runs and trends, the patterns this lesson teaches you to read."},
  {title: "NIST/SEMATECH e-Handbook, Control Charts", url: "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc321.htm", note: "The chart construction section explains how the centre line and limits are set, and what a point beyond a limit means."},
 ],
 "statistics/44": [
  {title: "OpenStax Introductory Statistics 2e, 2.7: Measures of the Spread of the Data", url: "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data", note: "Read the percentile and spread definitions, which is how a reference interval is cut from a healthy population."},
  {title: "NIST/SEMATECH e-Handbook, Measures of Location", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm", note: "The location measures entry explains what a central range does and does not say about an individual value."},
 ],
 "statistics/45": [
  {title: "NIST/SEMATECH e-Handbook, Histogram", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda33.htm", note: "Read the histogram entry for how the shape of a distribution is read and what binning does to it."},
  {title: "OpenStax Introductory Statistics 2e, 2.6: Skewness and the Mean, Median, and Mode", url: "https://openstax.org/books/introductory-statistics-2e/pages/2-6-skewness-and-the-mean-median-and-mode", note: "The skewness section treats the skewed shapes that counts and concentrations produce."},
 ],
 "statistics/46": [
  {title: "NIST/SEMATECH e-Handbook, Measures of Scale", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm", note: "The scale entry discusses transformations and the effect of a change of scale on spread and on summaries."},
  {title: "OpenStax Introductory Statistics 2e, 2.6: Skewness and the Mean, Median, and Mode", url: "https://openstax.org/books/introductory-statistics-2e/pages/2-6-skewness-and-the-mean-median-and-mode", note: "The skewness section shows why a compressed scale changes the apparent shape and which summary becomes fair."},
 ],
 "statistics/47": [
  {title: "OpenStax Introductory Statistics 2e, 12.6: Outliers", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-6-outliers", note: "Read the outlier section for how a value is identified and why identification is not the same as exclusion."},
  {title: "NIST/SEMATECH e-Handbook, Measures of Scale", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm", note: "The entry contrasts resistant and non-resistant measures, which is the practical consequence of keeping an extreme value."},
 ],
 "statistics/48": [
  {title: "NIST/SEMATECH e-Handbook, Control Charts", url: "https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc11.htm", note: "Read the control chart introduction, which is explicitly a method for reading a sequence over time rather than single points."},
  {title: "OpenStax Introductory Statistics 2e, 12.2: Scatter Plots", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-2-scatter-plots", note: "The scatter plot section shows how plotting against time reveals trend and season that a two point comparison hides."},
 ],
 "statistics/49": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The handbook's chapters on screening and on interpreting evidence explain why a screening programme must be judged on outcomes, not detections."},
  {title: "GRADE handbook, working group home", url: "https://www.gradeworkinggroup.org/", note: "The GRADE material on harms and on resource use is the framework for weighing false positives against true cases."},
 ],
 "statistics/50": [
  {title: "ICMJE, Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work", url: "https://www.icmje.org/recommendations/", note: "The recommendations set out what a report must state about numbers analysed and uncertainty, the basis of this lesson."},
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The library gives the specific standard for each study type, which is where a reporting habit becomes checkable."},
 ],
 "statistics/51": [
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "The checklist's items on sequence generation and analysis population are what allow a causal reading of a trial."},
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "The chapters on randomised comparisons explain the counterfactual argument that randomisation makes credible."},
 ],
 "statistics/52": [
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "The items on subgroup and interaction reporting state what must be disclosed when an effect differs between groups."},
  {title: "GRADE handbook, working group home", url: "https://www.gradeworkinggroup.org/", note: "The GRADE guidance on subgroups and on indirectness is the applied version of interaction and applicability."},
 ],
 "statistics/53": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook", note: "Read the chapters on heterogeneity and on subgroup analysis, including why a post hoc pattern is a hypothesis."},
  {title: "PRISMA statement, official site", url: "https://www.prisma-statement.org/", note: "The checklist requires the heterogeneity assessment to be reported alongside the pooled estimate."},
 ],
 "statistics/54": [
  {title: "Seeing Theory, chapter on conditional probability", url: "https://seeing-theory.brown.edu/", note: "The interactive chapter is the clearest way to see a prior being updated by evidence, without any calculus."},
  {title: "OpenStax Introductory Statistics 2e, 3.3: Two Basic Rules of Probability", url: "https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability", note: "Read the multiplication rule with its conditional form, which is the arithmetic of an update."},
 ],
 "statistics/55": [
  {title: "Seeing Theory, chapter on frequentist inference", url: "https://seeing-theory.brown.edu/", note: "The simulation chapter shows sampling variation generated directly, which is what the bootstrap imitates."},
  {title: "OpenStax Introductory Statistics 2e, 7.3: Using the Central Limit Theorem", url: "https://openstax.org/books/introductory-statistics-2e/pages/7-3-using-the-central-limit-theorem", note: "The sampling distribution section is the analytic version of what resampling reproduces by brute force."},
 ],
 "statistics/56": [
  {title: "Ioannidis, Why Most Published Research Findings Are False", url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124", note: "Read the sections on bias and on the odds of a finding being true, which underlie most misleading headlines."},
  {title: "Seeing Theory, chapter on probability distributions", url: "https://seeing-theory.brown.edu/", note: "The distribution chapters make the base rate intuition visible, which is what a missing baseline hides."},
 ],
 "statistics/57": [
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The library includes reporting standards for prediction models, which define what a model claim must disclose."},
  {title: "Ioannidis, Why Most Published Research Findings Are False", url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124", note: "The paper's argument about selection and flexibility applies directly to a model evaluated on data it has seen."},
 ],
 "statistics/58": [
  {title: "NIST/SEMATECH e-Handbook, Design of Experiments", url: "https://www.itl.nist.gov/div898/handbook/pri/section1/pri1.htm", note: "Read the design entry for the vocabulary of comparisons, factors and replication that a written protocol must fix."},
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "The checklist is a practical template for the decisions this lesson asks you to make in advance, even in a small study."},
 ],
 "statistics/59": [
  {title: "ICMJE, Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work", url: "https://www.icmje.org/recommendations/", note: "The recommendations state what results reporting must contain, which is this lesson in official form."},
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The specific guideline for your design lists the numbers a reader needs in order to check your write up."},
 ],
 "statistics/60": [
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "Use the library to find the standard matching the paper you are auditing, then apply it item by item."},
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "Reading a trial against the CONSORT items is the fastest version of the end to end audit this lesson describes."},
 ],
 "chemistry/61": [
  {title: "NIST/SEMATECH e-Handbook, Propagation of Error", url: "https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm", note: "Read the propagation section to see how the uncertainty of each input carries into a calculated result, which is why an activity based calculation and a concentration based one diverge."},
  {title: "OpenStax Chemistry 2e, 11.3: Solubility", url: "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", note: "The solubility section treats ions as interacting particles, which is the qualitative version of the distinction between concentration and activity."},
 ],
 "chemistry/62": [
  {title: "OpenStax Chemistry 2e, 12.4: Integrated Rate Laws", url: "https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws", note: "Read the integrated forms and the half life derivation, then note that the half life expression only holds while the order stays first."},
  {title: "OpenStax Chemistry 2e, 12.3: Rate Laws", url: "https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws", note: "The rate law section establishes what order means experimentally, which is the quantity that changes when a pathway saturates."},
 ],
 "chemistry/63": [
  {title: "OpenStax Anatomy and Physiology 2e, 26.3: Electrolyte Balance", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/26-3-electrolyte-balance", note: "Read the sections on sodium and potassium distribution and on regulation, which show the gradient this lesson treats as a transport problem."},
  {title: "OpenStax Chemistry 2e, 11.2: Electrolytes", url: "https://openstax.org/books/chemistry-2e/pages/11-2-electrolytes", note: "The electrolyte section defines what an ion does in solution and why conductivity follows particle count rather than mass."},
 ],
 "chemistry/64": [
  {title: "OpenStax Chemistry 2e, 11.4: Colligative Properties", url: "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties", note: "Read the section on particle number and distribution between phases, the physical basis for treating a dose as occupying an apparent volume."},
  {title: "OpenStax Chemistry 2e, 10.1: Intermolecular Forces", url: "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces", note: "The forces section explains why a drug associates with protein or with lipid, which is what binding and tissue distribution are made of."},
 ],
 "chemistry/65": [
  {title: "OpenStax Chemistry 2e, 17.1: Review of Redox Chemistry", url: "https://openstax.org/books/chemistry-2e/pages/17-1-review-of-redox-chemistry", note: "Read the oxidation state rules and the worked examples, which are the bookkeeping used to identify which species lost electrons in a damaging reaction."},
  {title: "OpenStax Chemistry 2e, 16.4: Free Energy", url: "https://openstax.org/books/chemistry-2e/pages/16-4-free-energy", note: "The free energy section explains why an electron transfer that is favourable can proceed without an enzyme and why some need one."},
 ],
 "chemistry/66": [
  {title: "NIST/SEMATECH e-Handbook, How are Bias and Variability Controlled", url: "https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc22.htm", note: "Read the entry on controlling bias and variability, which is the validation question behind a detection limit and a recovery figure."},
  {title: "NIST/SEMATECH e-Handbook, Propagation of Error", url: "https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm", note: "The propagation entry shows how a small bias in one step becomes a larger uncertainty in a derived result, which is why acceptance criteria are set step by step."},
 ],
 "chemistry/67": [
  {title: "NIST/SEMATECH e-Handbook, What are Calibration Designs", url: "https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc33.htm", note: "Read the calibration design entry for how standards are placed across a range, which decides the linear range a method can claim."},
  {title: "OpenStax Chemistry 2e, 4.5: Quantitative Chemical Analysis", url: "https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis", note: "The analysis section shows a measurement converted into a reported quantity through calibration, the same chain an immunoassay uses."},
 ],
 "chemistry/68": [
  {title: "OpenStax Chemistry 2e, 12.4: Integrated Rate Laws", url: "https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws", note: "Read the integrated rate law section for how a concentration falls over time, which is the arithmetic behind a shelf life."},
  {title: "OpenStax Chemistry 2e, 20.3: Aldehydes, Ketones, Carboxylic Acids, and Esters", url: "https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters", note: "The ester section is the functional group that hydrolyses most often in storage, and the page shows how the bond forms and breaks."},
 ],
 "chemistry/69": [
  {title: "OpenStax Chemistry 2e, 15.2: Lewis Acids and Bases", url: "https://openstax.org/books/chemistry-2e/pages/15-2-lewis-acids-and-bases", note: "Read the Lewis section for electron pair acceptance, the interaction a chelator uses to hold a metal ion."},
  {title: "OpenStax Chemistry 2e, 14.2: pH and pOH", url: "https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh", note: "The pH section is the arithmetic behind ion trapping, where a change of pH converts a drug into the form that cannot cross back."},
 ],
 "chemistry/70": [
  {title: "NIST/SEMATECH e-Handbook, What are the Issues for Characterization", url: "https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc11.htm", note: "Read the characterization entry for the questions a measurement process must answer before its numbers can be used in a decision."},
  {title: "OpenStax Chemistry 2e, 4.5: Quantitative Chemical Analysis", url: "https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis", note: "The analysis section shows a complete chain from sample to reported quantity, which is the object of the audit in this lesson."},
 ],
 "statistics/61": [
  {title: "Seeing Theory, chapter on frequentist inference", url: "https://seeing-theory.brown.edu/frequentist-inference/index.html", note: "The interactive chapter builds a sampling distribution, which is the object a p value describes and the reason it cannot rank alternatives."},
  {title: "OpenStax Introductory Statistics 2e, 9.1: Null and Alternative Hypotheses", url: "https://openstax.org/books/introductory-statistics-2e/pages/9-1-null-and-alternative-hypotheses", note: "Read the hypothesis setup and the explanation of the distribution assumed under the null, then ask what it says about the values not assumed."},
 ],
 "statistics/62": [
  {title: "OpenStax Introductory Statistics 2e, 12.4: Testing the Significance of the Correlation Coefficient", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-4-testing-the-significance-of-the-correlation-coefficient", note: "The correlation section shows an estimate with its uncertainty, which is what a selected extreme group distorts without any real change."},
  {title: "Seeing Theory, chapter on regression analysis", url: "https://seeing-theory.brown.edu/regression-analysis/index.html", note: "The regression chapter visualises how noise in the predictor flattens the estimated line, the mechanism behind regression to the mean."},
 ],
 "statistics/63": [
  {title: "OpenStax Introductory Statistics 2e, 13.1: One-Way ANOVA", url: "https://openstax.org/books/introductory-statistics-2e/pages/13-1-one-way-anova", note: "Read the between group and within group variance decomposition, which is exactly the structure clustering introduces."},
  {title: "OpenStax Introductory Statistics 2e, 13.2: The F Distribution and the F-Ratio", url: "https://openstax.org/books/introductory-statistics-2e/pages/13-2-the-f-distribution-and-the-f-ratio", note: "The ratio section shows how a test compares variation between groups with variation inside them, the quantity that collapses when groups are ignored."},
 ],
 "statistics/64": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook/current", note: "The chapters on non randomised studies set out which confounding adjustment can address and which cannot, the frame this lesson's limit sits in."},
  {title: "OpenStax Introductory Statistics 2e, 12.3: The Regression Equation", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation", note: "The regression section shows a model summarising several predictors at once, which is what a propensity score does with treatment as its outcome."},
 ],
 "statistics/65": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook/current", note: "The chapter on time to event data defines censoring and the hazard, and explains why a proportion at the end of follow up loses the timing."},
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "The cohort reporting items require follow up time and losses to be stated, which is what a survival curve needs in order to be read."},
 ],
 "statistics/66": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook/current", note: "The chapters on missing data describe the mechanisms and why an analysis of completers answers a narrower question than the trial asked."},
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "The checklist items on losses and exclusions require the reason for each, which is the evidence that makes a mechanism identifiable."},
 ],
 "statistics/67": [
  {title: "NIST/SEMATECH e-Handbook, Propagation of Error", url: "https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm", note: "The propagation entry quantifies how measurement error in an input propagates into an estimate, the same arithmetic as attenuation."},
  {title: "NIST/SEMATECH e-Handbook, Measures of Scale", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm", note: "The scale entry explains how noise inflates spread, which is the denominator that shrinks an estimated slope."},
 ],
 "statistics/68": [
  {title: "Seeing Theory, chapter on Bayesian inference", url: "https://seeing-theory.brown.edu/bayesian-inference/index.html", note: "The interactive chapter updates a distribution before your eyes, which makes the role of the prior concrete rather than philosophical."},
  {title: "OpenStax Introductory Statistics 2e, 3.3: Two Basic Rules of Probability", url: "https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability", note: "Read the multiplication rule and its conditional form, which is the arithmetic of combining a prior with a likelihood."},
 ],
 "statistics/69": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook/current", note: "The chapters on heterogeneity and subgroup analysis explain why a difference between groups needs its own test rather than two p values compared."},
  {title: "PRISMA statement, official site", url: "https://www.prisma-statement.org/", note: "The checklist requires heterogeneity and any subgroup analysis to be reported, which is what makes the claim checkable by a reader."},
 ],
 "statistics/70": [
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "Use the library to find the standard matching the design you are auditing, then work through its items as the structure of your review."},
  {title: "ICMJE, Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work", url: "https://www.icmje.org/recommendations/", note: "The recommendations state what a report must contain for its claims to be assessable, which is the yardstick this capstone applies."},
 ],
 "chemistry/71": [
  {title: "OpenStax Chemistry 2e, 10.1: Intermolecular Forces", url: "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces", note: "Read the forces section for what holds water to water and to solute, which is the microscopic content of a chemical potential difference."},
  {title: "OpenStax Chemistry 2e, 11.4: Colligative Properties", url: "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties", note: "The colligative section derives the effect of particle number rather than identity, which is why water movement tracks particle count."},
 ],
 "chemistry/72": [
  {title: "OpenStax Chemistry 2e, 14.6: Buffers", url: "https://openstax.org/books/chemistry-2e/pages/14-6-buffers", note: "Read the buffer section and the worked pH calculations, then note what happens when the working pH sits far from the acid's own constant."},
  {title: "OpenStax Chemistry 2e, 14.3: Relative Strengths of Acids and Bases", url: "https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases", note: "The strength table is the data you use to choose an acid for a target pH, and the half dissociation point is the capacity optimum."},
 ],
 "chemistry/73": [
  {title: "OpenStax Chemistry 2e, 12.7: Catalysis", url: "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis", note: "Read the enzyme catalysis section for the active site and the specificity that a competing molecule can exploit."},
  {title: "OpenStax Chemistry 2e, 12.6: Reaction Mechanisms", url: "https://openstax.org/books/chemistry-2e/pages/12-6-reaction-mechanisms", note: "The mechanisms section shows a reaction as ordered steps, which is the picture in which competition for one step makes sense."},
 ],
 "chemistry/74": [
  {title: "OpenStax Chemistry 2e, 6.3: Development of Quantum Theory", url: "https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory", note: "Read the section on photons and quantised energy levels, which explains why a molecule absorbs only particular wavelengths."},
  {title: "NIST/SEMATECH e-Handbook, What are Calibration Designs", url: "https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc33.htm", note: "The calibration entry shows how standards are placed across a range, which is what defines the linear window of an absorbance method."},
 ],
 "chemistry/75": [
  {title: "OpenStax Chemistry 2e, 17.2: Galvanic Cells", url: "https://openstax.org/books/chemistry-2e/pages/17-2-galvanic-cells", note: "Read the cell conventions for how a potential is generated and measured, which is the origin of an electrode signal."},
  {title: "NIST/SEMATECH e-Handbook, What are Calibration Designs", url: "https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc33.htm", note: "The calibration entry explains why an instrument is calibrated against standards and why sample matrices need matching."},
 ],
 "chemistry/76": [
  {title: "OpenStax Chemistry 2e, 11.1: The Dissolution Process", url: "https://openstax.org/books/chemistry-2e/pages/11-1-the-dissolution-process", note: "Read the dissolution section for how a solute distributes between phases, the equilibrium that a partition coefficient describes."},
  {title: "OpenStax Chemistry 2e, 11.3: Solubility", url: "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", note: "The solubility section gives the like dissolves like rule in chemical terms, which is retention behaviour stated as equilibrium."},
 ],
 "chemistry/77": [
  {title: "OpenStax Chemistry 2e, 11.4: Colligative Properties", url: "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties", note: "Read the freezing point depression section and the worked calculation, which is the arithmetic an osmometer performs internally."},
  {title: "OpenStax Chemistry 2e, 10.3: Phase Transitions", url: "https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions", note: "The phase transition section explains why a solute prevents crystal growth and how much cooling the effect requires."},
 ],
 "chemistry/78": [
  {title: "OpenStax Chemistry 2e, 21.1: Nuclear Structure and Stability", url: "https://openstax.org/books/chemistry-2e/pages/21-1-nuclear-structure-and-stability", note: "Read the section on nuclear stability and binding energy for why some nuclei decay and others do not."},
  {title: "OpenStax Chemistry 2e, 21.3: Radioactive Decay", url: "https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay", note: "The decay section works through half life calculations and the different decay modes, which decide imaging versus therapy."},
 ],
 "chemistry/79": [
  {title: "OpenStax Chemistry 2e, 11.5: Colloids", url: "https://openstax.org/books/chemistry-2e/pages/11-5-colloids", note: "Read the colloid section on dispersions and their stability, which is the physical chemistry of an emulsion and of a suspension."},
  {title: "OpenStax Chemistry 2e, 10.1: Intermolecular Forces", url: "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces", note: "The forces section explains why a surfactant accumulates at an interface, which is the mechanism behind wetting and micelles."},
 ],
 "chemistry/80": [
  {title: "NIST/SEMATECH e-Handbook, What are the Issues for Characterization", url: "https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc11.htm", note: "Read the characterization entry as a checklist: what the process must answer before its numbers can support a decision."},
  {title: "OpenStax Chemistry 2e, 4.5: Quantitative Chemical Analysis", url: "https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis", note: "The analysis section shows a complete measurement chain, which is the object you are designing in this lesson."},
 ],
 "statistics/71": [
  {title: "OpenStax Introductory Statistics 2e, 12.3: The Regression Equation", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation", note: "Read the regression section for how a fitted line and its coefficients are produced and what the slope describes."},
  {title: "Seeing Theory, chapter on regression analysis", url: "https://seeing-theory.brown.edu/regression-analysis/index.html", note: "The interactive chapter lets you move points and watch the fitted line, which makes a coefficient feel like a comparison rather than a constant."},
 ],
 "statistics/72": [
  {title: "Cochrane Handbook, chapter 6: effect measures", url: "https://training.cochrane.org/handbook/current/chapter-06", note: "Read the chapter on effect measures for how odds ratios, risk ratios and risk differences are computed and when each is appropriate."},
  {title: "OpenStax Introductory Statistics 2e, 8.3: A Population Proportion", url: "https://openstax.org/books/introductory-statistics-2e/pages/8-3-a-population-proportion", note: "The proportion section gives the arithmetic of a rate with a denominator, which is what a risk is before it becomes a ratio."},
 ],
 "statistics/73": [
  {title: "Ioannidis, Why Most Published Research Findings Are False", url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124", note: "Read the sections on flexibility and on small studies, which describe the search process that produces optimistic performance."},
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The library includes the standards for prediction models, which specify what a validated model must report."},
 ],
 "statistics/74": [
  {title: "STARD 2015, reporting guideline for diagnostic accuracy studies", url: "https://www.equator-network.org/reporting-guidelines/stard/", note: "Read the item list, especially those on participant selection and the reference standard, which is where spectrum bias enters a study."},
  {title: "OpenStax Introductory Statistics 2e, 8.3: A Population Proportion", url: "https://openstax.org/books/introductory-statistics-2e/pages/8-3-a-population-proportion", note: "The proportion section supplies the arithmetic behind sensitivity, specificity and predictive values."},
 ],
 "statistics/75": [
  {title: "NIST/SEMATECH e-Handbook, Definitions, Applications and Techniques", url: "https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc41.htm", note: "Read the time series entry for the definitions of trend, cycle and autocorrelation, which are what make sequential data different."},
  {title: "NIST/SEMATECH e-Handbook, Moving Average and Smoothing Techniques", url: "https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc42.htm", note: "The smoothing entry shows what a moving average does to a series, including the lag it introduces."},
 ],
 "statistics/76": [
  {title: "NIST/SEMATECH e-Handbook, What are Variables Control Charts", url: "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm", note: "Read the control chart entry for the limits, the centre line and the patterns that justify action."},
  {title: "NIST/SEMATECH e-Handbook, What is a Control Chart", url: "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm", note: "The introduction explains the distinction between common cause and assignable cause variation, which is the whole logic of the chart."},
 ],
 "statistics/77": [
  {title: "NIST/SEMATECH e-Handbook, Anderson-Darling Test", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35e.htm", note: "Read the entry for what the test measures and how the statistic behaves as the sample grows."},
  {title: "OpenStax Introductory Statistics 2e, 12.6: Outliers", url: "https://openstax.org/books/introductory-statistics-2e/pages/12-6-outliers", note: "The outlier section shows why shape and extreme values are better examined directly than inferred from a single test."},
 ],
 "statistics/78": [
  {title: "Cochrane, Our evidence", url: "https://www.cochrane.org/evidence", note: "Use the evidence summaries to see how absolute effects and numbers needed to treat are presented for a decision."},
  {title: "OpenStax Introductory Statistics 2e, 9.5: Full Hypothesis Test Examples", url: "https://openstax.org/books/introductory-statistics-2e/pages/9-5-additional-information-and-full-hypothesis-test-examples", note: "The worked examples show the same difference described in different ways, which is the bridge from a test to a decision."},
 ],
 "statistics/79": [
  {title: "Ioannidis, Why Most Published Research Findings Are False", url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124", note: "Read the section on multiple testing and on the odds of a finding being true across a literature rather than within a paper."},
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "The checklist requires all outcomes and analyses to be reported, which is the design level answer to selective reporting."},
 ],
 "statistics/80": [
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "The checklist functions as a template for the decisions an analysis plan must fix before data collection."},
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "Use the library to find the standard for your design, then write the plan so that every item can be answered later."},
 ],
 "chemistry/81": [
  {title: "OpenStax Anatomy and Physiology 2e, 2.5: Organic Compounds", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-5-organic-compounds-essential-to-human-functioning", note: "Read the section on ATP and energy transfer for the phosphate bond this lesson puts numbers on, then compare the phrasing with the free energy treatment in chemistry."},
  {title: "OpenStax Chemistry 2e, 16.4: Free Energy", url: "https://openstax.org/books/chemistry-2e/pages/16-4-free-energy", note: "The free energy section defines the quantity whose sign decides direction, which is the bookkeeping the coupling argument relies on."},
 ],
 "chemistry/82": [
  {title: "OpenStax Chemistry 2e, 12.7: Catalysis", url: "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis", note: "Read the enzyme section for the active site and saturation argument, then note that the constants in this lesson come from fitting that model."},
  {title: "OpenStax Chemistry 2e, 12.3: Rate Laws", url: "https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws", note: "The rate law section shows how rate depends on concentration, which is the observation a saturation curve is built from."},
 ],
 "chemistry/83": [
  {title: "OpenStax Chemistry 2e, 12.7: Catalysis", url: "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis", note: "The catalysis section describes competition for a site, which is the mechanism an inhibition constant quantifies."},
  {title: "OpenStax Chemistry 2e, 12.6: Reaction Mechanisms", url: "https://openstax.org/books/chemistry-2e/pages/12-6-reaction-mechanisms", note: "Read the mechanisms section to see a reaction as ordered steps, the picture in which one step can be blocked selectively."},
 ],
 "chemistry/84": [
  {title: "OpenStax Anatomy and Physiology 2e, 26.4: Acid-Base Balance", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/26-4-acid-base-balance", note: "Read the section on metabolic acidosis and compensation, which is the clinical setting the gap is used in."},
  {title: "OpenStax Chemistry 2e, 11.2: Electrolytes", url: "https://openstax.org/books/chemistry-2e/pages/11-2-electrolytes", note: "The electrolyte section explains what dissolved ions contribute to a panel, which is what the measured anions are counting."},
 ],
 "chemistry/85": [
  {title: "OpenStax Chemistry 2e, 11.4: Colligative Properties", url: "https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties", note: "Read the colligative section for why particle number rather than mass sets osmolality, the basis of the calculation in this lesson."},
  {title: "OpenStax Anatomy and Physiology 2e, 26.3: Electrolyte Balance", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/26-3-electrolyte-balance", note: "The electrolyte balance section shows which particles a routine panel measures and which it leaves out, which is what creates the gap."},
 ],
 "chemistry/86": [
  {title: "OpenStax Chemistry 2e, 17.2: Galvanic Cells", url: "https://openstax.org/books/chemistry-2e/pages/17-2-galvanic-cells", note: "Read the cell conventions for how a potential difference between couples is measured and reported."},
  {title: "OpenStax Chemistry 2e, 17.4: Potential, Free Energy, and Equilibrium", url: "https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium", note: "The section connects potential difference to free energy, which is why a ladder of potentials is also a ladder of available energy."},
 ],
 "chemistry/87": [
  {title: "OpenStax Chemistry 2e, 15.1: Precipitation and Dissolution", url: "https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution", note: "Read the solubility product definition and the worked problems, then apply the same product argument to a urinary salt."},
  {title: "OpenStax Chemistry 2e, 11.3: Solubility", url: "https://openstax.org/books/chemistry-2e/pages/11-3-solubility", note: "The solubility section supplies the qualitative rule that pH and chelation shift, both of which matter in stone formation."},
 ],
 "chemistry/88": [
  {title: "OpenStax Chemistry 2e, 12.5: Collision Theory", url: "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory", note: "Read the section on temperature and the activation energy, which is the reason a rate rises steeply over a modest range."},
  {title: "OpenStax Chemistry 2e, 12.4: Integrated Rate Laws", url: "https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws", note: "The integrated laws show how concentration falls over time, which is what a shelf life actually is."},
 ],
 "chemistry/89": [
  {title: "NIST/SEMATECH e-Handbook, Propagation of Error", url: "https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm", note: "Read the propagation entry for how independent contributions combine, which is the arithmetic behind an uncertainty budget."},
  {title: "NIST/SEMATECH e-Handbook, How are Bias and Variability Controlled", url: "https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc22.htm", note: "The entry separates bias from variability, the distinction that decides whether replicates or better references are the fix."},
 ],
 "chemistry/90": [
  {title: "NIST/SEMATECH e-Handbook, What are Variables Control Charts", url: "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm", note: "Read the chart entry for the limits and the patterns, which is the raw material of a control rule set."},
  {title: "NIST/SEMATECH e-Handbook, What is a Control Chart", url: "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm", note: "The introduction defines common cause and assignable cause variation, the distinction every rule is trying to operationalise."},
 ],
 "statistics/81": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook/current", note: "The chapters on randomised comparisons set out why assignment by chance supports a causal reading, which is the argument this lesson formalises."},
  {title: "CONSORT statement, official site", url: "https://www.consort-statement.org/", note: "The checklist items on sequence generation are the practical form of exchangeability, and they show what a report must disclose for the claim to be assessed."},
 ],
 "statistics/82": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook/current", note: "The chapters on non randomised studies describe the confounding that an instrument is meant to bypass, and the assumptions involved."},
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "The reporting items require the selection process to be described, which is where a reader finds the argument for exogenous variation."},
 ],
 "statistics/83": [
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "Read the cohort reporting items on time period and follow up, which are the details a difference in differences study must state."},
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The library holds the standards for observational designs, which is where a reader checks whether the comparison group was described well enough to judge."},
 ],
 "statistics/84": [
  {title: "STROBE statement, official site", url: "https://www.strobe-statement.org/", note: "The items on participant selection show what must be reported about how a threshold was applied, which is the crux of this design."},
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook/current", note: "The handbook's discussion of non randomised evidence explains why a local estimate cannot simply be generalised to the whole population."},
 ],
 "statistics/85": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook/current", note: "The chapters on subgroup and indirect comparisons discuss which effects are direct and which pass through another variable."},
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "Use the library to find the standard for the design you are reading, then check whether the mediator was pre specified or chosen after the fact."},
 ],
 "statistics/86": [
  {title: "Cochrane Handbook for Systematic Reviews of Interventions", url: "https://training.cochrane.org/handbook/current", note: "The chapters on subgroup analysis define the interaction test this lesson requires before a difference between groups is claimed."},
  {title: "GRADE handbook, working group home", url: "https://www.gradeworkinggroup.org/", note: "The GRADE guidance on indirectness and subgroups shows how an interaction is used when a recommendation has to be made."},
 ],
 "statistics/87": [
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The library includes the reporting standards for prediction models, which require calibration as well as discrimination to be reported."},
  {title: "STARD 2015, reporting guideline for diagnostic accuracy studies", url: "https://www.equator-network.org/reporting-guidelines/stard/", note: "The STARD items on test performance are the diagnostic version of the same problem, and they make clear why a single summary statistic is not enough."},
 ],
 "statistics/88": [
  {title: "NIST/SEMATECH e-Handbook, Sample Size and Power", url: "https://www.itl.nist.gov/div898/handbook/prc/section2/prc22.htm", note: "Read the sample size entry for how information depends on the events observed rather than on the count of subjects."},
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The prediction model standards require the number of events and the candidate predictors to be reported, which is how this arithmetic is checked."},
 ],
 "statistics/89": [
  {title: "Ioannidis, Why Most Published Research Findings Are False", url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124", note: "The paper's treatment of bias and of the odds of a finding being true is the argument a sensitivity analysis makes quantitative."},
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "The reporting standards ask for limitations to be specific, which is what a confounder strength calculation provides."},
 ],
 "statistics/90": [
  {title: "EQUATOR Network, reporting guideline library", url: "https://www.equator-network.org/", note: "Use the standard matching the design under audit, then work through the items as the structure of your review."},
  {title: "ICMJE, Recommendations for the Conduct, Reporting, Editing, and Publication of Scholarly Work", url: "https://www.icmje.org/recommendations/", note: "The recommendations define what a report must state for its claims to be assessable, which is the yardstick this capstone applies."},
 ],
 "adhd-autism/01": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "Read the recognition and diagnosis sections for the criteria and the requirement of impairment across settings."},
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The overview states the three presentations in plain language, including the inattentive form that is missed."},
 ],
 "adhd-autism/02": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "Read what autism is, and note the page's emphasis on support needs per domain rather than a severity line."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The NIMH overview describes the range of presentation and the co-occurring conditions in a clinical register."},
 ],
 "adhd-autism/03": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The diagnosis section shows how criteria are applied and why a clinical interview is required alongside scales."},
  {title: "WHO ICD-11 browser, mental, behavioural and neurodevelopmental disorders", url: "https://icd.who.int/browse11/l-m/en", note: "Read the neurodevelopmental chapter headings to see how the international classification frames the same conditions differently."},
 ],
 "adhd-autism/04": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's material is written from a social model position, which is the clearest short statement of that view."},
  {title: "OpenStax Psychology 2e, 15.1: What are psychological disorders", url: "https://openstax.org/books/psychology-2e/pages/15-1-what-are-psychological-disorders", note: "The chapter on what a psychological disorder is shows the medical framing this lesson contrasts with the social model."},
 ],
 "adhd-autism/05": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "Read the section on neurodiversity for the position as its holders state it, rather than as it is summarised by critics."},
  {title: "WHO fact sheet: autism spectrum disorders", url: "https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders", note: "The fact sheet shows the institutional framing, which is a useful contrast with the community framing in the same lesson."},
 ],
 "adhd-autism/06": [
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "Read the prevalence section and note the caveats about how estimates differ by method and population."},
  {title: "WHO fact sheet: autism spectrum disorders", url: "https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders", note: "The global figures are explicitly estimates, which is the point this lesson makes about ascertainment."},
 ],
 "adhd-autism/07": [
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult autism guideline discusses co-occurring conditions and the need to assess them separately."},
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The overview lists co-occurring conditions, including the developmental ones that overlap with autism."},
 ],
 "adhd-autism/08": [
  {title: "OpenStax Psychology 2e, 9.3: Stages of development", url: "https://openstax.org/books/psychology-2e/pages/9-3-stages-of-development", note: "The developmental stages chapter gives the demand shifts that explain why presentation changes with age."},
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "The under 19s guideline shows how the diagnostic question differs between preschool, school age and adolescence."},
 ],
 "adhd-autism/09": [
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline addresses late diagnosis and the reasons adults present only after a crisis."},
  {title: "OpenStax Psychology 2e, 9.3: Stages of development", url: "https://openstax.org/books/psychology-2e/pages/9-3-stages-of-development", note: "The developmental chapter's account of social expectations helps explain why girls' difficulties are noticed later."},
 ],
 "adhd-autism/10": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The community material describes masking and its cost in the words of autistic people themselves."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The guideline notes that adults may present with anxiety or depression and a history of camouflaging."},
 ],
 "adhd-autism/11": [
  {title: "OpenStax Psychology 2e, 9.3: Stages of development", url: "https://openstax.org/books/psychology-2e/pages/9-3-stages-of-development", note: "The stages of development chapter covers the biological and environmental interaction this lesson describes."},
  {title: "OpenStax Psychology 2e, 9.2: Lifespan theories", url: "https://openstax.org/books/psychology-2e/pages/9-2-lifespan-theories", note: "The lifespan theories chapter supplies the frameworks used to explain how experience shapes development."},
 ],
 "adhd-autism/12": [
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The treatment section states that stimulants increase dopamine and noradrenaline, which is the fact this lesson limits."},
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The pharmacological section describes mechanisms and effect sizes without claiming a deficiency cause."},
 ],
 "adhd-autism/13": [
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The overview describes inattention and organisation difficulties in functional terms rather than as test scores."},
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline requires impairment across settings, which is the reason test profiles cannot diagnose."},
 ],
 "adhd-autism/14": [
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "Read the description of difficulties with sustained effort and delayed rewards, which is the delay aversion account."},
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The non pharmacological section recommends structural and behavioural supports that shorten feedback loops."},
 ],
 "adhd-autism/15": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The sensory and predictability material describes the experience this lesson explains with predictive processing."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The overview mentions restricted and repetitive behaviour without interpreting it, which is the caution this lesson adds."},
 ],
 "adhd-autism/16": [
  {title: "OpenStax Psychology 2e, 12.1: What is social psychology", url: "https://openstax.org/books/psychology-2e/pages/12-1-what-is-social-psychology", note: "Read the social psychology chapter on attribution, which is the mechanism behind mutual misreading."},
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's communication pages describe the two way difficulty from the autistic side, which is the claim under test."},
 ],
 "adhd-autism/17": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The sensory processing pages list hyper and hypo responsiveness across senses, which is the map this lesson builds."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The overview mentions sensory differences as part of the diagnostic picture rather than as a separate problem."},
 ],
 "adhd-autism/18": [
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "Read the symptom description and note that it is about regulation and consistency rather than the absence of attention."},
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline's functional criteria show why focused engagement does not exclude the diagnosis."},
 ],
 "adhd-autism/19": [
  {title: "NHS: ADHD in children and young people", url: "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/", note: "The NHS page notes associated coordination difficulties, which are often the reason a child is described as clumsy."},
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "The autism guideline asks about motor development, which is where a coordination disorder is often first noticed."},
 ],
 "adhd-autism/20": [
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The overview lists sleep problems as common and treatable rather than as an unavoidable feature."},
  {title: "NHS: autism", url: "https://www.nhs.uk/conditions/autism/", note: "The NHS autism page describes sleep difficulties and the behavioural approaches that come first."},
 ],
 "adhd-autism/21": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "Read the diagnosis section for the components a proper assessment must contain, including developmental history."},
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "The referral pathway shows what evidence a specialist team expects before it will assess."},
 ],
 "adhd-autism/22": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline discusses rating scales as part of assessment, with a clinical interview required alongside them."},
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The NIMH overview describes symptom lists that map onto the scales, which shows what a scale actually counts."},
 ],
 "adhd-autism/23": [
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "The guideline describes the diagnostic assessment, including observation and the need for history from informants."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline explains why observation alone is insufficient in adults who have learned to compensate."},
 ],
 "adhd-autism/24": [
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "Read the differential diagnosis section for the conditions the guideline requires clinicians to exclude."},
  {title: "NHS: ADHD in children and young people", url: "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/", note: "The NHS page lists other conditions that can look like ADHD, which is the list this lesson works through."},
 ],
 "adhd-autism/25": [
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline's section on co-occurring mental health conditions is the basis for the ordering argument."},
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline recommends treating comorbid conditions and reviewing the plan as a whole rather than in isolation."},
 ],
 "adhd-autism/26": [
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "Read the section on assessment in adults, including the use of informant history and retrospective evidence."},
  {title: "NHS: ADHD in children and young people", url: "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/", note: "The NHS material describes the childhood presentation that adult assessment must reconstruct."},
 ],
 "adhd-autism/27": [
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "The guideline addresses assessment in children with limited language and the adaptations required."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The overview notes that autism occurs across the range of intellectual ability, which the diagnostic rate does not reflect."},
 ],
 "adhd-autism/28": [
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "The guideline requires consideration of language and cultural context in assessment, which is the point this lesson develops."},
  {title: "OpenStax Psychology 2e, 15.1: What are psychological disorders", url: "https://openstax.org/books/psychology-2e/pages/15-1-what-are-psychological-disorders", note: "The chapter on classification shows how diagnostic categories encode cultural expectations about behaviour."},
 ],
 "adhd-autism/29": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "Read what the guideline expects a diagnostic report to inform, including the plan that follows the label."},
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The support guideline is organised around recommendations, which is the model for the functional section of a report."},
 ],
 "adhd-autism/30": [
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline discusses the risks of both missed and inappropriate diagnosis, which is this lesson's pair of errors."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The overview's emphasis on early identification shows the service logic that produces both over and under diagnosis."},
 ],
 "adhd-autism/31": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The support guideline recommends functional assessment before behavioural intervention, which is the core of this lesson."},
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "The guideline asks clinicians to consider what a behaviour communicates, particularly where communication is limited."},
 ],
 "adhd-autism/32": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "Read the recommendations on environmental and classroom adjustments, which are the accommodations with the best support."},
  {title: "NHS: ADHD in children and young people", url: "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/", note: "The NHS page lists school supports that families can request, which makes the list concrete."},
 ],
 "adhd-autism/33": [
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The overview describes organisational difficulty in functional terms, which is what externalising addresses."},
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline's non pharmacological recommendations include structured support and environmental change."},
 ],
 "adhd-autism/34": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The sensory environment pages describe the adjustments that reduce load, which is the design argument here."},
  {title: "NHS: autism", url: "https://www.nhs.uk/conditions/autism/", note: "The NHS page suggests practical environmental changes, which are the cheapest interventions in the lesson."},
 ],
 "adhd-autism/35": [
  {title: "NHS: autism", url: "https://www.nhs.uk/conditions/autism/", note: "The NHS sleep section puts behavioural approaches first and describes the routine and light measures."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The overview mentions sleep problems as a co-occurring issue that needs its own assessment."},
 ],
 "adhd-autism/36": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The communication pages describe literal interpretation and the value of explicit, written information."},
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The guideline recommends visual supports and adapted communication, which is the evidence behind this lesson."},
 ],
 "adhd-autism/37": [
  {title: "OpenStax Psychology 2e, 12.1: What is social psychology", url: "https://openstax.org/books/psychology-2e/pages/12-1-what-is-social-psychology", note: "The social psychology chapter on group behaviour explains why interest based groups produce friendship."},
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's social pages describe what autistic adults found helpful, which is the peer mediated approach."},
 ],
 "adhd-autism/38": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The guideline includes parent training and support as a recommended intervention, not an optional extra."},
  {title: "NHS: autism", url: "https://www.nhs.uk/conditions/autism/", note: "The NHS page describes the support available to families, which is the practical capacity argument here."},
 ],
 "adhd-autism/39": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "Read the recommendations on independence and daily living skills, which are framed as teachable routines."},
  {title: "OpenStax Psychology 2e, 9.3: Stages of development", url: "https://openstax.org/books/psychology-2e/pages/9-3-stages-of-development", note: "The developmental chapter's account of transitions explains why independence skills fail at points of change."},
 ],
 "adhd-autism/40": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline discusses workplace and educational support, which is the accommodation side of the disclosure decision."},
  {title: "NHS: ADHD in children and young people", url: "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/", note: "The NHS page describes what support can be requested, which is the practical list this lesson organises."},
 ],
 "adhd-autism/41": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "Read the pharmacological recommendations for first line options and the requirement to review response."},
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The NIMH treatment section describes stimulant effects and the trial and error of finding a working dose."},
 ],
 "adhd-autism/42": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline lists the monitoring required on medication, including height, weight, blood pressure and heart rate."},
  {title: "NHS: ADHD in children and young people", url: "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/", note: "The NHS page describes common side effects and when to seek advice, which is the safety information in plain language."},
 ],
 "adhd-autism/43": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "Read the section on non-stimulant options and the circumstances in which they are preferred."},
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The overview compares stimulant and non-stimulant treatment, including onset and effect size differences."},
 ],
 "adhd-autism/44": [
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline discusses medication for co-occurring conditions and cautions against treating core features."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The overview distinguishes treating co-occurring conditions from treating autism itself, which is the lesson's argument."},
 ],
 "adhd-autism/45": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The guideline restricts antipsychotic use and requires monitoring, which is the regulatory form of this lesson's warning."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline notes the risks of sedation and metabolic effects in long term use."},
 ],
 "adhd-autism/46": [
  {title: "OpenStax Psychology 2e, 16.2: Types of treatment", url: "https://openstax.org/books/psychology-2e/pages/16-2-types-of-treatment", note: "The treatment chapter describes the main psychological approaches and what each is designed to change."},
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline recommends adapted psychological support alongside or instead of medication for some people."},
 ],
 "adhd-autism/47": [
  {title: "OpenStax Psychology 2e, 16.2: Types of treatment", url: "https://openstax.org/books/psychology-2e/pages/16-2-types-of-treatment", note: "The treatment chapter shows how outcome measures shape what a therapy appears to achieve."},
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The NIMH treatment pages report effect sizes for the main options, which is the comparison this lesson teaches you to read."},
 ],
 "adhd-autism/48": [
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The overview states that there is no cure and warns against treatments marketed without evidence."},
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The guideline advises against several unproven interventions, which is the institutional version of this lesson's warning."},
 ],
 "adhd-autism/49": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "Read the review and monitoring recommendations for what should be measured and when."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The guideline's review cycle shows the intervals at which a treatment plan is reassessed."},
 ],
 "adhd-autism/50": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline emphasises shared decision making and the option of stopping treatment, which is this lesson's structure."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline discusses discontinuation and review, including the risks of abrupt withdrawal."},
 ],
 "adhd-autism/51": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The support guideline describes the education entitlements that follow from a diagnosis, which is the legal structure in practice."},
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "The recognition guideline explains what evidence services require, which is what an accommodation request must supply."},
 ],
 "adhd-autism/52": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's health care pages describe the barriers autistic people meet in appointments and waiting rooms."},
  {title: "NHS: autism", url: "https://www.nhs.uk/conditions/autism/", note: "The NHS page describes reasonable adjustments in health settings, which is the low cost list in this lesson."},
 ],
 "adhd-autism/53": [
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline addresses employment and the support that improves retention, not only hiring."},
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The employment pages describe the gap and the adjustments that make work sustainable."},
 ],
 "adhd-autism/54": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The burnout material describes the experience and the recovery conditions in the community's own terms."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline notes that sustained masking can lead to exhaustion and crisis, which supports the distinction from depression."},
 ],
 "adhd-autism/55": [
  {title: "NIMH: autism spectrum disorder, publication", url: "https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder", note: "The publication describes what research is funded and why, which is the agenda this lesson asks you to examine."},
  {title: "WHO fact sheet: autism spectrum disorders", url: "https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders", note: "The fact sheet's framing of research priorities is an example of how institutions set the questions."},
 ],
 "adhd-autism/56": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The guideline recommends behavioural approaches with stated goals, which is the evidence side of this contested lesson."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The overview describes behavioural interventions without addressing the criticism, which is why this lesson supplies it."},
 ],
 "adhd-autism/57": [
  {title: "WHO fact sheet: autism spectrum disorders", url: "https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders", note: "The fact sheet's language about autism is a useful study in how institutional wording frames the condition."},
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's position on cure and prevention is the clearest statement of the argument in this lesson."},
 ],
 "adhd-autism/58": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's media and representation material covers the tragedy and inspiration framing described here."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The clinical description is conventional and sober, which is a useful contrast with media portrayals."},
 ],
 "adhd-autism/59": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "Read the guideline's recommendations as a list of defaults, which is how a support plan should be assembled."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline's review structure is the model for the monthly review in this lesson."},
 ],
 "adhd-autism/60": [
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The NIMH pages are a test case for the audit: a well sourced overview that still cannot tell you what will work for you."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The guideline states the strength of its recommendations, which is the habit the capstone asks you to apply to any claim."},
 ],
 "adhd-autism/61": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's pages on autistic women describe camouflaging and the late recognition that follows it."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline notes that women are often diagnosed later and after a period of mental health treatment."},
 ],
 "adhd-autism/62": [
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "Read the adult guideline's discussion of diagnosis in later life and the value of an accurate lifelong account."},
  {title: "NHS: what is autism", url: "https://www.nhs.uk/conditions/autism/what-is-autism/", note: "The NHS explanation of autism as a lifelong condition is the frame this lesson contrasts with an acquired decline."},
 ],
 "adhd-autism/63": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "Read the support recommendations for children and young people, including those with learning disability and limited communication."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The overview notes the range of intellectual ability, which the diagnostic rate in this group does not reflect."},
 ],
 "adhd-autism/64": [
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline addresses pregnancy and the postnatal period as points when support needs change."},
  {title: "NHS: ADHD in children and young people", url: "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/", note: "The NHS page describes treatment and review, which is the frame for planning medication around pregnancy."},
 ],
 "adhd-autism/65": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's material on gender identity describes the community's experience in its own terms."},
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The clinical overview notes the range of co-occurring presentations without pathologising identity."},
 ],
 "adhd-autism/66": [
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "The under 19s guideline requires consideration of language and cultural context in recognition and referral."},
  {title: "OpenStax Psychology 2e, 15.1: What are psychological disorders", url: "https://openstax.org/books/psychology-2e/pages/15-1-what-are-psychological-disorders", note: "The classification chapter shows how diagnostic categories carry cultural expectations about behaviour."},
 ],
 "adhd-autism/67": [
  {title: "NHS: generalised anxiety disorder", url: "https://www.nhs.uk/mental-health/conditions/generalised-anxiety-disorder/", note: "Read the NHS description of generalised anxiety, then compare it with anxiety driven by an unpredictable environment."},
  {title: "NIMH: anxiety disorders", url: "https://www.nimh.nih.gov/health/topics/anxiety-disorders", note: "The NIMH overview describes the disorders and the treatments with the best evidence, including adapted therapy."},
 ],
 "adhd-autism/68": [
  {title: "NIMH: depression", url: "https://www.nimh.nih.gov/health/topics/depression", note: "The depression overview describes the symptoms and the treatments, which is the frame for distinguishing depression from burnout."},
  {title: "NIMH: suicide prevention", url: "https://www.nimh.nih.gov/health/topics/suicide-prevention", note: "Read the suicide prevention pages for the direct questions and the warning signs, which is the practical content of this lesson."},
 ],
 "adhd-autism/69": [
  {title: "NIMH: autism spectrum disorder", url: "https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd", note: "The overview notes feeding and eating differences as a co-occurring issue rather than a behavioural choice."},
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's material describes sensory based food restriction from the inside, which is the mechanism this lesson treats."},
 ],
 "adhd-autism/70": [
  {title: "NHS: autism", url: "https://www.nhs.uk/conditions/autism/", note: "The NHS sleep section distinguishes difficulty falling asleep from other sleep problems and describes when to seek help."},
  {title: "NIMH: attention-deficit/hyperactivity disorder", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", note: "The overview notes that sleep problems can mimic the condition, which is the reason for assessing breathing first."},
 ],
 "adhd-autism/71": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The support guideline describes the school based provision that a plan should specify, which is the content of this lesson."},
  {title: "NICE guideline CG128: autism in under 19s, recognition and referral", url: "https://www.nice.org.uk/guidance/cg128", note: "The recognition guideline shows what evidence a school and a service need before provision is agreed."},
 ],
 "adhd-autism/72": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The guideline addresses transition planning as a distinct process rather than an administrative handover."},
  {title: "National Autistic Society: employment", url: "https://www.autism.org.uk/advice-and-guidance/topics/employment", note: "The employment material describes what happens to young people leaving education, which is the other half of the cliff."},
 ],
 "adhd-autism/73": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The ADHD guideline covers support in education, including the accommodations that matter at college and university."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline describes the support needs of students and the risk of crisis at transition."},
 ],
 "adhd-autism/74": [
  {title: "National Autistic Society: employment", url: "https://www.autism.org.uk/advice-and-guidance/topics/employment", note: "Read the employment pages for the adjustments that autistic adults report as making work sustainable."},
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline recommends workplace adjustments and review, which is the structure of the request in this lesson."},
 ],
 "adhd-autism/75": [
  {title: "OpenStax Psychology 2e, 12.1: What is social psychology", url: "https://openstax.org/books/psychology-2e/pages/12-1-what-is-social-psychology", note: "The social psychology chapter on relationships and attraction supplies the implicit rules this lesson makes explicit."},
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's relationships material describes the barriers and the education that helps, in plain language."},
 ],
 "adhd-autism/76": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "The guideline includes parent and carer support as part of the child's plan, which is the frame for supporting a neurodivergent parent."},
  {title: "NHS: ADHD in children and young people", url: "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/", note: "The NHS page describes family support and the strain on parents, which is the load this lesson addresses."},
 ],
 "adhd-autism/77": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline's practical support recommendations include structure and routine, which is what automation supplies."},
  {title: "NHS: ADHD in children and young people", url: "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/", note: "The NHS page describes the organisational difficulties in daily life that produce the administrative load."},
 ],
 "adhd-autism/78": [
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The guideline recommends that appointments review function and response, which is what preparing a summary supports."},
  {title: "NICE guideline CG142: autism spectrum disorder in adults", url: "https://www.nice.org.uk/guidance/cg142", note: "The adult guideline describes the assessment process, which is easier to use when the person brings a written account."},
 ],
 "adhd-autism/79": [
  {title: "National Autistic Society: what is autism", url: "https://www.autism.org.uk/what-is-autism", note: "The society's community pages describe peer support and its value, which is the benefit this lesson balances against risk."},
  {title: "OpenStax Psychology 2e, 12.1: What is social psychology", url: "https://openstax.org/books/psychology-2e/pages/12-1-what-is-social-psychology", note: "The social psychology chapter explains why shared identity increases trust, which is how misinformation spreads."},
 ],
 "adhd-autism/80": [
  {title: "NICE guideline CG170: autism in under 19s, support and management", url: "https://www.nice.org.uk/guidance/cg170", note: "Read the guideline's recommendations as the standards an advocacy plan can cite, which is the evidence section of the plan."},
  {title: "NICE guideline NG87: ADHD diagnosis and management", url: "https://www.nice.org.uk/guidance/ng87", note: "The ADHD guideline states what support should be provided and reviewed, which is the model for a specific request."},
 ],
};
