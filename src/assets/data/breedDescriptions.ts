
export const breedDescriptions: Record<string, string> = {
  affenpinscher:
    "A small, confident dog known for its playful personality and distinctive appearance.",

  african:
    "An athletic and intelligent dog known for its independence and adaptability.",

  beagle:
    "A friendly and curious dog with a strong sense of smell and a cheerful personality.",

  boxer:
    "An energetic and loyal dog known for its playful nature and protective instincts.",

  bulldog:
    "A calm and affectionate dog recognized for its muscular build and wrinkled face.",

  chihuahua:
    "A tiny but confident dog known for its alert personality and strong attachment to its family.",

  dachshund:
    "A curious and lively dog recognized for its long body and short legs.",

  dalmatian:
    "An active and outgoing dog famous for its distinctive black or brown spots.",

  doberman:
    "An intelligent and alert dog known for its loyalty and athletic abilities.",

  german_shepherd:
    "A highly intelligent and versatile dog known for its loyalty and working abilities.",

  golden_retriever:
    "A friendly and intelligent dog known for its gentle temperament and love of companionship.",

  husky:
    "An energetic and independent dog recognized for its thick coat and striking appearance.",

  labrador:
    "A friendly and outgoing dog known for its intelligence and affectionate personality.",

  maltese:
    "A small and gentle companion dog known for its long, silky white coat.",

  poodle:
    "An intelligent and active dog known for its curly coat and excellent learning ability.",

  pug:
    "A charming and affectionate dog recognized for its wrinkled face and playful personality.",

  rottweiler:
    "A confident and loyal dog known for its strength, intelligence, and protective nature.",

  shih_tzu:
    "A friendly companion dog known for its long coat and affectionate personality.",

  bearded_collie:
    "An energetic and intelligent herding dog with a long, shaggy coat.",

  default:
    "A unique dog breed with its own appearance, personality, and special characteristics. Discover more about this wonderful dog."
};

export const getBreedDescription = (breed: string): string => {
  const normalizedBreed = breed.toLowerCase().replace(/-/g, "_").replace(/ /g, "_");

  return breedDescriptions[normalizedBreed] ?? breedDescriptions.default;
};
