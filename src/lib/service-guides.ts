import { categories, findService } from "./services";

type Point = { title: string; text: string };
type FAQ = { question: string; answer: string };
type Family = {
  overview: string[];
  mechanism: string;
  options: Point[];
  applications: Point[];
  checks: string[];
  installation: string[];
  care: string[];
  quoteFactors: string[];
  prepare: string[];
  faqs: FAQ[];
};
type Product = {
  overview: string[];
  mechanism: string;
  options: Point[];
  faq: FAQ;
};
const point = (title: string, text: string): Point => ({ title, text });
const faq = (question: string, answer: string): FAQ => ({ question, answer });

const families: Record<string, Family> = {
  "rolling-shutters": {
    overview: [
      "A rolling shutter closes an opening with an interlocking curtain that travels in side guides and coils above the entrance. It is useful where a swinging door would occupy working space, obstruct a pavement or interfere with loading. The curtain, supporting assembly and operating method need to be selected together rather than treating the shutter as a sheet of metal alone.",
      "Sahu Fabrication Works offers shutter options for shops, garages, storage areas and other premises. Your opening size, frequency of use, visibility requirements and preferred operation form the starting point. We discuss the material, finish, locking arrangement and installation scope before confirming a suitable configuration for the site.",
    ],
    mechanism:
      "The curtain moves vertically between guide channels and winds around a barrel above the opening. Depending on the configuration, it is moved by hand, through a geared mechanism or by an electric motor. Correct alignment and an operating system matched to the curtain are important for practical daily use. Available headroom, fixing surfaces and access for servicing influence the arrangement.",
    options: [
      point(
        "Operating method",
        "Manual handling, geared operation and motorised movement suit different opening sizes and usage patterns. Discuss who will operate the shutter, how often it will move and what should happen during a power interruption.",
      ),
      point(
        "Curtain material and visibility",
        "Steel, aluminium, polycarbonate and perforated configurations have different visual and practical characteristics. A transparent shutter and an opaque shutter solve different needs; the selection should reflect the intended use of the premises.",
      ),
      point(
        "Finish and surroundings",
        "Exposure to rain, dust and frequent handling influences the finish and cleaning requirements. Confirm the colour, surface preparation and treatment of surrounding fabricated components as part of the quotation.",
      ),
      point(
        "Access and locking",
        "Consider whether the entrance is approached from inside, outside or both. Locks, controls and any agreed override need to be accessible to authorised users while remaining compatible with the chosen operating system.",
      ),
    ],
    applications: [
      point(
        "Retail premises",
        "Shopfronts and commercial units where a compact closure is needed after business hours, with visibility through the curtain discussed where relevant.",
      ),
      point(
        "Garages and storage",
        "Vehicle openings, storerooms and service areas where clear passage, daily handling and the available space above the opening matter.",
      ),
      point(
        "Industrial openings",
        "Workshops and larger premises where operating frequency, loading movement and suitable supports require a site-specific discussion.",
      ),
    ],
    checks: [
      "Measure the clear opening width and height, with space above and beside the opening recorded separately.",
      "Check the condition and suitability of the wall, frame or other proposed fixing surface.",
      "Identify obstructions such as pipes, signboards, wiring and changes in floor level.",
      "For powered operation, plan electrical provision, control position and the agreed emergency operating arrangement.",
      "Review pedestrian movement and keep the shutter travel area clear; protective devices must suit the selected system.",
    ],
    installation: [
      "Installation scope is confirmed after reviewing the opening and supports. The curtain, guides, barrel and related components must be aligned as an assembly. Work involving existing supports, removal of an old shutter, finishing around the opening or electrical connections should be identified before the job is agreed.",
      "On completion, the intended opening and closing movement, locking and agreed controls should be demonstrated. For a motorised system, discuss the selected safety features, operating instructions and power-failure procedure. Structural work and electrical work need appropriately qualified assessment and execution where required.",
    ],
    care: [
      "Keep the travel path clear and remove loose debris from accessible guide areas. Clean the curtain using a method appropriate to its material and finish. Do not force a shutter that has become stiff, uneven or unusually noisy; arrange inspection so the cause can be identified.",
      "Follow the instructions for the supplied mechanism and any motor or control equipment. Spring assemblies, drive components and electrical parts should be handled by a suitable technician. Ask which checks and service intervals apply to the actual system installed at your premises.",
    ],
    quoteFactors: [
      "Clear opening size and the curtain configuration",
      "Material, profile and requested finish",
      "Manual, geared or motorised operation and controls",
      "Guide, barrel, supporting frame and locking requirements",
      "Removal, access, transport, electrical and installation scope",
    ],
    prepare: [
      "Opening measurements and photographs of both sides",
      "Site location and access constraints",
      "Daily opening frequency and preferred operation",
      "Material, visibility and colour preferences",
      "Details of an existing shutter if replacement or adaptation is being discussed",
    ],
    faqs: [
      faq(
        "How do I choose between manual and motorised operation?",
        "Consider the opening dimensions, expected handling effort, frequency of use and the people who will operate it. Motorisation also introduces electrical, control and power-failure considerations. We review these factors with the proposed curtain before recommending a configuration.",
      ),
      faq(
        "Can a shutter be made for an existing opening?",
        "An existing opening can be assessed for a suitable arrangement. Width and height alone are not enough: headroom, side space, fixing surfaces, obstructions and the condition of any existing frame also need to be checked.",
      ),
      faq(
        "What should I compare in shutter quotations?",
        "Compare the complete scope: curtain material and profile, operating mechanism, guides, barrel, finish, locking, controls and installation. Identify removal, electrical work, supporting repairs and transport separately so differences between proposals are clear.",
      ),
      faq(
        "How much will the shutter cost and how long will it take?",
        "Both depend on the measured opening, material, operation, finish, site access and agreed installation work. Send the relevant details for an itemised discussion. Price and scheduling are confirmed for the project rather than estimated from an image alone.",
      ),
    ],
  },
  "gates-and-doors": {
    overview: [
      "Gates, safety doors and grilles help define access to a property while fitting the way people and vehicles move through it. Their layout affects everyday convenience as much as their appearance. A gate that looks suitable in a photograph may need a different arrangement when the actual entrance, available movement space and fixing points are considered.",
      "Our range includes fabricated and MS gates, manual and motorised sliding gates, safety doors and MS grilles. We discuss the entrance dimensions, opening pattern, infill design and finish with you. The proposed frame, operating hardware and installation scope are then considered as a complete assembly for the premises.",
    ],
    mechanism:
      "A hinged gate or door turns around its fixing points, while a sliding gate moves sideways along a planned travel path. A fixed grille remains in place and is designed around its mounting location. The frame, hardware and supports must suit the selected arrangement. Motorised movement additionally requires appropriate controls, power provision and a review of trapping and movement areas.",
    options: [
      point(
        "Movement and clearance",
        "Choose a hinged or sliding layout according to the entrance and the space available for the complete opening movement. Vehicle turning space, pedestrian access and adjacent walls should be included in the discussion.",
      ),
      point(
        "Frame and infill design",
        "Discuss open bars, sheeted areas, grille patterns and other design preferences in relation to privacy, visibility and practical use. Connections, edges and the supporting frame are as important as the visible pattern.",
      ),
      point(
        "Hardware and finish",
        "Hinges, rollers, guides, stops, handles and locks need to suit the selected product. Surface preparation and the chosen coating should be agreed, especially where the installation is exposed to weather.",
      ),
      point(
        "Manual or powered access",
        "For a motorised gate, discuss users, controls, electrical provision, manual release and the selected safety devices. Access control equipment is included only where it forms part of the agreed scope.",
      ),
    ],
    applications: [
      point(
        "Homes and buildings",
        "Residential entrances, safety doors and window or opening grilles, with access and any emergency-use requirements reviewed for the location.",
      ),
      point(
        "Society and parking entrances",
        "Entrances used by residents, visitors and vehicles, where movement space and separation of pedestrian access need consideration.",
      ),
      point(
        "Shops and commercial premises",
        "Access points for staff, deliveries and customers where locking, opening direction and day-to-day handling must fit the operation.",
      ),
    ],
    checks: [
      "Record entrance dimensions and the space needed for the full swing or slide.",
      "Review existing pillars, walls, floors and proposed mounting points.",
      "Check the ground level, drainage and obstacles along a sliding gate's travel path.",
      "Consider pedestrian routes, visibility and access for authorised users.",
      "For motorised gates, agree the control, release and safety arrangements before the system is selected.",
    ],
    installation: [
      "The fixing arrangement depends on the actual supports and the proposed movement of the gate or door. Supporting civil work, changes to existing pillars or floors, track preparation and electrical work should be identified separately so the scope is clear. Where the supporting structure needs assessment, obtain the appropriate professional input before fabrication proceeds.",
      "Fitting includes checking the intended alignment, movement, stops and agreed hardware. The gate should be demonstrated through its normal travel without obstructions. Motorised systems require the selected controls and protective features to be set up and explained; automation is not simply a motor added to an unsuitable gate.",
    ],
    care: [
      "Keep the movement path, accessible tracks and drainage areas clear of loose material. Check for visible coating damage, loose components or changes in alignment. If movement becomes heavy, unstable or noisy, stop forcing the product and arrange an inspection.",
      "Use locks, releases and controls according to the supplied instructions. Rollers, hinges, drive components and safety devices need the care specified for the fitted system. Do not adjust a motor or remove a protective device to overcome an operating problem.",
    ],
    quoteFactors: [
      "Entrance size, gate or door layout and the number of sections",
      "Frame, infill pattern, material and finish",
      "Hinges, rollers, guides, locks and operating hardware",
      "Motorisation, controls and agreed safety equipment",
      "Mounting supports, site preparation, removal and installation access",
    ],
    prepare: [
      "Entrance photographs and clear dimensions",
      "Required swing direction or available sliding space",
      "Pedestrian and vehicle access needs",
      "A sketch or reference image of the preferred design",
      "Information about existing supports and any requested automation",
    ],
    faqs: [
      faq(
        "Is a sliding gate suitable for every entrance?",
        "A sliding gate needs sufficient sideways travel space and a suitable support and guidance arrangement. The entrance, ground level, drainage and nearby obstacles must be reviewed. Where that space is unavailable, another layout may be more practical.",
      ),
      faq(
        "Can an existing gate be motorised?",
        "An existing gate needs inspection before an automation proposal can be made. Its movement, frame condition, hardware and supports must be suitable, and the electrical, release and protective arrangements need to be planned. Motorisation is not automatically suitable for every gate.",
      ),
      faq(
        "Can I choose the grille or gate design?",
        "Bring a reference image or sketch so the proportions, infill, privacy and finish can be discussed. The final layout must also suit the opening, frame and mounting arrangement. Details are agreed for fabrication rather than copied without checking the site.",
      ),
      faq(
        "Are civil work and electrical work part of the quote?",
        "They are included only where specifically agreed. Ask for the scope to identify supporting work, track preparation, electrical connections, removal and finishing separately so responsibilities are clear before work begins.",
      ),
    ],
  },
  "aluminium-work": {
    overview: [
      "Aluminium fabrication is used to form framed openings and assemblies for homes, offices and commercial spaces. With sliding windows, the arrangement of tracks and moving panels influences how the opening can be used. The right layout depends on ventilation, access for cleaning, surrounding finishes and the dimensions of the actual opening.",
      "Sahu Fabrication Works offers aluminium sliding windows, aluminium fabrication and window installation discussions. We consider the frame layout, selected profiles, infill and hardware alongside the site conditions. Measurements, finish preferences and installation responsibilities are confirmed before the work is priced and scheduled.",
    ],
    mechanism:
      "In a sliding window, panels move horizontally within a framed track arrangement. The number of tracks and panels determines which portions can open and where panels overlap. Profiles, rollers, locks, glazing or other infill, seals and drainage details work together; choosing a frame by appearance alone does not establish its suitability for the opening.",
    options: [
      point(
        "Tracks and panel layout",
        "Discuss the required opening pattern, ventilation and space available for moving panels. Panel number and proportions should be considered with practical handling and cleaning access.",
      ),
      point(
        "Profiles and infill",
        "Profile selection and the proposed glass or other infill depend on the dimensions, exposure and intended use. Any special performance requirement needs to be identified and assessed rather than assumed from the material name.",
      ),
      point(
        "Hardware and finish",
        "Rollers, locks, handles and seals influence everyday use. Discuss the preferred frame colour or finish and confirm which components are included in the proposed system.",
      ),
      point(
        "Opening preparation",
        "Consider existing frames, surrounding tiles or plaster, sill levels and the fixing surface. Clarify removal, making good and finishing before agreeing the installation scope.",
      ),
    ],
    applications: [
      point(
        "Residential windows",
        "Bedrooms, living spaces and other suitable openings where ventilation, cleaning access and the surrounding interior finishes matter.",
      ),
      point(
        "Office and retail spaces",
        "Framed openings selected around the layout, day-to-day use and the appearance of the premises.",
      ),
      point(
        "Replacement and renovation",
        "Existing openings assessed for new frames, with removal, support condition and making-good responsibilities discussed before installation.",
      ),
    ],
    checks: [
      "Measure the opening at relevant points and check whether the surrounding surfaces are level and suitable.",
      "Discuss panel proportions, ventilation and the required opening direction.",
      "Review rain exposure, sill details and drainage paths for the selected arrangement.",
      "Identify nearby finishes, access restrictions and cleaning needs.",
      "Confirm proposed infill and any additional safety or performance requirements with a suitable specification.",
    ],
    installation: [
      "Frame fitting depends on accurate measurements and a suitable opening. Existing-frame removal, civil preparation, protection of adjoining finishes and making good should be agreed separately where applicable. Frame fixing, track alignment, panel fitting and perimeter treatment need to suit the selected system and the actual site.",
      "At handover, review the intended sliding movement, closing, locking and accessible drainage or cleaning points. Rain, sound and other performance depend on the complete selected assembly and installation conditions. A general description of aluminium windows is not a promise of a tested performance rating.",
    ],
    care: [
      "Keep accessible tracks free of loose dust and debris so panels do not have to move over accumulated material. Clean frames and infill using products suitable for their finishes, and avoid abrasive methods that may mark surfaces or damage seals.",
      "If a panel becomes difficult to move, a lock no longer aligns or water collects unexpectedly, arrange a review of the assembly. Do not force panels or block drainage paths. Follow the care instructions for the hardware, infill and seals actually supplied.",
    ],
    quoteFactors: [
      "Opening dimensions and number of window assemblies",
      "Track and panel configuration",
      "Selected profiles, glass or other infill and hardware",
      "Frame finish and perimeter-treatment requirements",
      "Existing-frame removal, site preparation, access and installation scope",
    ],
    prepare: [
      "Photographs and approximate opening sizes",
      "Preferred panel and track arrangement",
      "Ventilation, privacy and cleaning requirements",
      "Colour or design references",
      "Details of existing frames, surrounding finishes and site access",
    ],
    faqs: [
      faq(
        "How many tracks should a sliding window have?",
        "There is no single arrangement for every opening. The panel layout, usable opening, ventilation and cleaning access should be discussed together. A suitable configuration depends on the measured opening and how you intend to use it.",
      ),
      faq(
        "Is glass included in aluminium fabrication?",
        "The quotation should identify the proposed infill and whether it is included. Glass type, dimensions, hardware and any special requirements need to be agreed for the particular assembly rather than assumed from a general service name.",
      ),
      faq(
        "Can old windows be replaced without affecting nearby finishes?",
        "The effect on plaster, tiles, sills and other finishes depends on the existing frame and fixing method. Inspect the opening and agree removal, protection and making-good responsibilities before work starts.",
      ),
      faq(
        "Will aluminium windows stop all rain and outside noise?",
        "Performance depends on the complete selected system, the site exposure and installation details. Discuss the required outcome in advance. Specific water, sound or other performance ratings should only be stated where supported by the actual specified assembly.",
      ),
    ],
  },
  "sheds-and-awnings": {
    overview: [
      "Sheds and awnings provide cover for parking, entrances and other usable outdoor areas. They need to fit the available space without creating problems for access, drainage or the surrounding building. The roof material is only one part of the work: the frame, supports, connections and intended weather exposure also need to be considered.",
      "Our service covers car parking sheds and awnings discussed for individual premises. Share the area to be covered, intended use and available fixing locations. The proposed layout, materials, finish and installation scope are reviewed before a quotation; any required structural assessment or property approval should be identified at the planning stage.",
    ],
    mechanism:
      "A supporting frame carries the selected roof or cover material and transfers loads to its agreed support points. The form, slope, span and connections affect clearance, rainwater movement and maintenance access. A wall-mounted awning and a freestanding parking shed can have very different support requirements, even when they cover a similar area.",
    options: [
      point(
        "Covered area and clearance",
        "Start with the usable area, vehicle or pedestrian movement and the height required beneath the cover. Keep doors, windows, turning space and maintenance access in the discussion.",
      ),
      point(
        "Supporting arrangement",
        "Consider where columns, wall connections or other supports may be located. Existing walls and slabs should not be treated as suitable fixing points without the necessary assessment.",
      ),
      point(
        "Roof material and drainage",
        "Discuss the proposed covering, slope and the intended rainwater route. Light, shade, cleaning and the relationship to neighbouring areas also influence the selection.",
      ),
      point(
        "Finish and property conditions",
        "Agree the frame finish, appearance and any requirements from the owner or housing society. Approval and structural responsibilities should be settled before fabrication.",
      ),
    ],
    applications: [
      point(
        "Car parking",
        "A cover planned around vehicle bays, doors and turning movement, with the support positions checked against practical access.",
      ),
      point(
        "Building entrances",
        "Covered approaches or entrances where pedestrian clearance, drainage and the relationship to the building need careful review.",
      ),
      point(
        "Outdoor work areas",
        "Suitable premises where a defined covered space is proposed and the required supports, weather exposure and use can be assessed.",
      ),
    ],
    checks: [
      "Measure the area and identify the required clear height and movement space.",
      "Review span, exposure and support locations with appropriate structural input where needed.",
      "Plan the roof slope and rainwater route without directing water into unsuitable areas.",
      "Check property-owner, society or authority permissions that apply to the proposed work.",
      "Identify erection access, surrounding services and protection of occupied areas.",
    ],
    installation: [
      "Installation planning includes how the frame will be supported, transported and erected at the site. Foundations, wall or slab connections, structural design, drainage work and civil preparation should be identified explicitly in the scope. These matters depend on the actual premises and may require separate professional input.",
      "The completed arrangement should be reviewed for the agreed clearances, support details and rainwater route. Roof work involves work at height and must be planned accordingly. A quotation based only on the covered area cannot confirm every structural, access or finishing requirement.",
    ],
    care: [
      "Keep accessible drainage routes clear and check periodically for visible damage, loose coverings or deterioration of the finish. Cleaning methods should suit the selected roof and frame materials. Any abnormal movement, leakage or damaged connection needs assessment rather than a temporary adjustment made without checking the cause.",
      "Do not climb on a roof or assume it can carry added equipment, storage, signage or a new enclosure. Altering a shed or awning can change its loading and drainage conditions. Arrange a suitable review before adding weight or changing the structure.",
    ],
    quoteFactors: [
      "Covered area, clear height and support layout",
      "Frame, roofing material and finish",
      "Structural design, foundations and connection requirements",
      "Drainage and surrounding civil work",
      "Transport, erection access and work-at-height arrangements",
    ],
    prepare: [
      "Site photographs and a sketch of the covered area",
      "Required clearance and vehicle or pedestrian routes",
      "Proposed support locations",
      "Roof and finish preferences",
      "Available permissions and any structural drawings or assessments",
    ],
    faqs: [
      faq(
        "Can a shed be fixed to an existing wall or slab?",
        "That depends on the condition, construction and suitability of the existing structure. Do not assume a convenient surface is a suitable support. The fixing arrangement should be assessed and agreed with the required professional input before work proceeds.",
      ),
      faq(
        "What determines the roof material?",
        "The intended cover, span, weather exposure, light preference, appearance and maintenance needs all matter. The supporting frame and drainage arrangement must be considered with the covering, not selected independently after the frame is made.",
      ),
      faq(
        "Are approvals or structural drawings included?",
        "Discuss these at the enquiry stage. Property permission, structural design, civil work and related professional services are separate responsibilities unless expressly included in the agreed scope.",
      ),
      faq(
        "Can I extend the cover later?",
        "A later extension can affect loads, supports, connections and drainage. Keep future plans in the initial discussion, and arrange a new assessment before extending or enclosing an existing shed or awning.",
      ),
    ],
  },
  "general-fabrication": {
    overview: [
      "General fabrication turns an agreed requirement into a made-to-fit metal assembly. The starting point may be a drawing, an existing opening, a building detail or a practical problem at the site. Clear dimensions and an understanding of the intended use are essential because a finished item must fit both its location and the work it is expected to do.",
      "Sahu Fabrication Works discusses general and construction-related fabrication for residential and commercial premises. We review the proposed form, material, finish and mounting arrangement with the information available. Load-bearing, structural or other specialist requirements must be supported by the appropriate design and professional assessment rather than inferred from a reference image.",
    ],
    mechanism:
      "Fabrication may involve preparing, cutting, forming and joining suitable metal sections into the agreed assembly. The exact operations depend on the drawing and the selected material. Dimensions, joint details, finish and fixing points should be settled before production so the manufactured item and the installation requirements remain consistent.",
    options: [
      point(
        "Purpose and dimensions",
        "Explain what the item is for, where it will be used and what it must connect to. Include access, clearances and any interaction with people, vehicles or other equipment.",
      ),
      point(
        "Material and construction",
        "Material, section and joining requirements should follow the intended use and any applicable drawing or specification. A visual preference alone cannot establish suitability for a structural duty.",
      ),
      point(
        "Finish and interfaces",
        "Discuss exposed edges, surface preparation, coating and the adjoining materials. Include mounting points and any finishing required around the completed installation.",
      ),
      point(
        "Drawings and responsibilities",
        "Identify which drawings are approved, who confirms dimensions and whether a designer, engineer or site representative must review details before fabrication.",
      ),
    ],
    applications: [
      point(
        "Residential and commercial metalwork",
        "Made-to-fit assemblies discussed for a particular opening, space or functional requirement.",
      ),
      point(
        "Building-related work",
        "Fabricated elements coordinated with the site team and the drawings or details supplied for the project.",
      ),
      point(
        "Custom requirements",
        "Ideas and reference images developed into an agreed scope after dimensions, construction and installation responsibilities are clarified.",
      ),
    ],
    checks: [
      "Record the intended use and confirm the dimensions at relevant points.",
      "Identify any load, movement or safety-critical requirement needing professional design.",
      "Check the receiving structure and the proposed fixing interfaces.",
      "Review access for transport, handling, installation and future inspection.",
      "Confirm drawings, finish requirements and responsibility for surrounding civil work.",
    ],
    installation: [
      "Fabrication and fitting should follow the agreed drawing or scope. Before work begins, clarify who checks site dimensions, prepares supports and approves any changes. Access, lifting, welding at the premises, power availability and protection of surrounding property may affect the method and schedule.",
      "On completion, review the installation against the agreed dimensions, fixing details and intended function. Structural suitability, specialist certification and performance testing are separate matters that require the appropriate specification and professional involvement where applicable.",
    ],
    care: [
      "Care depends on the material, finish and location. Keep accessible surfaces clean, inspect visible connections and repair coating damage using a compatible method. Any change in alignment, movement, corrosion or fixing condition should be assessed promptly.",
      "Do not add loads, alter supports or change the use of a fabricated item without reviewing its design. A component made for one purpose is not automatically suitable for another, even when the dimensions appear convenient.",
    ],
    quoteFactors: [
      "Drawing, dimensions and the complexity of the assembly",
      "Material, sections, quantities and joining requirements",
      "Surface preparation and finish",
      "Supporting work, fixing interfaces and access",
      "Transport, handling, installation and any agreed inspections",
    ],
    prepare: [
      "A drawing, sketch or clearly described requirement",
      "Dimensions and photographs of the intended location",
      "Any approved specification or structural detail",
      "Material and finish preferences",
      "Site contact, access arrangements and the intended project schedule",
    ],
    faqs: [
      faq(
        "Can you work from a sketch or reference photograph?",
        "A sketch or photograph is useful for an initial discussion. Fabrication still needs clear dimensions, construction details and an agreed scope. Structural or specialist elements may need approved drawings and additional assessment before they can be priced or made.",
      ),
      faq(
        "Can you select a material just from the appearance?",
        "Appearance is only one consideration. Intended use, exposure, fixing arrangement and any specified load or performance requirement influence the material and section. These details should be established rather than guessed from a picture.",
      ),
      faq(
        "Who supplies structural calculations or approvals?",
        "That responsibility should be identified at the outset. Where the proposed work needs structural design, certification or an approval, obtain the relevant professional input and confirm whether any associated service is included in the quotation.",
      ),
      faq(
        "How is custom fabrication priced?",
        "The price depends on the drawing, quantities, material, complexity, finish and fitting conditions. A clear scope helps separate fabrication from transport, civil preparation, electrical work or other site responsibilities.",
      ),
    ],
  },
  "site-safety-fittings": {
    overview: [
      "Site-safety and traffic fittings help organise movement within parking areas, private premises and construction-related work zones. Products such as speed breakers, expandable barriers, plastic barricades and flexible delineator posts have different purposes. Their usefulness depends on selecting the right item and placing it within a suitable site layout.",
      "We discuss supply and fitting requirements for the products listed in this range. Tell us whether the area is used by pedestrians, vehicles or both, whether the installation is temporary or fixed, and who controls the site. These products are not interchangeable with structural vehicle-restraint barriers or a complete traffic-management plan.",
    ],
    mechanism:
      "A speed breaker changes the road surface profile, an expandable barrier temporarily marks off an area, a plastic barricade helps define a boundary, and a delineator post visually guides movement. The placement and fixing arrangement depend on the chosen product, surface and site use. An individual fitting cannot establish that an entire route or work zone is safe.",
    options: [
      point(
        "Purpose of the fitting",
        "Identify whether you need speed management, a temporary pedestrian boundary, route separation or visual guidance. Select by function rather than treating every barrier as a vehicle-stopping device.",
      ),
      point(
        "Temporary or fixed use",
        "Products intended to be moved regularly need a suitable storage and deployment plan. Fixed fittings need compatible surfaces, positioning and a fixing method suited to the product.",
      ),
      point(
        "Visibility and access",
        "Consider sight lines, lighting, approach routes and the need to preserve pedestrian, emergency and delivery access. Any reflective features or signs should be selected for the intended conditions.",
      ),
      point(
        "Site approval",
        "The owner or responsible site team should agree the layout and any required permissions. Work affecting a public road or controlled access area must follow the requirements of the relevant authority.",
      ),
    ],
    applications: [
      point(
        "Parking and private premises",
        "Routes, approaches and boundaries planned by the property or facility team with both vehicle and pedestrian needs in mind.",
      ),
      point(
        "Construction-site organisation",
        "Defined access and work areas coordinated with the site's responsible safety and traffic-management personnel.",
      ),
      point(
        "Temporary restricted areas",
        "Areas marked off for a particular activity, provided the selected barrier suits the intended restriction and does not obstruct necessary access.",
      ),
    ],
    checks: [
      "Confirm who approves the proposed site layout and product positions.",
      "Identify pedestrian, vehicle, emergency and accessible routes that must remain usable.",
      "Check the condition, material and levels of surfaces where fittings will be fixed.",
      "Select the product for its stated purpose; do not assume impact-restraint or crash protection.",
      "Review visibility, drainage, surrounding services and inspection responsibilities.",
    ],
    installation: [
      "Before fitting, agree the product type, quantity, layout and the responsibilities for approval and surface preparation. Fixed products need a suitable receiving surface and the fixing arrangement specified for the selected item. Temporary products need a planned deployment method and a stable position appropriate to their intended use.",
      "The responsible site team should review the completed arrangement for the agreed access routes, visibility and operating needs. Installation of a fitting does not replace site supervision, signs, a traffic-management assessment or any authority approval. Specific ratings and certifications are confirmed only for the actual supplied product and agreed specification.",
    ],
    care: [
      "Inspect fittings for displacement, loose fixings, damaged panels or posts and reduced visibility. Keep surrounding areas clear of debris and check that temporary barriers have not been moved into a pedestrian or vehicle route. Damaged items should be assessed and replaced or repaired as appropriate.",
      "Follow the product's instructions for cleaning, ballast where applicable, fixing checks and storage. A flexible item is not necessarily suitable for repeated vehicle impact. Reassess the layout when traffic patterns, work zones or access needs change.",
    ],
    quoteFactors: [
      "Product type, size, quantity and agreed specification",
      "Fixed or temporary placement and the approved layout",
      "Surface condition and preparation required",
      "Fixings, compatible accessories and any agreed ballast provision",
      "Transport, site access, fitting and inspection scope",
    ],
    prepare: [
      "A site layout or photographs showing the intended positions",
      "Whether the area is private, public or part of a controlled work zone",
      "Purpose, quantities and product preferences",
      "Surface details and access requirements",
      "Approval requirements and the responsible site contact",
    ],
    faqs: [
      faq(
        "Can these fittings be installed on any road?",
        "No. Ownership, traffic conditions, surface suitability and the required approvals need to be established first. Work on a public road or within a controlled site must be coordinated with the relevant authority or responsible site team.",
      ),
      faq(
        "Will a plastic barricade stop a vehicle?",
        "A general plastic barricade should not be treated as a crash-rated vehicle-restraint system. Its actual purpose and any tested rating depend on the supplied product. Tell us if impact containment is a requirement so it can be addressed through an appropriate specification.",
      ),
      faq(
        "Who decides the spacing and position of posts or barriers?",
        "The layout should be agreed by the party responsible for the premises or traffic-management plan, taking account of movement, access and visibility. Spacing should not be selected solely by counting how many items fit into the available area.",
      ),
      faq(
        "Can temporary barriers be reused at another location?",
        "Possibly, if the item is designed for that use and remains in suitable condition. The new site still needs a review of its layout, stability, visibility and access needs. Moving a product does not automatically make the previous arrangement suitable for the new location.",
      ),
    ],
  },
  "pvc-fittings": {
    overview: [
      "PVC divider and corner fittings are finishing and joining profiles used around suitable panels, partitions and interior junctions. A small profile can affect the neatness of an edge, how two surfaces meet and whether the selected parts fit together properly. Shape and dimensions therefore matter as much as colour or appearance.",
      "Our PVC-fitting range covers divider and corner profiles discussed for the intended application. Bring a sample, section photograph or measured detail where possible. The profile, receiving material, fixing method and quantity are confirmed before ordering so a similar-looking but incompatible part is not selected by mistake.",
    ],
    mechanism:
      "A divider profile forms or finishes a junction between adjacent sections, while a corner profile addresses a change in direction or an exposed edge. The way a profile receives a panel and the way it is fixed depend on its actual section. These fittings should not be assumed to provide structural support or a special fire, impact or outdoor performance rating.",
    options: [
      point(
        "Section shape",
        "Identify the profile by its cross-section and the junction it needs to form. A front-view photograph may not show the panel-receiving dimensions or the fixing arrangement.",
      ),
      point(
        "Panel compatibility",
        "Confirm the material and thickness of the adjoining panels or surfaces. A profile that fits one panel system may not be suitable for another with a similar visible width.",
      ),
      point(
        "Finish and environment",
        "Discuss colour, visible edges, cleaning needs and the intended indoor or other location. Any exposure or performance requirement needs checking against the actual product selected.",
      ),
      point(
        "Lengths and quantities",
        "Plan the required lengths, corners, joints and cutting allowances. Confirm whether cutting, accessories and fitting are included in the supply discussion.",
      ),
    ],
    applications: [
      point(
        "Panel junctions",
        "Suitable adjoining panel edges where a compatible divider section is required.",
      ),
      point(
        "Corners and edges",
        "Changes in direction and edge-finishing details matched to the selected profile and receiving surfaces.",
      ),
      point(
        "Interior finishing",
        "Suitable partition or panel work where dimensions, colour and the fixing method have been checked together.",
      ),
    ],
    checks: [
      "Measure the panel thickness and the relevant receiving dimensions.",
      "Identify internal or external corners and any change in direction.",
      "Check the receiving surface and compatible fixing method.",
      "Confirm lengths, junctions, cutting allowances and visible finish.",
      "Declare any special performance or exposure requirement before selecting the product.",
    ],
    installation: [
      "Fitting starts with confirming the correct section and the surfaces it will join or finish. Cutting, alignment, joint positions and compatible fixing materials need to suit the actual product and the adjoining panels. Clarify whether the scope is supply only or includes cutting and fitting at the site.",
      "Review the finished junctions for the agreed appearance and fit. A decorative or finishing profile is not a substitute for a properly supported panel system. Where a project has a specialist specification, the exact selected component must be checked for compatibility with that specification.",
    ],
    care: [
      "Use a cleaning method appropriate to the profile and adjoining material, avoiding abrasive or incompatible products. Check visible joints and fixings where the area is subject to regular handling, movement or cleaning.",
      "If a profile loosens or a panel no longer sits correctly, assess the underlying junction rather than simply forcing the part back into place. Replacements should match the section and receiving dimensions, not only the visible colour.",
    ],
    quoteFactors: [
      "Divider or corner section and its dimensions",
      "Panel compatibility and requested finish",
      "Required lengths, quantities and accessories",
      "Cutting, jointing and fixing requirements",
      "Supply-only or fitting scope and site access",
    ],
    prepare: [
      "A sample or clear cross-section photograph",
      "Panel material and measured thickness",
      "Internal or external corner requirements",
      "Lengths, quantities and colour preference",
      "Details of the receiving surface and whether fitting is required",
    ],
    faqs: [
      faq(
        "Can a fitting be selected from a photograph?",
        "A photograph helps, especially when it shows the cross-section. Measurements or a sample are still useful because different profiles can look similar from the front. Panel thickness and receiving dimensions should be confirmed before ordering.",
      ),
      faq(
        "Are divider and corner fittings interchangeable?",
        "No. They address different junctions, and their section shapes vary. Select the profile for the actual panel arrangement and required finish rather than substituting one simply because its visible width is similar.",
      ),
      faq(
        "Does a PVC profile provide structural support?",
        "A general finishing profile should not be assumed to support a panel or carry loads. The panel system needs its own suitable support and fixing arrangement. Any special duty must be covered by the specified component and design.",
      ),
      faq(
        "Is cutting and fitting included?",
        "Confirm this when enquiring. Product supply, cutting, accessories and on-site fitting can involve different work, so the quotation should identify the agreed scope and the dimensions on which it is based.",
      ),
    ],
  },
};

function product(
  overview: string[],
  mechanism: string,
  options: Point[],
  question: string,
  answer: string,
): Product {
  return { overview, mechanism, options, faq: faq(question, answer) };
}

const products: Record<string, Product> = {
  "Gear rolling shutters": product(
    [
      "Gear rolling shutters use a geared operating arrangement to help raise and lower the curtain. They are worth discussing when direct hand operation would be inconvenient, but an electric drive is not the preferred solution. The opening dimensions, curtain weight and frequency of use influence whether this arrangement is appropriate.",
      "The practical details matter as much as the shutter itself: where the operator stands, how the handle or chain is reached, and how the shutter is secured after closing. We review these requirements alongside the material, guides, hood and finish.",
    ],
    "A manual input turns a geared mechanism connected to the shutter assembly. The gearing changes the relationship between operating effort and movement, so opening may involve more turns than a direct push-up arrangement. The actual mechanism and operating position are confirmed for the selected system; geared operation does not automatically mean electric operation.",
    [
      point(
        "Operating arrangement",
        "Discuss the available geared handle or chain arrangement, its position and the space needed to use it comfortably.",
      ),
      point(
        "Curtain and opening",
        "Match the selected curtain, barrel and guides to the measured opening rather than choosing the gear mechanism in isolation.",
      ),
      point(
        "Locking and access",
        "Confirm how the shutter will be secured and whether the operator needs access from inside, outside or both.",
      ),
      point(
        "Finish and exposure",
        "Choose the material and surface finish with the location, cleaning requirements and surrounding frontage in mind.",
      ),
    ],
    "Is a gear shutter the same as a motorised shutter?",
    "No. A geared shutter can be manually operated through a mechanical arrangement. A motorised shutter uses an electric drive. Confirm the proposed operating system explicitly when comparing quotations.",
  ),
  "Motorised rolling shutters": product(
    [
      "Motorised rolling shutters use an electric drive to open and close the curtain. They can suit shopfronts, garages, storage entrances and other openings where powered operation is useful. Selection starts with the opening and the way it will be used, including how frequently the shutter will move and who will operate it.",
      "We discuss the curtain specification, drive arrangement, controls and installation interfaces together. A motor should be selected for the actual shutter assembly and intended duty, rather than chosen solely from the width of the opening.",
    ],
    "The drive turns the shutter barrel or associated mechanism, winding the curtain above the opening and lowering it into the side guides. Controls, travel limits and any specified protective devices form part of the selected system. Electrical supply, isolation and a suitable response to a power interruption need to be planned before fitting.",
    [
      point(
        "Controls",
        "Discuss the required control position and whether a switch, remote or another compatible arrangement is appropriate.",
      ),
      point(
        "Operating duty",
        "Explain the expected opening frequency and periods of use so the drive can be selected accordingly.",
      ),
      point(
        "Power interruption",
        "Confirm the available manual release, alternative operation or backup option for the chosen system; none is assumed by default.",
      ),
      point(
        "Protective devices",
        "Review the movement area and the safety features required for the selected installation with the installer.",
      ),
    ],
    "Will the shutter work during a power cut?",
    "That depends on the drive and accessories specified. Some arrangements provide a suitable manual override or separately selected backup. Ask for the proposed power-failure procedure to be included in the specification and demonstrated at handover.",
  ),
  "Polycarbonate rolling shutters": product(
    [
      "Polycarbonate rolling shutters are an option where a closed frontage should retain visibility. They can be considered for retail displays and internal commercial openings where the appearance of the space behind the shutter matters. The panel system, connecting sections and framing determine the finished appearance.",
      "A transparent or translucent curtain needs careful selection for the intended location. Discuss visibility, lighting, cleaning, exposure and the required operating arrangement. A clear shutter is not automatically ventilated, scratch-proof or suitable for every external opening.",
    ],
    "Compatible polycarbonate sections form a curtain that moves within side guides and coils above the opening. The connection system, supporting profiles and permitted dimensions depend on the selected product. The complete assembly must be assessed together; the panel material alone does not establish a security, impact or fire rating.",
    [
      point(
        "Visibility",
        "Review a sample or product specification to understand transparency, joints and the effect of the supporting profiles.",
      ),
      point(
        "Exposure",
        "Confirm the intended indoor or outdoor use and any exposure limitations of the selected panel system.",
      ),
      point(
        "Operation",
        "Discuss manual or powered operation only where supported by the chosen curtain and opening specification.",
      ),
      point(
        "Cleaning",
        "Use the panel manufacturer's compatible cleaning method and avoid abrasive products that can mark the surface.",
      ),
    ],
    "Does a clear shutter also allow airflow?",
    "Not necessarily. Transparency describes visibility, while ventilation depends on actual openings in the curtain. Tell us whether visibility, airflow or both are needed so a suitable configuration can be discussed.",
  ),
  "Steel rolling shutters": product(
    [
      "Steel rolling shutters provide an opaque closing surface for shops, stores, workshops and other suitable openings. The finished assembly includes more than the visible curtain: guides, barrel, supporting connections, bottom section and locking all affect the installation.",
      "We discuss the measured size, intended use, material specification and finish before confirming the work. Steel thickness, curtain profile and operating mechanism should be specified for the requirement rather than inferred from appearance or an unsupported strength claim.",
    ],
    "Interconnected steel sections form a curtain that travels in side guides and coils around the barrel above the opening. Manual, geared or powered operation may be considered according to the selected assembly. The support and opening conditions determine how the shutter can be fixed and aligned.",
    [
      point(
        "Curtain specification",
        "Confirm the selected section, material and dimensions as part of the quotation.",
      ),
      point(
        "Operation",
        "Choose an appropriate manual, geared or motorised arrangement based on the opening and use.",
      ),
      point(
        "Surface finish",
        "Discuss coating preparation, colour and expected exposure, including how future damage can be maintained.",
      ),
      point(
        "Closing details",
        "Review the bottom edge, floor level, locking position and any required clearances.",
      ),
    ],
    "Can an existing steel shutter be motorised?",
    "Possibly, but the curtain, barrel, guides, balance, supports and available space need assessment first. A motor is not a substitute for repairing an unsuitable or damaged assembly.",
  ),
  "Aluminium rolling shutters": product(
    [
      "Aluminium rolling shutters use an aluminium curtain system for suitable commercial or residential openings. The choice is often influenced by appearance, handling and the available profile range, alongside the dimensions and operating requirement.",
      "The profile construction, finish, guides and supporting assembly should be reviewed as a complete system. Aluminium does not remove the need for appropriate fixing, compatible components or routine care, especially in exposed locations.",
    ],
    "The connected aluminium sections move vertically through side guides and coil into the space above the opening. The permitted span, operating method and supporting arrangement depend on the actual profile system. Material choice alone does not determine the performance of the installed shutter.",
    [
      point(
        "Profile system",
        "Discuss the available section and its suitability for the opening and intended use.",
      ),
      point(
        "Appearance",
        "Select the finish and colour with the surrounding frontage and maintenance needs in mind.",
      ),
      point(
        "Operation",
        "Confirm the compatible manual or powered arrangement for the selected curtain.",
      ),
      point(
        "Installation interfaces",
        "Review the fixing surfaces, headroom and contact with adjacent materials before finalising details.",
      ),
    ],
    "Is every aluminium shutter suitable for a large opening?",
    "No. Suitability depends on the profile system, dimensions, supports and operating arrangement. The opening should be measured and the proposed assembly confirmed before ordering.",
  ),
  "Powder-coated rolling shutters": product(
    [
      "Powder coating is a finish option for a suitable shutter substrate. It helps coordinate the shutter with a shopfront or building colour scheme, while the underlying curtain and operating system are selected separately.",
      "We discuss the material, surface preparation, colour and finishing scope together. A coating changes the surface finish; it does not by itself establish the shutter's strength, security classification or operating suitability.",
    ],
    "The coating is applied to suitably prepared compatible components using a controlled finishing process. The curtain still operates through its selected manual, geared or motorised mechanism. Areas of movement, contact and later site cutting need consideration so the finished assembly can be maintained appropriately.",
    [
      point(
        "Substrate",
        "Identify the shutter material and any existing finish before deciding the preparation and coating approach.",
      ),
      point(
        "Colour and sheen",
        "Confirm the chosen colour and appearance using an agreed reference or sample where available.",
      ),
      point(
        "Finishing scope",
        "State whether the curtain, guides, hood and other visible components are included.",
      ),
      point(
        "Maintenance",
        "Discuss compatible cleaning and a suitable repair approach for scratches or site damage.",
      ),
    ],
    "Can powder coating be added to any old shutter?",
    "The existing material, condition, corrosion and coating need assessment. Preparation or component replacement may be necessary, and the finishing process must suit the actual assembly.",
  ),
  "Perforated rolling shutters": product(
    [
      "Perforated rolling shutters use a curtain with openings in its sections. They can be discussed where some visibility or air movement is wanted while the opening is closed, such as selected retail or internal commercial applications.",
      "The perforation pattern, lighting and viewing angle influence what can be seen through the curtain. A perforated shutter should not be treated as a dust-tight, weather-sealed or fire-rated barrier unless the specific assembly has the required documented specification.",
    ],
    "The perforated sections travel through guides and coil above the opening in a similar way to other compatible rolling curtains. The selected profile and perforation pattern affect the curtain configuration, so these must be considered alongside the opening size and drive arrangement.",
    [
      point(
        "Open pattern",
        "Review the actual profile and perforation pattern rather than relying on a distant photograph.",
      ),
      point(
        "Visibility and lighting",
        "Discuss lighting on both sides and whether display visibility is the main objective.",
      ),
      point(
        "Environmental needs",
        "Explain any rain, dust or airflow requirement so limitations can be considered before selection.",
      ),
      point(
        "Operation and finish",
        "Confirm the compatible mechanism, colour and finishing scope for the proposed assembly.",
      ),
    ],
    "Will a perforated shutter keep rain and dust out?",
    "The openings in the curtain can allow air and fine material through. If weather or dust separation is important, explain that requirement before choosing the shutter type.",
  ),
  "Motorised aluminium rolling shutters": product(
    [
      "Motorised aluminium rolling shutters combine a compatible aluminium curtain with a selected electric drive. They are considered where the appearance of an aluminium system and the convenience of powered operation suit the opening.",
      "The curtain profile, dimensions, drive duty, controls and fixing arrangement need to be matched. We review the complete installation rather than treating the motor and curtain as independent purchases.",
    ],
    "An electric drive moves the aluminium curtain through the side guides and around the barrel above the opening. Travel settings and controls are configured for the selected assembly. Electrical readiness, operating access and any specified protective or power-failure provisions are agreed before installation.",
    [
      point(
        "Curtain and drive",
        "Match the profile system and motor to the actual size and expected use.",
      ),
      point(
        "Controls",
        "Agree the required control locations and compatible operating options.",
      ),
      point(
        "Finish",
        "Confirm the colour and visible components included in the finishing scope.",
      ),
      point(
        "Power and access",
        "Discuss supply, isolation, service access and the proposed power-interruption procedure.",
      ),
    ],
    "Is a remote control always included?",
    "No. Controls and accessories depend on the agreed specification. Confirm the quantity, type and compatibility of any remotes, switches or other controls in the quotation.",
  ),
  "Manual self-handling rolling shutters": product(
    [
      "Manual self-handling rolling shutters are raised and lowered by hand using a suitably balanced assembly. They can be practical for appropriate openings where direct operation is manageable and an electric drive is unnecessary.",
      "Ease of use depends on the opening, curtain weight, balance, condition and operating height. We discuss who will use the shutter and how often, rather than assuming every opening can be comfortably operated by hand.",
    ],
    "The operator moves the curtain while a correctly selected balancing arrangement assists its travel. The curtain runs within the side guides and coils above the opening. Balance and alignment require competent adjustment; increasing force is not a suitable response to a shutter that becomes difficult to move.",
    [
      point(
        "Opening suitability",
        "Review the measured dimensions and practical reach needed for everyday use.",
      ),
      point(
        "Balance and movement",
        "Select compatible components and check smooth travel during installation.",
      ),
      point(
        "Handles and locking",
        "Agree accessible handling points and the required closing arrangement.",
      ),
      point(
        "Alternative operation",
        "Consider geared or powered operation if direct hand operation is unsuitable.",
      ),
    ],
    "What if a manual shutter becomes heavy to lift?",
    "Stop forcing it and arrange an assessment of the balance, guides and moving components. Spring or balancing adjustments should be handled by a competent technician.",
  ),
  "Machine-operated rolling shutters": product(
    [
      "Machine-operated rolling shutters are discussed for openings associated with equipment, production areas or other machinery-related requirements. The exact purpose must be established first: separating a space, closing an access opening and providing a machine safety function are different requirements.",
      "Share the equipment layout, movement sequence, available clearance and any approved technical specification. A general rolling shutter must not be assumed to be a certified machine guard or an interlocked safety device.",
    ],
    "A selected drive moves the curtain within a defined opening. Any interaction with machinery, control signals or an operating sequence requires appropriate specialist coordination and a clearly agreed interface. The shutter should be specified against the intended function and surrounding equipment rather than adapted informally after fitting.",
    [
      point(
        "Intended function",
        "Explain what the shutter separates and whether the machinery operates while it is open or closed.",
      ),
      point(
        "Equipment interfaces",
        "Provide approved requirements for any controls, signals or interlocks; specialist work must be identified separately.",
      ),
      point(
        "Clearances",
        "Review equipment movement, maintenance access, headroom and service access.",
      ),
      point(
        "Operating duty",
        "Describe cycle frequency, environment and the required control position.",
      ),
    ],
    "Can this be used as a machine safety guard?",
    "Only if the complete design and integration meet the specific machinery requirements and receive the necessary specialist assessment. An ordinary powered shutter is not automatically a safety-rated guard.",
  ),
  "Safety doors": product(
    [
      "Safety doors provide an additional fabricated door arrangement at a suitable entrance. The design can be discussed around the opening, desired visibility, ventilation, locking and the appearance of the existing doorway.",
      "A useful door must also work comfortably with the main door and circulation around it. We review the swing direction, frame fixing, thresholds and access requirements before confirming the design.",
    ],
    "A fabricated frame supports the hinged leaf through suitable hinges and connections. The selected infill and lock arrangement complete the assembly. The frame needs an appropriate receiving surface, and the door movement must be considered with nearby doors, passages and any required escape access.",
    [
      point(
        "Infill pattern",
        "Discuss open bars, a more enclosed appearance or a reference design suited to the entrance.",
      ),
      point(
        "Door movement",
        "Confirm hinge side, swing direction and clearance from the main door.",
      ),
      point(
        "Locking",
        "Agree the selected lock and access arrangement before fabrication.",
      ),
      point(
        "Finish",
        "Choose a suitable coating and colour for the location and cleaning needs.",
      ),
    ],
    "Can a safety door be fitted outside an existing main door?",
    "Often it can be considered, but the available frame depth, receiving surface, door swings and passage clearance need checking. Shared access and required exit routes must remain suitable.",
  ),
  "Motorised sliding gates": product(
    [
      "Motorised sliding gates provide powered horizontal movement for a suitable entrance. They can be considered where the site has enough clear space beside the opening for the gate to travel and park when open.",
      "Planning covers the gate leaf, supporting arrangement, drive, controls and movement area. We review ground levels, vehicle approach and the required opening width alongside the automation, rather than selecting a motor before the gate layout is established.",
    ],
    "A compatible drive moves the gate along its selected supporting system. Stops, travel settings, controls and specified protective devices form part of the installation. The gate's full travel area needs to remain clear, and the selected power-failure procedure should be demonstrated to the user.",
    [
      point(
        "Travel space",
        "Allow for the complete leaf and hardware to move beside the entrance without obstruction.",
      ),
      point(
        "Gate and support",
        "Confirm the leaf construction, track or other specified support, foundations and receiving points.",
      ),
      point(
        "Automation",
        "Match the drive and controls to the actual gate, use frequency and site requirements.",
      ),
      point(
        "Site readiness",
        "Identify civil preparation, drainage, electrical supply and responsibility for each item.",
      ),
    ],
    "Can any existing sliding gate be automated?",
    "The gate must first be assessed for free movement, alignment, condition, support and suitability. Worn or unsuitable hardware should not be compensated for by fitting a more powerful motor.",
  ),
  "Manual sliding gates": product(
    [
      "Manual sliding gates move horizontally by hand, making them an option where a swinging leaf would occupy inconvenient space. They still require a clear side run and a supporting arrangement suited to the gate and ground conditions.",
      "Comfortable operation depends on the gate's weight, rollers or other specified hardware, alignment and the cleanliness of the movement route. We discuss the opening width, parking position, handles and locking before fabrication.",
    ],
    "The operator moves the leaf along its chosen sliding support. Guides and stops control the travel, while the closing arrangement secures the gate at the receiving point. Ground levels and drainage should be reviewed so the installation remains usable rather than simply fitting the visible opening.",
    [
      point(
        "Side clearance",
        "Measure the space needed to accommodate the leaf when fully open.",
      ),
      point(
        "Handling",
        "Discuss operating effort, handle positions and the expected frequency of use.",
      ),
      point(
        "Ground interface",
        "Review the supporting surface, track details where applicable and drainage.",
      ),
      point(
        "Closing arrangement",
        "Agree stops, receiving details and the selected lock.",
      ),
    ],
    "Can a manual sliding gate be motorised later?",
    "Future automation can be considered during planning, but later suitability depends on the actual gate, supports and hardware. It should not be promised without an assessment and a compatible drive specification.",
  ),
  "Fabricated gates": product(
    [
      "Fabricated gates are made around the entrance and the intended use. A reference design is a useful starting point, but the frame, infill, opening arrangement and connections need to suit the actual site.",
      "We discuss visibility, privacy, access width, everyday handling and the finish alongside the appearance. The agreed drawing or dimensions help turn a visual idea into a clear fabrication scope.",
    ],
    "Sections are cut, assembled and joined into the specified gate leaf and supporting frame. Hinged or sliding movement is selected to suit the layout, with suitable hardware and receiving points. Installation depends on the supporting structure and the clearances around the full movement of the gate.",
    [
      point(
        "Design and infill",
        "Use a sketch or reference to discuss proportions, spacing and the desired appearance.",
      ),
      point(
        "Opening arrangement",
        "Choose a suitable hinged or sliding layout based on available space.",
      ),
      point(
        "Hardware",
        "Confirm hinges or sliding components, stops, handles and locking.",
      ),
      point(
        "Finish and scope",
        "Agree preparation, coating, transport, fitting and any separate site work.",
      ),
    ],
    "Can you make a gate from a reference photograph?",
    "A photograph helps explain the style. Dimensions, material sections, construction details and the supporting arrangement still need to be agreed before fabrication.",
  ),
  "MS gates": product(
    [
      "MS gates use mild steel to form the gate frame and selected infill. Mild steel can be fabricated into a range of patterns, from simple functional entrances to designs coordinated with an existing boundary or building frontage.",
      "Material choice and movement are separate decisions: an MS gate may use a suitable hinged or sliding arrangement. We review the leaf size, supports, hardware and finish as one installation.",
    ],
    "Mild steel sections are assembled into the agreed frame and infill design, then prepared for the specified finish. Hinges or sliding hardware transfer the gate's movement and weight to its supports. External exposure and areas where water may collect should be considered in the detailing and maintenance plan.",
    [
      point(
        "Section and pattern",
        "Confirm the agreed steel sections, proportions and open or enclosed infill.",
      ),
      point(
        "Movement",
        "Review hinged or sliding operation against the entrance layout.",
      ),
      point(
        "Supports",
        "Check pillars, receiving points and any required civil preparation.",
      ),
      point(
        "Coating",
        "Discuss surface preparation, finish and access for future maintenance.",
      ),
    ],
    "Does MS describe the opening mechanism?",
    "No. MS describes mild steel, the material. Hinged, sliding, manual and motorised describe different aspects of how the gate is arranged or operated.",
  ),
  "MS grilles": product(
    [
      "MS grilles are fabricated mild steel assemblies for suitable windows, openings and other agreed locations. The pattern can be discussed around appearance, spacing, light and ventilation while retaining the intended function of the opening.",
      "Accurate dimensions and fixing details are essential. We review access for window operation, cleaning and maintenance, together with any requirement for an opening section. A grille should not be assigned a tested security rating without supporting documentation.",
    ],
    "Steel members form the agreed pattern within a frame or specified connection arrangement. Fixings connect the assembly to suitable receiving surfaces around the opening. The layout must be considered with the window or door behind it and with any required emergency access or exit provision.",
    [
      point(
        "Pattern",
        "Discuss member spacing, proportions and visibility using a sketch or reference.",
      ),
      point(
        "Opening access",
        "Check handles, sliding panels, cleaning access and any required opening section.",
      ),
      point(
        "Fixing surface",
        "Identify where the frame can be securely connected and what preparation is needed.",
      ),
      point(
        "Finish",
        "Confirm surface preparation, coating colour and future maintenance access.",
      ),
    ],
    "Can a grille cover a window used for emergency escape?",
    "That requires careful review of the required escape arrangement. A fixed grille must not be selected without considering the window's role and any applicable access requirements.",
  ),
  "Aluminium sliding windows": product(
    [
      "Aluminium sliding windows use panels that move along tracks within a frame. They can be useful where a projecting sash would interfere with nearby space, but the available ventilation opening depends on the number of tracks, panels and their arrangement.",
      "We discuss the opening dimensions, frame system, infill, handles, locking and installation conditions. The chosen system and fitting details determine the result; aluminium alone does not establish sound, weather or thermal performance.",
    ],
    "Sliding panels run on compatible hardware within the selected frame and track system. Overlapping sections, seals and drainage details are part of the chosen product arrangement. Correct frame alignment and an appropriate connection to the building opening support normal operation.",
    [
      point(
        "Panel layout",
        "Confirm the number of tracks and moving or fixed panels, including the resulting clear opening.",
      ),
      point(
        "Infill",
        "Discuss the required glazing or other compatible infill and its specification.",
      ),
      point(
        "Hardware",
        "Agree handles, locking and any separately specified compatible accessories.",
      ),
      point(
        "Building interface",
        "Review sill condition, fixing, drainage and the agreed perimeter finishing.",
      ),
    ],
    "Will the whole window width open?",
    "Usually the panels overlap within the frame, so the clear opening is only part of the overall width. The exact opening depends on the selected track and panel arrangement.",
  ),
  "Aluminium fabrication": product(
    [
      "Aluminium fabrication covers custom work using suitable aluminium profiles, components and compatible infill. The starting point is the intended function, dimensions and connection to the surrounding construction.",
      "Share a sketch, sample or reference along with the required appearance and environment. We clarify the assembly, joining details and finish before confirming the scope. Structural or specialist performance must be covered by an appropriate design rather than assumed from the material.",
    ],
    "Selected sections are measured, cut and assembled using compatible joining and fixing arrangements. The profile system, infill and supporting points must work together. The final details depend on whether the item forms a frame, enclosure, finishing assembly or another agreed component.",
    [
      point(
        "Function",
        "Explain what the assembly needs to do and what it connects to.",
      ),
      point(
        "Sections and infill",
        "Confirm the profile dimensions, compatible panels and visible proportions.",
      ),
      point(
        "Connections",
        "Review joints, supporting surfaces and the required fixing access.",
      ),
      point(
        "Finish",
        "Discuss colour, exposure and compatibility with adjacent materials.",
      ),
    ],
    "Can aluminium be used for every fabricated structure?",
    "No material is suitable solely because of its appearance or convenience. Any load-bearing or specialist application needs an appropriate design and specified sections, connections and supports.",
  ),
  "Aluminium window installation": product(
    [
      "Aluminium window installation focuses on fitting a selected window system into a suitable opening. It includes more than positioning the frame: dimensions, level, fixing surfaces, drainage and perimeter details all need coordination.",
      "For replacement work, explain what is already fitted and whether removal, disposal or surrounding repairs are required. Supply, installation and making good should be listed clearly so the quotation matches the work expected.",
    ],
    "The opening and selected frame are checked before positioning and fixing. Panels and hardware are fitted and adjusted for their intended movement, with the agreed interface and drainage details completed. The surrounding wall and sill must provide a suitable receiving condition.",
    [
      point(
        "New or replacement",
        "Identify the existing frame, opening condition and any removal work.",
      ),
      point(
        "Measurements",
        "Confirm actual opening dimensions rather than relying only on nominal window sizes.",
      ),
      point(
        "Perimeter scope",
        "Agree the fixing, sealing and surrounding repair work included.",
      ),
      point(
        "Final checks",
        "Review panel movement, handles, locking and accessible drainage features at handover.",
      ),
    ],
    "Does installation include repairing the wall around the window?",
    "Only when that work is included in the agreed scope. Removal, plaster repairs, paint touch-ups and disposal should be discussed separately before the quotation is confirmed.",
  ),
  "Car parking sheds": product(
    [
      "Car parking sheds provide a covered area planned around the vehicles and the available site. The useful layout includes entry, turning, door opening and walking space, as well as the roof footprint.",
      "We discuss the supporting arrangement, roofing, drainage, appearance and site constraints. Structural details and any required approvals should be established for the actual location; a roof covering alone does not define a suitable shed design.",
    ],
    "A specified supporting frame carries the selected roofing and transfers loads through its connections and supports. Column positions, spans, height and rainwater discharge influence the design. Foundations or connections to an existing structure need appropriate assessment and an agreed responsibility.",
    [
      point(
        "Parking layout",
        "Share vehicle sizes and the space needed for turning, doors and pedestrian access.",
      ),
      point(
        "Support positions",
        "Review columns and receiving points against the usable parking area.",
      ),
      point(
        "Roof and drainage",
        "Discuss the covering, slope, edges and where rainwater will discharge.",
      ),
      point(
        "Project interfaces",
        "Confirm foundations, permissions, electrical alterations and surrounding repairs in the scope.",
      ),
    ],
    "Can a parking shed be attached to an existing wall?",
    "That depends on the wall, proposed connections and structural arrangement. The receiving structure must be assessed before it is relied on as a support.",
  ),
  Awnings: product(
    [
      "Awnings create a covered projection over a suitable entrance, walkway or other agreed space. Planning starts with the area to cover, the available height and the relationship to doors, windows and pedestrian movement.",
      "We discuss the support, covering, edge details and drainage with the intended appearance. Do not assume a retractable mechanism, a particular roofing material or a weather rating unless it is part of the confirmed specification.",
    ],
    "The selected covering is supported by an agreed frame and fixing arrangement. Wall-mounted and independently supported approaches have different site requirements. Projection, exposure and water runoff need to be considered together with the suitability of the receiving structure.",
    [
      point(
        "Coverage",
        "Confirm the required projection, width and clear height above the usable space.",
      ),
      point(
        "Supporting arrangement",
        "Review the wall or independent supports and any specialist design needed.",
      ),
      point(
        "Covering",
        "Discuss the selected material, appearance, daylight and cleaning requirements.",
      ),
      point(
        "Water runoff",
        "Plan slope, edges and discharge so water does not create an avoidable problem nearby.",
      ),
    ],
    "Are all awnings retractable?",
    "No. Fixed and retractable arrangements are different products with different mechanisms and limitations. State which arrangement you want and confirm whether it is available for the proposed location.",
  ),
  "General fabrication": product(
    [
      "General fabrication brings a defined metalwork requirement into a made-to-measure assembly. A drawing, reference or site problem provides the starting point for discussing material, dimensions, joints and finish.",
      "We establish what the item must do and how it will connect to its surroundings before confirming the work. This avoids treating a visual reference as a complete construction specification.",
    ],
    "The agreed sections are prepared and joined into the required assembly, finished and fitted within the confirmed scope. Specialist structural requirements need suitable design input.",
    [
      point("Purpose", "Describe the intended function and environment."),
      point("Dimensions", "Provide measured details or arrange a site review."),
      point("Material", "Agree suitable sections and connections."),
      point("Scope", "Confirm finish, delivery and fitting responsibilities."),
    ],
    "Can you work from a rough sketch?",
    "Yes, a sketch can start the discussion. Dimensions, materials, construction details and any specialist design still need confirmation before fabrication.",
  ),
  "Construction-related fabrication": product(
    [
      "Construction-related fabrication supports agreed metalwork requirements within an active building or renovation project. The work may need coordination with openings, finishes, access routes and other trades rather than being treated as a standalone installation.",
      "Share the current drawing, site stage, required quantities and the contact responsible for approvals. We clarify the fabrication scope and the condition the site must reach before measurement, delivery and fitting.",
    ],
    "Fabricated components are prepared against the agreed dimensions and details, then coordinated with the project's receiving structure and installation sequence. Drawing revisions, fixing interfaces and dependencies on other trades should be resolved before making components that cannot be adjusted easily on site.",
    [
      point(
        "Approved information",
        "Identify the drawing revision, dimensions and person authorised to confirm changes.",
      ),
      point(
        "Trade coordination",
        "Discuss the interfaces with civil, electrical and finishing work.",
      ),
      point(
        "Site access",
        "Plan delivery, handling, working areas and installation readiness.",
      ),
      point(
        "Scope boundaries",
        "Confirm any separate design, support preparation, testing or making-good responsibilities.",
      ),
    ],
    "Can fabrication start before the opening is finished?",
    "Some preparation may be possible from approved information, but final dimensions and installation interfaces must be reliable. Agree which measurements are fixed and who is responsible for subsequent site changes.",
  ),
  "Speed breaker fitting": product(
    [
      "Speed breaker fitting is discussed for suitable parking areas and controlled premises where the site owner has established a speed-management layout. Product selection and placement need to reflect vehicle movement, the surface and the intended route.",
      "We review the selected product, fixing requirements, visibility and installation scope. A speed breaker is one part of a site arrangement; it does not replace signs, route planning or the permissions needed for a particular road.",
    ],
    "The selected sections are positioned and fixed to a compatible prepared surface according to the product's installation requirements and approved layout. Surface condition, drainage and fixing locations affect the work. The shape and placement should not be improvised to promise a specific vehicle speed.",
    [
      point(
        "Site authority",
        "Confirm who controls the road or premises and who approves the location.",
      ),
      point(
        "Vehicle route",
        "Explain the vehicle types, pedestrian crossings and access requirements.",
      ),
      point(
        "Surface",
        "Identify the existing pavement and any preparation needed for the selected fixings.",
      ),
      point(
        "Layout and visibility",
        "Agree the product, position, marking and any separate signs with the site organiser.",
      ),
    ],
    "Can a speed breaker be installed on any public road?",
    "No. The relevant authority must approve public-road changes. This service discussion does not provide permission to alter a road or substitute for an approved traffic arrangement.",
  ),
  "Plastic foldable expandable barriers": product(
    [
      "Plastic foldable expandable barriers provide a movable way to mark off a suitable area temporarily. They can be considered for controlled pedestrian routes, maintenance areas and locations where a boundary needs to be deployed and stored regularly.",
      "The usable extension, stability, visibility and storage space depend on the actual product. Explain the setting and who will move the barrier so the selection matches practical everyday use.",
    ],
    "An expanding frame opens to the intended working width and folds into a smaller storage position. Bases, locking features and stability arrangements vary by product. It is a temporary visual or access boundary, not a crash-tested vehicle restraint or a substitute for a properly designed edge-protection system.",
    [
      point(
        "Deployment width",
        "Confirm the working opening and the product's permitted extension.",
      ),
      point(
        "Stability",
        "Review the base, surface and exposure for the intended location.",
      ),
      point(
        "Handling and storage",
        "Allow space for safe movement and a suitable folded storage position.",
      ),
      point(
        "Visibility",
        "Discuss colour and the surrounding layout so the barrier is easy to recognise.",
      ),
    ],
    "Will an expandable plastic barrier stop a vehicle?",
    "Do not assume that it will. These barriers generally mark or restrict an area visually. Vehicle restraint requires an appropriately specified system with documented performance.",
  ),
  "Plastic road barricades": product(
    [
      "Plastic road barricades help define temporary boundaries and organise routes within an agreed site layout. Their suitability depends on the product, placement and intended use, whether in a parking area, premises or construction-related work zone.",
      "We discuss the quantity, arrangement, handling and any compatible connection or ballast features. These details must follow the selected product; not every plastic barricade is designed to be filled, connected or used in the same way.",
    ],
    "The units are placed in the approved arrangement, using the selected product's compatible connection and stability provisions where specified. They provide a visible boundary. A general plastic barricade should not be described as a vehicle containment system without the relevant tested specification.",
    [
      point(
        "Layout",
        "Share a plan of the boundary, route and access openings.",
      ),
      point(
        "Product configuration",
        "Confirm dimensions, connection features and any permitted ballast method.",
      ),
      point(
        "Deployment",
        "Discuss transport, placement, relocation and storage requirements.",
      ),
      point(
        "Inspection",
        "Plan checks for displaced, damaged or missing units during use.",
      ),
    ],
    "Should every plastic barricade be filled with water or sand?",
    "No. Only use a ballast material and filling method supported by the specific product. Confirm the manufacturer's instructions rather than assuming all hollow units have the same design.",
  ),
  "Flexible traffic delineator posts": product(
    [
      "Flexible traffic delineator posts provide visual guidance for lanes, boundaries and movement routes in suitable controlled locations. They can help make a route easier to recognise when placed within a coherent site layout.",
      "The selected post, base, visibility features and fixing method need to suit the surface and environment. Flexibility does not mean that a post is unbreakable or that it protects people or structures from vehicle impact.",
    ],
    "A post is secured through its compatible base or fixing arrangement at the agreed position. The visible upright helps define a route; the selected material may flex as designed. It remains a guidance device rather than a structural barrier, and damaged posts or fixings need replacement or repair.",
    [
      point(
        "Position and spacing",
        "Use the approved layout to define the route and maintain necessary access.",
      ),
      point(
        "Surface and fixing",
        "Confirm base compatibility and the condition of the receiving surface.",
      ),
      point(
        "Visibility",
        "Discuss the colour and reflective features available for the selected product.",
      ),
      point(
        "Maintenance",
        "Keep posts visible and review loose, leaning or damaged units promptly.",
      ),
    ],
    "Can delineator posts protect a wall or pedestrian area from impact?",
    "They should not be relied on for structural impact protection. If vehicle restraint or protective bollards are required, that is a different specification requiring appropriate design and documented performance.",
  ),
  "PVC divider fittings": product(
    [
      "PVC divider fittings are selected for suitable junctions between adjacent panels or finishing elements. The visible width is only one detail: the section shape and receiving dimensions must match the panels being joined.",
      "A sample or a clear cross-section photograph helps identify the profile. We discuss panel thickness, lengths, quantities, colour and whether cutting or site fitting is required before confirming the order.",
    ],
    "A compatible divider profile receives or finishes the adjacent panel edges according to its section and fixing arrangement. The panels still need the appropriate support for their system. A finishing divider should not be assumed to carry structural loads or provide a fire-rated junction.",
    [
      point(
        "Section shape",
        "Match the actual cross-section to the panel arrangement.",
      ),
      point(
        "Panel dimensions",
        "Confirm measured panel thickness and the profile's receiving dimensions.",
      ),
      point(
        "Lengths and finish",
        "Agree quantities, cutting requirements and colour.",
      ),
      point(
        "Fitting scope",
        "State whether supply only, accessories or on-site fitting are required.",
      ),
    ],
    "Can I order a divider just by its visible width?",
    "Visible width may not identify the profile. The receiving channel, panel thickness and section shape should also be checked, preferably against a sample or measured cross-section.",
  ),
  "PVC corner fittings": product(
    [
      "PVC corner fittings finish suitable internal or external panel corners. They help create a defined edge, but the correct profile depends on the corner arrangement, panel thickness and the required appearance.",
      "We discuss whether the fitting receives the panel, covers an edge or finishes a junction. Provide the actual dimensions and a sample where possible so a visually similar but incompatible section is not selected.",
    ],
    "The profile fits the agreed corner junction using a compatible fixing method. Internal and external corners may require different sections, and cutting or jointing details influence the final finish. The profile does not replace the underlying panel support or establish a specialist fire or structural performance.",
    [
      point(
        "Corner type",
        "Identify an internal or external corner and show the adjoining surfaces.",
      ),
      point(
        "Compatibility",
        "Check panel thickness, edge dimensions and the profile's section.",
      ),
      point(
        "Finish",
        "Confirm visible proportions, colour and joint locations.",
      ),
      point(
        "Quantities and fitting",
        "Provide lengths and state whether cutting and installation are included.",
      ),
    ],
    "Are internal and external corner fittings interchangeable?",
    "Not necessarily. Their shapes and receiving details can differ. Select the fitting for the actual corner geometry and panel system rather than substituting by colour or visible size.",
  ),
};

export function getServiceGuide(slug: string) {
  const category = categories.find((item) => item.slug === slug);
  const service = findService(slug);
  const selected = category || service?.category;
  if (!selected) return null;
  const family = families[selected.slug];
  if (!family) throw new Error(`Missing guide for ${selected.slug}`);
  const product = category ? undefined : products[service!.title];
  if (!category && !product)
    throw new Error(`Missing product guide for ${slug}`);
  return {
    ...family,
    ...(product
      ? {
          overview: product.overview,
          mechanism: product.mechanism,
          options: product.options,
          faqs: [product.faq, ...family.faqs],
        }
      : {}),
    workflow: [
      point(
        "Tell us what you need",
        "Share the intended use, approximate dimensions, site location and photographs or a drawing. Explain any access, movement or operating requirement that will influence the selection.",
      ),
      point(
        "Review the site and measurements",
        family.checks.slice(0, 2).join(" "),
      ),
      point(
        "Agree the specification and scope",
        "Confirm the selected configuration, material, finish, quantities and the work included. Review the quotation, responsibilities and project schedule before proceeding.",
      ),
      point(
        "Prepare the work",
        selected.slug === "site-safety-fittings" ||
          selected.slug === "pvc-fittings"
          ? "Arrange the selected products and compatible fitting requirements against the agreed dimensions and quantities. Coordinate site readiness and access before delivery or fitting."
          : "Prepare the agreed fabrication or selected components against the confirmed requirements. Coordinate material, finishing and site readiness before arranging the installation.",
      ),
      point(
        "Complete the agreed fitting",
        "Install or position the agreed assembly and components against the confirmed layout. Coordinate the fixing, alignment and any separately specified specialist work.",
      ),
      point(
        "Review and hand over",
        "Check the completed work against the agreed scope, discuss normal use and care, and review any instructions for the selected components. Raise outstanding adjustments before closing the job.",
      ),
    ],
  };
}
