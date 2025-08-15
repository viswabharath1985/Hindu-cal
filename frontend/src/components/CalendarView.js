import React, { useState } from "react";
import { Calendar } from "../components/ui/calendar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getPanchangData } from "../data/mock";
import PanchangDetails from "./PanchangDetails";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const CalendarView = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(2025);
  const [showDetails, setShowDetails] = useState(false);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setShowDetails(true);
  };

  const navigateMonth = (direction) => {
    if (direction === "next") {
      if (currentMonth === 11) {
        if (currentYear < 2050) {
          setCurrentMonth(0);
          setCurrentYear(currentYear + 1);
        }
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    } else {
      if (currentMonth === 0) {
        if (currentYear > 2025) {
          setCurrentMonth(11);
          setCurrentYear(currentYear - 1);
        }
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    }
  };

  const getCurrentMonthDates = () => {
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const dates = [];
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const dateKey = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const panchangData = getPanchangData(dateKey);
      dates.push({ date, panchangData });
    }
    return dates;
  };

  const monthDates = getCurrentMonthDates();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button
          onClick={() => navigateMonth("prev")}
          variant="outline"
          size="sm"
          disabled={currentMonth === 0 && currentYear === 2025}
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            {months[currentMonth]} {currentYear}
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <select 
              value={currentYear} 
              onChange={(e) => setCurrentYear(parseInt(e.target.value))}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              {Array.from({length: 26}, (_, i) => 2025 + i).map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
        <Button
          onClick={() => navigateMonth("next")}
          variant="outline"
          size="sm"
          disabled={currentMonth === 11 && currentYear === 2050}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center font-semibold p-2 text-gray-600">
            {day}
          </div>
        ))}
        
        {/* Empty cells for days before month starts */}
        {Array.from({ length: new Date(currentYear, currentMonth, 1).getDay() }).map((_, index) => (
          <div key={`empty-${index}`} className="p-2"></div>
        ))}
        
        {/* Calendar days */}
        {monthDates.map(({ date, panchangData }) => (
          <Card
            key={date.getDate()}
            className="cursor-pointer hover:shadow-md transition-all duration-200 min-h-[120px] hover:scale-105"
            onClick={() => handleDateSelect(date)}
          >
            <CardContent className="p-2">
              <div className="text-center mb-2">
                <span className="text-lg font-semibold">{date.getDate()}</span>
              </div>
              {panchangData && (
                <div className="space-y-1">
                  <Badge variant="secondary" className="text-xs">
                    {panchangData.tithi}
                  </Badge>
                  {panchangData.festival && (
                    <Badge variant="destructive" className="text-xs block">
                      {panchangData.festival}
                    </Badge>
                  )}
                  {panchangData.fasting && (
                    <Badge variant="outline" className="text-xs block border-orange-300 text-orange-600">
                      Fast
                    </Badge>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {showDetails && selectedDate && (
        <PanchangDetails 
          date={selectedDate} 
          onClose={() => setShowDetails(false)} 
        />
      )}
    </div>
  );
};

export default CalendarView;