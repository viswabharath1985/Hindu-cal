import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CalendarView from "./components/CalendarView";
import ListView from "./components/ListView";
import { Button } from "./components/ui/button";
import { Calendar, List, Sun, Moon } from "lucide-react";
import { Toaster } from "./components/ui/toaster";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

function App() {
  const [currentView, setCurrentView] = useState("calendar");

  const toggleView = () => {
    setCurrentView(currentView === "calendar" ? "list" : "calendar");
  };

  return (
    <div className="App min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <BrowserRouter>
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sun className="w-8 h-8 text-orange-500" />
              <h1 className="text-4xl font-bold text-gray-800">Hindu Panchang Calendar 2025-2050</h1>
              <Moon className="w-8 h-8 text-indigo-500" />
            </div>
            <p className="text-gray-600 text-lg mb-6">
              Complete Hindu calendar with Tithi, Nakshatra, Yoga, Karana, and auspicious timings
            </p>
            
            <div className="flex justify-center gap-4">
              <Button
                onClick={toggleView}
                variant={currentView === "calendar" ? "default" : "outline"}
                className="flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Calendar View
              </Button>
              <Button
                onClick={toggleView}
                variant={currentView === "list" ? "default" : "outline"}
                className="flex items-center gap-2"
              >
                <List className="w-4 h-4" />
                List View
              </Button>
            </div>
          </header>

          <Routes>
            <Route path="/" element={
              <main className="bg-white/60 backdrop-blur-sm rounded-xl shadow-lg p-6">
                {currentView === "calendar" ? <CalendarView /> : <ListView />}
              </main>
            } />
          </Routes>
        </div>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;