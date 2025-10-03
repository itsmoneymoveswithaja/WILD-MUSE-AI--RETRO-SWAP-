import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ThemeSelector } from './components/ThemeSelector';
import { AnimalMuseSelector } from './components/AnimalMuseSelector';
import { OutfitDisplay } from './components/OutfitDisplay';
import { Loader } from './components/Loader';
import { generateOutfit } from './services/geminiService';
import { THEMES, ANIMAL_MUSES } from './constants';
import type { Theme } from './types';

const App: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<Theme>(THEMES[0]);
  const [selectedAnimalMuse, setSelectedAnimalMuse] = useState<string | null>(null);
  const [generatedOutfits, setGeneratedOutfits] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setUploadedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };
  
  const handleGenerateClick = useCallback(async () => {
    if (!uploadedFile || !imagePreview) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedOutfits([]);

    try {
      // imagePreview is a Data URL: "data:image/jpeg;base64,..."
      // We need to extract the base64 part.
      const base64Data = imagePreview.split(',')[1];
      const outfits = await generateOutfit(base64Data, uploadedFile.type, selectedTheme.prompt, selectedAnimalMuse);
      setGeneratedOutfits(outfits);
      if (outfits.length === 0) {
        setError("The model couldn't generate any outfits for this item. Please try another image or theme.");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred while generating your outfits. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [uploadedFile, imagePreview, selectedTheme, selectedAnimalMuse]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-amber-100 text-gray-800">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-4xl mx-auto bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Left Column: Uploader and Theme Selector */}
            <div className="flex flex-col space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-700 mb-4">1. Upload a Photo</h2>
                <ImageUploader onImageUpload={handleImageUpload} imagePreview={imagePreview} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-700 mb-4">2. Pick a Vibe</h2>
                <ThemeSelector themes={THEMES} selectedTheme={selectedTheme} onSelectTheme={setSelectedTheme} />
              </div>
               <div>
                <h2 className="text-2xl font-bold text-gray-700 mb-4">3. Add an Animal Muse <span className="text-sm font-normal text-gray-500">(Optional)</span></h2>
                <AnimalMuseSelector muses={ANIMAL_MUSES} selectedMuse={selectedAnimalMuse} onSelectMuse={setSelectedAnimalMuse} />
              </div>
            </div>

            {/* Right Column: Generate Button and Display */}
            <div className="flex flex-col">
              <div className="flex-grow flex flex-col justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-700 mb-4">4. Create the Look</h2>
                    <p className="text-gray-600 mb-6">Let our AI stylist create a complete outfit based on your item and chosen theme.</p>
                </div>
                <button
                    onClick={handleGenerateClick}
                    disabled={isLoading || !uploadedFile}
                    className="w-full text-lg font-semibold text-white bg-pink-500 hover:bg-pink-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 rounded-xl shadow-md py-4 px-6 focus:outline-none focus:ring-4 focus:ring-pink-300"
                >
                    {isLoading ? 'Styling...' : 'Generate Outfits'}
                </button>
              </div>
            </div>

          </div>
          
          {error && <div className="mt-8 text-center text-red-600 bg-red-100 p-4 rounded-lg">{error}</div>}

          {isLoading && (
            <div className="mt-12 flex flex-col items-center justify-center">
                <Loader />
                <p className="mt-4 text-lg text-gray-600 animate-pulse">Crafting your outfit variations...</p>
            </div>
          )}

          {generatedOutfits.length > 0 && !isLoading && (
             <div className="mt-12 border-t-2 border-pink-200 pt-8">
                <h2 className="text-3xl font-bold text-center text-gray-700 mb-8">Your Retro Glam Lookbook</h2>
                <OutfitDisplay outfits={generatedOutfits} />
            </div>
          )}

        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by Gemini & Retro Dreams</p>
      </footer>
    </div>
  );
};

export default App;