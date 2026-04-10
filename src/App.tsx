import { lazy, Suspense } from "react";
import "./App.css";
import { Analytics } from "@vercel/analytics/react";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
import { LoadingProvider } from "./context/LoadingProvider";
import Chatbot from "./components/Chatbot";
import { useState } from "react";

const App = () => {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  return (
    <>
      <LoadingProvider>
        <Suspense>
          <MainContainer isChatbotOpen={isChatbotOpen} setIsChatbotOpen={setIsChatbotOpen}>
            <Suspense>
              <CharacterModel />
            </Suspense>
          </MainContainer>
        </Suspense>
      </LoadingProvider>
      <Chatbot isOpen={isChatbotOpen} setIsOpen={setIsChatbotOpen} />
      <Analytics />
    </>
  );
};

export default App;
