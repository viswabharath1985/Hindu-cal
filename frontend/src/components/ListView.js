import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Calendar, Search, Star, Sun, Moon, Clock } from "lucide-react";
import { getPanchangData, getAllDatesForYear } from "../data/mock";

const ListView = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [selectedYear, setSelectedYear] = useState(2025);
  const [filterType, setFilterType] = useState("all");

  const allDates = getAllDatesForYear(selectedYear);
  
  const filteredDates = allDates.filter(({ dateKey, panchangData }) => {
    const date = new Date(dateKey);
    const monthMatch = selectedMonth === "all" || date.getMonth() === parseInt(selectedMonth);
    
    const searchMatch = searchTerm === "" || 
      panchangData.tithi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      panchangData.nakshatra.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (panchangData.festival && panchangData.festival.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const typeMatch = filterType === "all" ||
      (filterType === "festivals" && panchangData.festival) ||
      (filterType === "fasting" && panchangData.fasting) ||
      (filterType === "auspicious" && panchangData.muhurat.length > 0);
    
    return monthMatch && searchMatch && typeMatch;
  });

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search by Tithi, Nakshatra, or Festival..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Month" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Months</SelectItem>
            {months.map((month, index) => (
              <SelectItem key={index} value={index.toString()}>
                {month}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedYear.toString()} onValueChange={(value) => setSelectedYear(parseInt(value))}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Year" />
          </SelectTrigger>
          <SelectContent>
            {Array.from({length: 26}, (_, i) => 2025 + i).map(year => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Days</SelectItem>
            <SelectItem value="festivals">Festivals</SelectItem>
            <SelectItem value="fasting">Fasting Days</SelectItem>
            <SelectItem value="auspicious">Auspicious Times</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredDates.map(({ dateKey, panchangData }) => (
          <Card key={dateKey} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-lg">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-orange-500" />
                  {formatDate(dateKey)}
                </div>
                {panchangData.festival && (
                  <Star className="w-5 h-5 text-yellow-500" />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="font-medium text-gray-600">Tithi:</span>
                  <p className="text-gray-800">{panchangData.tithi}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Nakshatra:</span>
                  <p className="text-gray-800">{panchangData.nakshatra}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Yoga:</span>
                  <p className="text-gray-800">{panchangData.yoga}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Karana:</span>
                  <p className="text-gray-800">{panchangData.karana}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Sun className="w-4 h-4 text-yellow-500" />
                  <span>{panchangData.sunrise}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Moon className="w-4 h-4 text-indigo-500" />
                  <span>{panchangData.sunset}</span>
                </div>
              </div>

              {panchangData.festival && (
                <Badge variant="destructive" className="w-full justify-center">
                  🎉 {panchangData.festival}
                </Badge>
              )}

              {panchangData.fasting && (
                <Badge variant="outline" className="w-full justify-center border-orange-300 text-orange-600">
                  🙏 Fasting Day
                </Badge>
              )}

              {panchangData.muhurat.length > 0 && (
                <div className="bg-green-50 p-2 rounded-md">
                  <div className="flex items-center gap-1 text-sm font-medium text-green-700 mb-1">
                    <Clock className="w-4 h-4" />
                    Auspicious Times
                  </div>
                  {panchangData.muhurat.map((time, index) => (
                    <Badge key={index} variant="outline" className="text-xs mr-1 mb-1 border-green-300 text-green-600">
                      {time}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDates.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium mb-2">No results found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default ListView;