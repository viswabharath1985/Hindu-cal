import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Sun, Moon, Star, Clock, X } from "lucide-react";
import { getPanchangData } from "../data/mock";

const PanchangDetails = ({ date, onClose }) => {
  const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const panchangData = getPanchangData(dateKey);

  if (!panchangData) {
    return null;
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star className="w-6 h-6 text-orange-500" />
              Panchang Details - {formatDate(date)}
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 p-2">
          {/* Basic Panchang Elements */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Panchang Elements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-orange-600">Tithi</h4>
                  <p className="text-gray-700">{panchangData.tithi}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-indigo-600">Nakshatra</h4>
                  <p className="text-gray-700">{panchangData.nakshatra}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-green-600">Yoga</h4>
                  <p className="text-gray-700">{panchangData.yoga}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-purple-600">Karana</h4>
                  <p className="text-gray-700">{panchangData.karana}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sun & Moon Timings */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sun className="w-5 h-5 text-yellow-500" />
                <Moon className="w-5 h-5 text-indigo-500" />
                Sun & Moon Timings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-yellow-500" />
                  <span className="font-medium">Sunrise:</span>
                  <span>{panchangData.sunrise}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-indigo-500" />
                  <span className="font-medium">Sunset:</span>
                  <span>{panchangData.sunset}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Auspicious Times */}
          {panchangData.muhurat.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-green-500" />
                  Auspicious Timings (Muhurat)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {panchangData.muhurat.map((time, index) => (
                    <Badge key={index} variant="outline" className="border-green-300 text-green-700">
                      {time}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Festivals */}
          {panchangData.festival && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  🎉 Festival
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant="destructive" className="text-lg p-2">
                  {panchangData.festival}
                </Badge>
              </CardContent>
            </Card>
          )}

          {/* Fasting */}
          {panchangData.fasting && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  🙏 Fasting Day
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant="outline" className="border-orange-300 text-orange-600 text-lg p-2">
                  Observe Fast
                </Badge>
              </CardContent>
            </Card>
          )}

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Additional Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600 space-y-2">
                <p><span className="font-medium">Paksha:</span> {panchangData.tithi.includes('Krishna') ? 'Krishna Paksha (Dark fortnight)' : 'Shukla Paksha (Bright fortnight)'}</p>
                <p><span className="font-medium">Day Quality:</span> {panchangData.muhurat.length > 2 ? 'Highly Auspicious' : panchangData.muhurat.length > 0 ? 'Auspicious' : 'Regular'}</p>
                {panchangData.fasting && <p className="text-orange-600 font-medium">⚠️ Fasting is recommended on this day</p>}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PanchangDetails;