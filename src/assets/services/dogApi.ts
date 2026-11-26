
import type {
  Dog,
  DogApiResponse,
  BreedListResponse,
} from "../types/dog";

import { getBreedDescription } from "../data/breedDescriptions";

const API_URL = "https://dog.ceo/api";

const getBreedName = (imageUrl: string): string => {
  const match = imageUrl.match(/\/breeds\/(.+?)\//);

  if (!match) return "Unknown Breed";

  return match[1]
    .split("/")
    .reverse()
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .reverse()
    .join(" ");
};

const createDog = (image: string): Dog => {
  const breed = getBreedName(image);

  return {
    breed,
    image,
    description: getBreedDescription(breed),
  };
};

export const fetchRandomDog = async (): Promise<Dog> => {
  const response = await fetch(`${API_URL}/breeds/image/random`);

  if (!response.ok) {
    throw new Error("Unable to fetch a dog image.");
  }

  const data: DogApiResponse = await response.json();

  if (data.status !== "success") {
    throw new Error("No dog image was found.");
  }

  return createDog(data.message);
};

export const fetchDogByBreed = async (
  searchBreed: string
): Promise<Dog> => {
  const breedResponse = await fetch(`${API_URL}/breeds/list/all`);

  if (!breedResponse.ok) {
    throw new Error("Unable to retrieve dog breeds.");
  }

  const breedData: BreedListResponse = await breedResponse.json();

  const search = searchBreed
    .trim()
    .toLowerCase()
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ");

  const breedEntries = Object.entries(breedData.message);

  let matchedBreed: string | null = null;
  let matchedSubBreed: string | null = null;

  for (const [breed, subBreeds] of breedEntries) {
    if (breed === search) {
      matchedBreed = breed;
      break;
    }

    for (const subBreed of subBreeds) {
      const fullName = `${subBreed} ${breed}`;

      if (fullName === search) {
        matchedBreed = breed;
        matchedSubBreed = subBreed;
        break;
      }
    }

    if (matchedBreed) break;
  }

  if (!matchedBreed) {
    throw new Error(
      `Sorry, "${searchBreed}" was not found. Please check the breed name.`
    );
  }

  const endpoint = matchedSubBreed
    ? `${API_URL}/breed/${matchedBreed}/${matchedSubBreed}/images/random`
    : `${API_URL}/breed/${matchedBreed}/images/random`;

  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error("Unable to fetch the selected dog breed.");
  }

  const data: DogApiResponse = await response.json();

  if (data.status !== "success") {
    throw new Error("No image is available for this breed.");
  }

  return createDog(data.message);
};
